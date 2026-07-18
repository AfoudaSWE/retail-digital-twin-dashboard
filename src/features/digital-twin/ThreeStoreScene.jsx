import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export const STORE_ZONES = [
  { id: 'electronics', x: 30, y: 30, w: 240, h: 190, label: 'Electronics' },
  { id: 'mobile', x: 290, y: 30, w: 220, h: 190, label: 'Mobile' },
  { id: 'accessories', x: 530, y: 30, w: 230, h: 190, label: 'Accessories' },
  { id: 'promo', x: 30, y: 240, w: 240, h: 150, label: 'Promotions' },
  { id: 'service', x: 530, y: 240, w: 230, h: 100, label: 'Customer service' },
  { id: 'checkout', x: 290, y: 340, w: 470, h: 130, label: 'Checkout' },
  { id: 'storage', x: 30, y: 400, w: 160, h: 80, label: 'Storage' },
  { id: 'entrance', x: 350, y: 500, w: 100, h: 60, label: 'Entrance' },
];

const SCALE = 40;
const COLORS = {
  electronics: 0xf97316,
  mobile: 0xfb923c,
  accessories: 0xfdba74,
  promo: 0xea580c,
  service: 0xffa45b,
  checkout: 0xf97316,
  storage: 0x71717a,
  entrance: 0xf97316,
};

const toWorld = (x, y) => ({ x: (x - 400) / SCALE, z: (y - 290) / SCALE });

function box(w, h, d, color, options = {}) {
  const materialOptions = {
    color,
    roughness: options.roughness ?? 0.55,
    metalness: options.metalness ?? 0.12,
    opacity: options.opacity ?? 1,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
  };
  if (typeof options.transparent === 'boolean') materialOptions.transparent = options.transparent;
  const material = new THREE.MeshStandardMaterial(materialOptions);
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = options.receiveShadow ?? true;
  return mesh;
}

function makeLabel(text, accent = '#f97316') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(9,9,11,.84)';
  if (typeof ctx.roundRect === 'function') {
    ctx.beginPath();
    ctx.roundRect(4, 4, 504, 104, 22);
    ctx.fill();
  } else {
    ctx.fillRect(4, 4, 504, 104);
  }
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.font = '600 36px Inter, Arial';
  ctx.fillStyle = '#fafafa';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 57);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(3.5, 0.77, 1);
  return sprite;
}

function addPerson(parent, person, kind, selected, animated) {
  const pos = toWorld(person.x, person.y);
  const group = new THREE.Group();
  const color = kind === 'staff' ? 0xf97316 : person.queueStatus ? 0xfbbf24 : 0xf4f4f5;
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.11, 0.26, 4, 8),
    new THREE.MeshStandardMaterial({ color, roughness: 0.42, emissive: color, emissiveIntensity: 0.08 }),
  );
  body.position.y = 0.35;
  body.castShadow = true;
  group.add(body);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.19, 0.24, 24),
    new THREE.MeshBasicMaterial({ color: kind === 'staff' ? 0xf97316 : 0xffffff, transparent: true, opacity: selected ? 1 : 0.34, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.018;
  group.add(ring);

  group.position.set(pos.x, 0.05, pos.z);
  group.userData = { type: kind, id: person.id };
  group.traverse(child => { child.userData = group.userData; });
  parent.add(group);
  animated.push({ group, phase: (person.x + person.y) * 0.03, ring });
}

export default function ThreeStoreScene({
  state,
  selectedZone,
  selectedCustomer,
  onSelectZone,
  onSelectCustomer,
  showHeatmap,
  showSensors,
  showShelves,
  showTrails,
  zoom,
  paused,
}) {
  const mountRef = useRef(null);
  const engineRef = useRef(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x09090b);
    scene.fog = new THREE.FogExp2(0x09090b, 0.028);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(13.5, 15.5, 16.5);
    camera.lookAt(0, 0, 0.5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D store visualization');
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 0, 0.5);
    controls.minDistance = 8;
    controls.maxDistance = 36;
    controls.maxPolarAngle = Math.PI * 0.46;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.screenSpacePanning = false;
    controls.update();

    scene.add(new THREE.HemisphereLight(0xfff7ed, 0x111118, 2.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(-7, 15, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -14;
    keyLight.shadow.camera.right = 14;
    keyLight.shadow.camera.top = 14;
    keyLight.shadow.camera.bottom = -14;
    scene.add(keyLight);
    const orangeLight = new THREE.PointLight(0xf97316, 18, 24, 2);
    orangeLight.position.set(0, 6, -3);
    scene.add(orangeLight);

    const floor = box(21.2, 0.25, 15.5, 0x202024, { roughness: 0.82, metalness: 0.05, emissive: 0xf97316, emissiveIntensity: 0.012 });
    floor.position.y = -0.16;
    floor.receiveShadow = true;
    scene.add(floor);

    const grid = new THREE.GridHelper(20, 40, 0x3f3f46, 0x27272a);
    grid.position.y = -0.025;
    grid.material.transparent = true;
    grid.material.opacity = 0.33;
    scene.add(grid);

    const wallMaterial = { roughness: 0.7, metalness: 0.08 };
    const backWall = box(21, 1.4, 0.16, 0x27272a, wallMaterial);
    backWall.position.set(0, 0.7, -7.5);
    scene.add(backWall);
    [-10.5, 10.5].forEach(x => {
      const side = box(0.16, 1.4, 15, 0x27272a, wallMaterial);
      side.position.set(x, 0.7, 0);
      scene.add(side);
    });

    const dynamicGroup = new THREE.Group();
    scene.add(dynamicGroup);
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handlePointer = event => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(dynamicGroup.children, true)
        .find(item => item.object.userData?.type);
      if (!hit) return;
      const { type, id } = hit.object.userData;
      if (type === 'zone') onSelectZone(id);
      if (type === 'customer') onSelectCustomer(id);
    };
    renderer.domElement.addEventListener('pointerup', handlePointer);

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, true);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    let frame;
    const timer = new THREE.Timer();
    timer.connect(document);
    engineRef.current = { scene, camera, renderer, controls, dynamicGroup, animated: [] };
    const render = () => {
      frame = requestAnimationFrame(render);
      timer.update();
      const elapsed = timer.getElapsed();
      if (!pausedRef.current) {
        engineRef.current?.animated.forEach(({ group, phase, ring }) => {
          group.position.y = Math.sin(elapsed * 2.2 + phase) * 0.025;
          ring.rotation.z = elapsed * 0.35 + phase;
        });
      }
      controls.update();
      renderer.render(scene, camera);
    };
    render();
    return () => {
      cancelAnimationFrame(frame);
      timer.dispose();
      observer.disconnect();
      renderer.domElement.removeEventListener('pointerup', handlePointer);
      controls.dispose();
      scene.traverse(object => {
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach(m => m.dispose());
        else object.material?.dispose();
      });
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      engineRef.current = null;
    };
  }, [onSelectCustomer, onSelectZone]);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine || !state) return;
    const { dynamicGroup } = engine;
    dynamicGroup.traverse(object => {
      object.geometry?.dispose();
      if (Array.isArray(object.material)) object.material.forEach(m => m.dispose());
      else object.material?.dispose();
      object.material?.map?.dispose?.();
    });
    dynamicGroup.clear();
    engine.animated = [];

    STORE_ZONES.forEach(zone => {
      const center = toWorld(zone.x + zone.w / 2, zone.y + zone.h / 2);
      const width = zone.w / SCALE;
      const depth = zone.h / SCALE;
      const occupancy = state.zoneOccupancy[zone.id];
      const selected = selectedZone === zone.id;
      const intensity = Math.min((occupancy?.utilization || 0) / 100, 1);
      const zoneColor = showHeatmap
        ? new THREE.Color().setHSL(0.08 - intensity * 0.08, 0.9, 0.5)
        : new THREE.Color(COLORS[zone.id]);
      const plate = box(width - 0.18, 0.07, depth - 0.18, zoneColor, {
        transparent: true,
        opacity: showHeatmap ? 0.2 + intensity * 0.42 : selected ? 0.34 : 0.12,
        emissive: zoneColor,
        emissiveIntensity: selected ? 0.42 : 0.12,
        castShadow: false,
      });
      plate.position.set(center.x, 0.005, center.z);
      plate.userData = { type: 'zone', id: zone.id };
      dynamicGroup.add(plate);

      const border = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(width - 0.12, 0.09, depth - 0.12)),
        new THREE.LineBasicMaterial({ color: zoneColor, transparent: true, opacity: selected ? 1 : 0.34 }),
      );
      border.position.set(center.x, 0.015, center.z);
      border.userData = { type: 'zone', id: zone.id };
      dynamicGroup.add(border);

      const label = makeLabel(`${zone.label}  ·  ${occupancy?.currentCount ?? 0}`);
      label.position.set(center.x, 1.0, center.z - depth * 0.32);
      dynamicGroup.add(label);
    });

    if (showShelves) {
      state.shelves.forEach(shelf => {
        const pos = toWorld(shelf.x + shelf.w / 2, shelf.y + shelf.h / 2);
        const color = shelf.stock === 'good' ? 0x3f3f46 : shelf.stock === 'low' ? 0xf59e0b : 0xef4444;
        const unit = box(shelf.w / SCALE, 0.55, Math.max(shelf.h / SCALE, 0.25), color, {
          roughness: 0.35,
          metalness: 0.45,
          emissive: color,
          emissiveIntensity: shelf.stock === 'good' ? 0.04 : 0.22,
        });
        unit.position.set(pos.x, 0.28, pos.z);
        dynamicGroup.add(unit);
      });
    }

    state.posTerminals.forEach(pos => {
      const world = toWorld(pos.x, pos.y);
      const color = pos.status === 'busy' ? 0xf97316 : pos.status === 'offline' ? 0xef4444 : 0x71717a;
      const terminal = box(0.72, 0.58, 0.46, color, { metalness: 0.5, roughness: 0.28, emissive: color, emissiveIntensity: 0.12 });
      terminal.position.set(world.x, 0.3, world.z);
      dynamicGroup.add(terminal);
      const label = makeLabel(`${pos.id.toUpperCase()} · Q${pos.queueLength}`, '#fb923c');
      label.scale.set(1.55, 0.34, 1);
      label.position.set(world.x, 1.05, world.z);
      dynamicGroup.add(label);
    });

    if (showSensors) {
      state.cameras.forEach(cam => {
        const world = toWorld(cam.x, cam.y);
        const cameraGroup = new THREE.Group();
        const mast = box(0.07, 1.15, 0.07, 0x52525b, { metalness: 0.75 });
        mast.position.y = 0.58;
        const sensor = new THREE.Mesh(
          new THREE.SphereGeometry(0.13, 14, 10),
          new THREE.MeshStandardMaterial({ color: cam.status === 'online' ? 0x22c55e : 0xef4444, emissive: cam.status === 'online' ? 0x22c55e : 0xef4444, emissiveIntensity: 0.65 }),
        );
        sensor.position.y = 1.15;
        cameraGroup.add(mast, sensor);
        cameraGroup.position.set(world.x, 0, world.z);
        dynamicGroup.add(cameraGroup);
      });
    }

    if (showTrails) {
      state.customers.forEach(customer => {
        const world = toWorld(customer.x, customer.y);
        const zone = STORE_ZONES.find(item => item.id === customer.zone);
        if (!zone) return;
        const center = toWorld(zone.x + zone.w / 2, zone.y + zone.h / 2);
        const geometry = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(center.x, 0.08, center.z),
          new THREE.Vector3(world.x, 0.08, world.z),
        ]);
        const line = new THREE.Line(geometry, new THREE.LineBasicMaterial({ color: 0xf97316, transparent: true, opacity: 0.18 }));
        dynamicGroup.add(line);
      });
    }

    state.customers.forEach(customer => addPerson(dynamicGroup, customer, 'customer', selectedCustomer === customer.id, engine.animated));
    state.staff.forEach(person => addPerson(dynamicGroup, person, 'staff', false, engine.animated));
  }, [selectedCustomer, selectedZone, showHeatmap, showSensors, showShelves, showTrails, state]);

  useEffect(() => {
    const camera = engineRef.current?.camera;
    if (!camera) return;
    camera.zoom = Math.max(0.65, Math.min(1.65, zoom));
    camera.updateProjectionMatrix();
  }, [zoom]);

  return <div ref={mountRef} className="h-full min-h-[560px] w-full cursor-grab active:cursor-grabbing" />;
}
