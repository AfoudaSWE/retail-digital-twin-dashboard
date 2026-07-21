import { useEffect, useMemo, useRef, useState } from "react";
import {
  Camera,
  CircleDot,
  Eye,
  EyeOff,
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Search,
  Thermometer,
  Users,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import {
  SupermarketSimulation,
  createAnimationLoop,
  zones,
} from "@supermarket/digital-twin";
import {
  supermarketRepository,
  useSupermarketStore,
} from "@supermarket/data-access";

const colors = { customer: "#f97316", staff: "#111113", picker: "#22c55e" };
function draw(
  ctx,
  width,
  height,
  snapshot,
  devices,
  options,
  selected,
  operational,
  zoom,
) {
  const sx = (width / 120) * zoom,
    sy = (height / 100) * zoom;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.scale(sx, sy);
  ctx.fillStyle =
    getComputedStyle(document.documentElement).getPropertyValue("--card") ||
    "#fff";
  ctx.fillRect(0, 0, 120, 100);
  zones.forEach((zone, i) => {
    ctx.fillStyle =
      operational.shelfGap && zone.id === "dairy"
        ? "#ef444422"
        : i % 2
          ? "#f9731609"
          : "#11111308";
    ctx.strokeStyle = selected?.id === zone.id ? "#f97316" : "#d4d4d8";
    ctx.lineWidth = selected?.id === zone.id ? 0.8 : 0.3;
    ctx.fillRect(zone.x, zone.y, zone.w, zone.h);
    ctx.strokeRect(zone.x, zone.y, zone.w, zone.h);
    if (options.labels) {
      ctx.fillStyle = "#71717a";
      ctx.font = "2px sans-serif";
      ctx.fillText(zone.name, zone.x + 1, zone.y + 3);
    }
  });
  if (options.queues) {
    ctx.strokeStyle = operational.queueCongestion ? "#ef4444" : "#f97316";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(7, 80);
    ctx.lineTo(87, 80);
    ctx.stroke();
  }
  if (options.customers || options.staff || options.pickers) {
    snapshot.people.forEach((p) => {
      if (
        (p.role === "customer" && !options.customers) ||
        (p.role === "staff" && !options.staff) ||
        (p.role === "picker" && !options.pickers)
      )
        return;
      ctx.beginPath();
      ctx.fillStyle = colors[p.role];
      ctx.arc(p.x, p.y, p.role === "customer" ? 0.55 : 0.75, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  if (options.cameras || options.sensors) {
    devices.forEach((d) => {
      if (
        (d.type === "camera" && !options.cameras) ||
        (d.type !== "camera" && !options.sensors)
      )
        return;
      ctx.fillStyle =
        d.status === "online"
          ? "#22c55e"
          : d.status === "degraded"
            ? "#f59e0b"
            : "#ef4444";
      ctx.fillRect(d.position.x - 0.5, d.position.y - 0.5, 1, 1);
    });
  }
  ctx.restore();
}

export default function DigitalTwinPage() {
  const canvasRef = useRef(null);
  const simulation = useMemo(
    () => new SupermarketSimulation(20260720, 128),
    [],
  );
  const [snapshot, setSnapshot] = useState(simulation.snapshot);
  const [devices, setDevices] = useState([]);
  const [selected, setSelected] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [options, setOptions] = useState({
    customers: true,
    staff: true,
    pickers: true,
    trails: false,
    heatmap: false,
    cameras: true,
    sensors: true,
    queues: true,
    shelves: true,
    replenishment: true,
    promotions: true,
    coldChain: true,
    alerts: true,
    labels: true,
  });
  const storeId = useSupermarketStore((s) => s.selectedStoreId);
  const paused = useSupermarketStore((s) => s.paused);
  const speed = useSupermarketStore((s) => s.speed);
  const operational = useSupermarketStore((s) => s.operational);
  useEffect(() => {
    supermarketRepository.getDevices(storeId).then(setDevices);
  }, [storeId]);
  useEffect(() => {
    simulation.setPaused(paused);
    simulation.setSpeed(speed);
  }, [simulation, paused, speed]);
  useEffect(() => {
    let last = 0;
    return createAnimationLoop(simulation, (next) => {
      const now = performance.now();
      if (now - last > 66) {
        last = now;
        setSnapshot(next);
      }
    });
  }, [simulation]);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw(
      ctx,
      rect.width,
      rect.height,
      snapshot,
      devices,
      options,
      selected,
      operational,
      zoom,
    );
  }, [snapshot, devices, options, selected, operational, zoom]);
  const toggle = (key) => setOptions((o) => ({ ...o, [key]: !o[key] }));
  const click = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (((e.clientX - rect.left) / rect.width) * 120) / zoom,
      y = (((e.clientY - rect.top) / rect.height) * 100) / zoom;
    const person = snapshot.people.find(
      (p) => Math.hypot(p.x - x, p.y - y) < 2,
    );
    const device = devices.find(
      (d) => Math.hypot(d.position.x - x, d.position.y - y) < 2,
    );
    const zone = zones.find(
      (z) => x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h,
    );
    setSelected(person || device || zone || null);
  };
  return (
    <>
      <PageHeader
        title="Live Supermarket Digital Twin"
        subtitle={`${snapshot.people.length} anonymous people · ${devices.filter((d) => d.type === "camera").length} cameras · deterministic seed 20260720`}
      />
      <div className="grid xl:grid-cols-[1fr_290px] gap-4">
        <div className="glass rounded-xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 p-3 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-[11px] text-emerald-500">
                <CircleDot size={12} />
                Live · Cairo
              </span>
              <select className="workflow-input h-8 py-1 w-36">
                <option>All zones</option>
                {zones.map((z) => (
                  <option key={z.id}>{z.name}</option>
                ))}
              </select>
            </div>
            <div className="flex gap-1">
              <button
                className="ui-button p-2"
                onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}
              >
                <ZoomIn size={14} />
              </button>
              <button
                className="ui-button p-2"
                onClick={() => setZoom((z) => Math.max(0.8, z - 0.1))}
              >
                <ZoomOut size={14} />
              </button>
              <button className="ui-button p-2" onClick={() => setZoom(1)}>
                <Maximize2 size={14} />
              </button>
              <button
                className="ui-button p-2"
                onClick={() => {
                  simulation.reset();
                  useSupermarketStore.getState().triggerScenario("reset");
                }}
              >
                <RotateCcw size={14} />
              </button>
              <button
                className="ui-button px-2"
                onClick={() => useSupermarketStore.getState().togglePaused()}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
              {[1, 2, 4].map((s) => (
                <button
                  key={s}
                  onClick={() => useSupermarketStore.getState().setSpeed(s)}
                  className={`ui-button px-2 text-[10px] ${speed === s ? "ui-button-primary" : ""}`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
          <div className="relative h-[620px] min-h-[420px] bg-[var(--card)] overflow-hidden">
            <canvas
              ref={canvasRef}
              onClick={click}
              className="w-full h-full cursor-crosshair"
              aria-label="Interactive supermarket floor plan"
            />
            <div className="absolute left-3 bottom-3 flex gap-3 rounded-lg glass px-3 py-2 text-[9px]">
              <span className="text-orange-500">● Customer</span>
              <span className="text-black">● Staff</span>
              <span className="text-emerald-500">● Picker</span>
              <span className="text-emerald-500">■ Device online</span>
            </div>
          </div>
          <div className="p-3 border-t border-[var(--border)] flex gap-2 overflow-x-auto">
            {Object.entries(options).map(([key, value]) => (
              <button
                key={key}
                onClick={() => toggle(key)}
                className={`ui-button px-2.5 py-1.5 text-[9px] shrink-0 ${value ? "border-orange-500/30 text-orange-500" : ""}`}
              >
                {value ? <Eye size={11} /> : <EyeOff size={11} />}{" "}
                {key.replace(/([A-Z])/g, " $1")}
              </button>
            ))}
          </div>
        </div>
        <aside className="space-y-4">
          <div className="glass rounded-xl p-4">
            <h3 className="text-sm font-semibold">Selected entity</h3>
            {!selected ? (
              <p className="text-xs text-gray-500 mt-4">
                Select an anonymous marker, zone or device.
              </p>
            ) : selected.role ? (
              <div className="mt-4 space-y-2 text-xs">
                <Info label="Tracking ID" value={selected.id} />
                <Info label="Current zone" value={selected.targetZone} />
                <Info
                  label="Visit duration"
                  value={`${Math.round(selected.visitDuration)} min`}
                />
                <Info
                  label="Zones visited"
                  value={selected.zonesVisited.join(", ")}
                />
                <Info label="Queue status" value={selected.queueStatus} />
                <Info
                  label="Basket estimate"
                  value={selected.basketEstimate ?? "—"}
                />
                <p className="text-[10px] text-emerald-500 pt-2">
                  Anonymous demo data · no personal identity
                </p>
              </div>
            ) : selected.type ? (
              <div className="mt-4 space-y-2 text-xs">
                <Info label="Device" value={selected.name} />
                <Info label="Zone" value={selected.zone} />
                <Info label="Status" value={selected.status} />
                <Info label="Health" value={selected.health} />
                <Info label="Heartbeat" value={selected.lastHeartbeat} />
                <Info label="Events today" value={selected.eventCount} />
                <Info label="Data freshness" value={selected.freshness} />
              </div>
            ) : (
              <div className="mt-4 space-y-2 text-xs">
                <Info label="Zone" value={selected.name} />
                <Info label="Department" value={selected.department} />
                <Info
                  label="Customers"
                  value={
                    snapshot.people.filter((p) => p.targetZone === selected.id)
                      .length
                  }
                />
                <Info
                  label="Shelf availability"
                  value={
                    operational.shelfGap && selected.id === "dairy"
                      ? "62%"
                      : "96%"
                  }
                />
                <Info label="Sales today" value="184,500 EGP" />
                <Info label="Gross margin" value="28.4%" />
                <Info
                  label="AI recommendation"
                  value={
                    operational.shelfGap && selected.id === "dairy"
                      ? "Approve milk replenishment"
                      : "Monitor availability"
                  }
                />
              </div>
            )}
          </div>
          <div className="glass rounded-xl p-4">
            <h3 className="text-sm font-semibold">Device health</h3>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <Mini
                icon={Camera}
                label="Cameras"
                value={`${devices.filter((d) => d.type === "camera" && d.status === "online").length}/26`}
              />
              <Mini
                icon={Thermometer}
                label="Sensors"
                value={`${devices.filter((d) => d.type !== "camera" && d.status === "online").length}/48`}
              />
              <Mini
                icon={Users}
                label="Customers"
                value={
                  snapshot.people.filter((p) => p.role === "customer").length
                }
              />
              <Mini
                icon={Search}
                label="Pickers"
                value={
                  snapshot.people.filter((p) => p.role === "picker").length
                }
              />
            </div>
          </div>
          {operational.shelfGap && (
            <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
              <p className="text-xs font-semibold text-red-500">
                Milk shelf gap detected
              </p>
              <p className="text-[10px] text-gray-500 mt-1">
                18 units are available in the backroom. Workflow paused for
                manager approval.
              </p>
              <button
                onClick={() =>
                  useSupermarketStore.getState().approveReplenishment()
                }
                className="ui-button ui-button-primary px-3 py-2 text-[10px] mt-3"
              >
                Approve replenishment
              </button>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}
function Info({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-[var(--border)] pb-2">
      <span className="text-gray-500">{label}</span>
      <span className="text-right font-medium capitalize">{value}</span>
    </div>
  );
}
function Mini({ icon: Icon, label, value }) {
  return (
    <div className="rounded-lg bg-[var(--muted)] p-3">
      <Icon size={14} className="text-orange-500" />
      <p className="text-lg font-bold mt-2">{value}</p>
      <p className="text-[9px] text-gray-500">{label}</p>
    </div>
  );
}
