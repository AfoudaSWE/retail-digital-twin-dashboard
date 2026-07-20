import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export const STORE_ZONES = [
  { id: 'entrance', x: 0.5, y: 6.5, w: 3, h: 5, label: 'Entrance' },
  { id: 'mobiles_section', x: 4, y: 1, w: 5.5, h: 6.5, label: 'Mobiles' },
  { id: 'laptops_section', x: 10, y: 1, w: 5.5, h: 6.5, label: 'Laptops' },
  { id: 'accessories_section', x: 16, y: 1, w: 7, h: 6.5, label: 'Accessories' },
  { id: 'checkout_1', x: 4, y: 9, w: 19, h: 4, label: 'Checkout 1' },
];

const COLORS = {
  entrance: 0x38bdf8,
  mobiles_section: 0xf97316,
  laptops_section: 0xfb923c,
  accessories_section: 0xfdba74,
  checkout_1: 0xf59e0b,
};

const toWorld = (x, y, floorPlan = { width_m: 24, height_m: 18 }) => ({
  x: x - floorPlan.width_m / 2,
  z: y - floorPlan.height_m / 2,
});

function box(w, h, d, color, options = {}) {
  const material = new THREE.MeshStandardMaterial({
    color,
    roughness: options.roughness ?? 0.55,
    metalness: options.metalness ?? 0.12,
    opacity: options.opacity ?? 1,
    transparent: options.transparent ?? false,
    emissive: options.emissive ?? 0x000000,
    emissiveIntensity: options.emissiveIntensity ?? 0,
  });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  mesh.castShadow = options.castShadow ?? true;
  mesh.receiveShadow = options.receiveShadow ?? true;
  return mesh;
}

function makeLabel(text, accent = '#f97316', width = 3.4) {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 112;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(9,9,11,.88)';
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') ctx.roundRect(4, 4, 632, 104, 22);
  else ctx.rect(4, 4, 632, 104);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.font = '600 34px Inter, Arial';
  ctx.fillStyle = '#fafafa';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 320, 57);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.scale.set(width, 0.6, 1);
  return sprite;
}

function addPerson(parent, person, selected, animated, floorPlan) {
  const position = toWorld(person.x, person.y, floorPlan);
  const group = new THREE.Group();
  const isQueued = person.zone === 'checkout_1';
  const color = person.isStaff ? 0xf97316 : person.willPurchase ? 0x22c55e : isQueued ? 0xfbbf24 : 0xf4f4f5;
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.13, 0.32, 4, 8),
    new THREE.MeshStandardMaterial({ color, roughness: 0.4, emissive: color, emissiveIntensity: 0.12 }),
  );
  body.position.y = 0.4;
  body.castShadow = true;
  group.add(body);

  const direction = new THREE.Mesh(
    new THREE.ConeGeometry(0.09, 0.25, 8),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85 }),
  );
  direction.rotation.x = Math.PI / 2;
  direction.position.set(0, 0.12, -0.28);
  group.add(direction);

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(0.22, 0.28, 28),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: selected ? 1 : 0.36, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.02;
  group.add(ring);

  group.position.set(position.x, 0.05, position.z);
  group.rotation.y = THREE.MathUtils.degToRad(person.heading ?? 0);
  group.userData = { type: person.isStaff ? 'staff' : 'customer', id: person.id };
  group.traverse(child => { child.userData = group.userData; });
  parent.add(group);
  animated.push({ group, phase: (person.x + person.y) * 0.2, ring });
}

export default function ThreeStoreScene({
  state, selectedZone, selectedCustomer, onSelectZone, onSelectCustomer,
  showHeatmap, showSensors, showShelves, showTrails, zoom, paused,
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
    scene.fog = new THREE.FogExp2(0x09090b, 0.023);
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
    camera.position.set(18, 22, 24);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D replay of store camera tracking data');
    mount.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.target.set(0, 0, 0);
    controls.minDistance = 12;
    controls.maxDistance = 48;
    controls.maxPolarAngle = Math.PI * 0.47;
    controls.minPolarAngle = Math.PI * 0.15;
    controls.screenSpacePanning = false;
    controls.update();

    scene.add(new THREE.HemisphereLight(0xfff7ed, 0x111118, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(-9, 19, 11);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.left = -16;
    keyLight.shadow.camera.right = 16;
    keyLight.shadow.camera.top = 16;
    keyLight.shadow.camera.bottom = -16;
    scene.add(keyLight);
    const accentLight = new THREE.PointLight(0xf97316, 20, 30, 2);
    accentLight.position.set(0, 7, -4);
    scene.add(accentLight);

    const floor = box(24.4, 0.24, 18.4, 0x202024, { roughness: 0.84, metalness: 0.04 });
    floor.position.y = -0.16;
    scene.add(floor);
    const grid = new THREE.GridHelper(24, 48, 0x52525b, 0x27272a);
    grid.position.y = -0.025;
    grid.material.transparent = true;
    grid.material.opacity = 0.3;
    scene.add(grid);

    const wallOptions = { roughness: 0.72, metalness: 0.08 };
    const backWall = box(24.4, 1.4, 0.16, 0x27272a, wallOptions);
    backWall.position.set(0, 0.7, -9.1);
    scene.add(backWall);
    [-12.1, 12.1].forEach(x => {
      const side = box(0.16, 1.4, 18.2, 0x27272a, wallOptions);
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
      const hit = raycaster.intersectObjects(dynamicGroup.children, true).find(item => item.object.userData?.type);
      if (!hit) return;
      const { type, id } = hit.object.userData;
      if (type === 'zone') onSelectZone(id);
      if (type === 'customer' || type === 'staff') onSelectCustomer(id);
    };
    renderer.domElement.addEventListener('pointerup', handlePointer);

    const resize = () => {
      if (!mount.clientWidth || !mount.clientHeight) return;
      renderer.setSize(mount.clientWidth, mount.clientHeight, true);
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    resize();
    let animationFrame;
    const clock = new THREE.Clock();
    engineRef.current = { camera, renderer, controls, dynamicGroup, animated: [] };
    const render = () => {
      animationFrame = requestAnimationFrame(render);
      const elapsed = clock.getElapsedTime();
      if (!pausedRef.current) engineRef.current?.animated.forEach(({ group, phase, ring }) => {
        group.position.y = Math.sin(elapsed * 2.2 + phase) * 0.025;
        ring.rotation.z = elapsed * 0.35 + phase;
      });
      controls.update();
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(animationFrame);
      observer.disconnect();
      renderer.domElement.removeEventListener('pointerup', handlePointer);
      controls.dispose();
      scene.traverse(object => {
        object.material?.map?.dispose?.();
        object.geometry?.dispose();
        if (Array.isArray(object.material)) object.material.forEach(material => material.dispose());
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
      object.material?.map?.dispose?.();
      object.geometry?.dispose();
      if (Array.isArray(object.material)) object.material.forEach(material => material.dispose());
      else object.material?.dispose();
    });
    dynamicGroup.clear();
    engine.animated = [];
    const floorPlan = state.floorPlan;

    STORE_ZONES.forEach(zone => {
      const center = toWorld(zone.x + zone.w / 2, zone.y + zone.h / 2, floorPlan);
      const occupancy = state.zoneOccupancy[zone.id];
      const selected = selectedZone === zone.id;
      const intensity = occupancy?.heatmapIntensity ?? 0;
      const zoneColor = showHeatmap
        ? new THREE.Color().setHSL(0.1 - Math.min(intensity, 1) * 0.1, 0.92, 0.5)
        : new THREE.Color(COLORS[zone.id]);
      const plate = box(zone.w - 0.18, 0.07, zone.h - 0.18, zoneColor, {
        transparent: true,
        opacity: showHeatmap ? 0.18 + intensity * 0.5 : selected ? 0.36 : 0.11,
        emissive: zoneColor,
        emissiveIntensity: selected ? 0.45 : showHeatmap ? intensity * 0.25 : 0.1,
        castShadow: false,
      });
      plate.position.set(center.x, 0.005, center.z);
      plate.userData = { type: 'zone', id: zone.id };
      dynamicGroup.add(plate);
      const border = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(zone.w - 0.12, 0.09, zone.h - 0.12)),
        new THREE.LineBasicMaterial({ color: zoneColor, transparent: true, opacity: selected ? 1 : 0.38 }),
      );
      border.position.set(center.x, 0.015, center.z);
      border.userData = { type: 'zone', id: zone.id };
      dynamicGroup.add(border);
      const label = makeLabel(`${zone.label}  ·  ${occupancy?.currentCount ?? 0}`, `#${zoneColor.getHexString()}`);
      label.position.set(center.x, 1.05, center.z - zone.h * 0.32);
      dynamicGroup.add(label);
    });

    if (showShelves) state.shelves.forEach(shelf => {
      const center = toWorld(shelf.x + shelf.w / 2, shelf.y + shelf.h / 2, floorPlan);
      const fixture = box(shelf.w, 0.58, shelf.h, 0x3f3f46, { roughness: 0.36, metalness: 0.42, emissive: 0xf97316, emissiveIntensity: 0.035 });
      fixture.position.set(center.x, 0.29, center.z);
      dynamicGroup.add(fixture);
    });

    state.posTerminals.forEach(pos => {
      const world = toWorld(pos.x, pos.y, floorPlan);
      const color = pos.status === 'busy' ? 0xf97316 : pos.status === 'offline' ? 0xef4444 : 0x71717a;
      const terminal = box(0.8, 0.65, 0.52, color, { metalness: 0.5, roughness: 0.28, emissive: color, emissiveIntensity: 0.16 });
      terminal.position.set(world.x, 0.33, world.z);
      dynamicGroup.add(terminal);
      const label = makeLabel(`CHECKOUT · Q${pos.queueLength}`, '#fb923c', 2.4);
      label.position.set(world.x, 1.15, world.z);
      dynamicGroup.add(label);
    });

    if (showSensors) state.cameras.forEach(sensorData => {
      const world = toWorld(sensorData.x, sensorData.y, floorPlan);
      const cameraGroup = new THREE.Group();
      const mast = box(0.08, 1.25, 0.08, 0x52525b, { metalness: 0.75 });
      mast.position.y = 0.63;
      const color = sensorData.status === 'online' ? 0x22c55e : 0xef4444;
      const sensor = new THREE.Mesh(
        new THREE.SphereGeometry(0.15, 14, 10),
        new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.7 }),
      );
      sensor.position.y = 1.26;
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.5, 3.8, 28, 1, true),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.035, side: THREE.DoubleSide, depthWrite: false }),
      );
      cone.rotation.x = Math.PI;
      cone.position.y = -0.7;
      cameraGroup.add(mast, sensor, cone);
      cameraGroup.position.set(world.x, 0, world.z);
      dynamicGroup.add(cameraGroup);
    });

    if (showTrails) [...state.customers, ...state.staff].forEach(person => {
      if (person.pathTrace.length < 2) return;
      const points = person.pathTrace.map(point => {
        const world = toWorld(point.x, point.y, floorPlan);
        return new THREE.Vector3(world.x, 0.1, world.z);
      });
      const color = person.isStaff ? 0xf97316 : person.willPurchase ? 0x22c55e : 0xffffff;
      const trail = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(points),
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.55 }),
      );
      dynamicGroup.add(trail);
    });

    [...state.customers, ...state.staff].forEach(person => addPerson(
      dynamicGroup, person, selectedCustomer === person.id, engine.animated, floorPlan,
    ));
  }, [selectedCustomer, selectedZone, showHeatmap, showSensors, showShelves, showTrails, state]);

  useEffect(() => {
    const camera = engineRef.current?.camera;
    if (!camera) return;
    camera.zoom = Math.max(0.65, Math.min(1.65, zoom));
    camera.updateProjectionMatrix();
  }, [zoom]);

  return <div ref={mountRef} className="h-full min-h-0 w-full cursor-grab active:cursor-grabbing" />;
}
