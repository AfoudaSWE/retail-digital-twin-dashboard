import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '../../store/appStore';
import { DIGITAL_TWIN_FEED, getDigitalTwinState, generateLiveEvents } from '../../services/mock/digitalTwinService';
import PageHeader from '../../components/common/PageHeader.jsx';
import ThreeStoreScene from './ThreeStoreScene.jsx';
import { formatDuration } from '../../constants';
import {
  Play, Pause, RotateCcw, ZoomIn, ZoomOut, Thermometer, Radio, Package,
  MapPin, X, LogIn, LogOut, CreditCard, AlertTriangle, ChevronRight,
  Box, MousePointer2, Orbit, Users, Cpu, Gauge, Timer,
} from 'lucide-react';

const ICON_MAP = {
  customer_enter: LogIn,
  customer_exit: LogOut,
  zone_move: MapPin,
  queue_alert: AlertTriangle,
  purchase_signal: CreditCard,
};

export default function DigitalTwin() {
  const storeId = useAppStore(state => state.selectedStoreId);
  const simulationPaused = useAppStore(state => state.simulationPaused);
  const toggleSimulation = useAppStore(state => state.toggleSimulation);
  const [tick, setTick] = useState(0);
  const [state, setState] = useState(null);
  const [events, setEvents] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showSensors, setShowSensors] = useState(true);
  const [showShelves, setShowShelves] = useState(true);
  const [showTrails, setShowTrails] = useState(true);

  useEffect(() => {
    if (simulationPaused) return undefined;
    const interval = setInterval(
      () => setTick(current => (current + 1) % DIGITAL_TWIN_FEED.frameCount),
      1000,
    );
    return () => clearInterval(interval);
  }, [simulationPaused]);

  useEffect(() => {
    setState(getDigitalTwinState(storeId, tick));
    setEvents(previous => [...generateLiveEvents(tick), ...previous].slice(0, 30));
  }, [storeId, tick]);

  const handleReset = useCallback(() => {
    setTick(0);
    setSelectedZone(null);
    setSelectedCustomer(null);
    setZoom(1);
    setEvents([]);
  }, []);
  const handleZoneSelect = useCallback(id => {
    setSelectedZone(id);
    setSelectedCustomer(null);
  }, []);
  const handleCustomerSelect = useCallback(id => {
    setSelectedCustomer(id);
    setSelectedZone(null);
  }, []);

  if (!state) return null;
  const zoneData = selectedZone ? state.zoneOccupancy[selectedZone] : null;
  const personData = selectedCustomer
    ? [...state.customers, ...state.staff].find(person => person.id === selectedCustomer)
    : null;
  const checkout = state.zoneOccupancy.checkout_1;
  const averageFps = state.cameras.reduce((sum, camera) => sum + camera.fps, 0) / state.cameras.length;

  return (
    <div className="flex h-[calc(100dvh-5rem)] flex-col overflow-y-auto lg:h-[calc(100dvh-6.5rem)] xl:overflow-hidden">
      <div className="shrink-0">
        <PageHeader title="Live Digital Twin" subtitle="Real-time 3D replay of edge-camera spatial intelligence" />
      </div>

      <div data-tour="twin-controls" className="mb-4 flex shrink-0 flex-wrap items-center gap-2">
        <ControlButton onClick={toggleSimulation} active={!simulationPaused}>
          {simulationPaused ? <Play size={13} /> : <Pause size={13} />}
          {simulationPaused ? 'Resume' : 'Pause live'}
        </ControlButton>
        <ControlButton onClick={handleReset}><RotateCcw size={13} /> Reset replay</ControlButton>
        <div className="ui-button overflow-hidden p-0">
          <button onClick={() => setZoom(value => Math.max(0.65, value - 0.1))} className="p-2 hover:text-orange-500" aria-label="Zoom out"><ZoomOut size={13} /></button>
          <span className="min-w-10 text-center text-[11px] text-[var(--muted-foreground)]">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(value => Math.min(1.65, value + 0.1))} className="p-2 hover:text-orange-500" aria-label="Zoom in"><ZoomIn size={13} /></button>
        </div>
        <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />
        <ToggleButton active={showHeatmap} onClick={() => setShowHeatmap(value => !value)} icon={Thermometer} label="Heatmap" />
        <ToggleButton active={showSensors} onClick={() => setShowSensors(value => !value)} icon={Radio} label="Cameras" />
        <ToggleButton active={showShelves} onClick={() => setShowShelves(value => !value)} icon={Package} label="Fixtures" />
        <ToggleButton active={showTrails} onClick={() => setShowTrails(value => !value)} icon={MapPin} label="Path traces" />
        <div className="ml-auto hidden items-center gap-4 xl:flex">
          <Legend color="bg-zinc-100" label={`Customers ${state.customers.length}`} />
          <Legend color="bg-orange-500" label={`Staff ${state.staff.length}`} />
          <Legend color="bg-amber-400" label="Checkout" />
          <Legend color="bg-emerald-500" label="Purchase signal" />
        </div>
      </div>

      <div data-tour="twin-health" className="mb-4 grid shrink-0 grid-cols-2 gap-3 lg:grid-cols-4">
        <FeedMetric icon={Users} label="Inside now" value={state.totalInside} detail={`+${state.storeMetrics.entries_last_interval} in · ${state.storeMetrics.exits_last_interval} out`} />
        <FeedMetric icon={Timer} label="Checkout queue" value={checkout?.queueLength ?? 0} detail={`${Math.round(checkout?.avgWait ?? 0)}s average wait`} alert={(checkout?.queueLength ?? 0) >= 4} />
        <FeedMetric icon={Cpu} label="Edge inference" value={`${state.systemHealth.inference_latency_ms.toFixed(1)} ms`} detail={`${state.systemHealth.gpu_utilization_pct.toFixed(1)}% GPU`} />
        <FeedMetric icon={Gauge} label="Camera stream" value={`${state.cameras.filter(camera => camera.status === 'online').length}/${state.cameras.length} online`} detail={`${averageFps.toFixed(1)} average FPS`} />
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section data-tour="twin-scene" className="glass relative min-h-[420px] overflow-hidden rounded-xl border-[var(--border)] bg-black xl:min-h-0">
          <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-lg border border-white/10 bg-black/65 px-3 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              {!simulationPaused && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-70" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${simulationPaused ? 'bg-zinc-500' : 'bg-orange-500'}`} />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white">3D Operations View</p>
              <p className="text-[9px] text-zinc-400">Feed time {new Date(state.timestamp).toLocaleTimeString('en-EG')}</p>
            </div>
          </div>
          <div className="pointer-events-none absolute right-4 top-4 z-10 rounded-lg border border-white/10 bg-black/65 px-3 py-2 text-right backdrop-blur-md">
            <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-orange-400">{state.floorPlan.map_id}</p>
            <p className="mt-0.5 text-[9px] text-zinc-400">Frame {state.frameIndex + 1} / {state.frameCount} · {state.floorPlan.width_m} × {state.floorPlan.height_m} m</p>
          </div>
          <div className="pointer-events-none absolute bottom-4 left-4 z-10 hidden items-center gap-3 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-[10px] text-zinc-400 backdrop-blur-md lg:flex">
            <span className="flex items-center gap-1.5"><Orbit size={12} className="text-orange-500" /> Drag to orbit</span>
            <span className="flex items-center gap-1.5"><MousePointer2 size={12} className="text-orange-500" /> Click to inspect</span>
          </div>

          <ThreeStoreScene
            state={state}
            selectedZone={selectedZone}
            selectedCustomer={selectedCustomer}
            onSelectZone={handleZoneSelect}
            onSelectCustomer={handleCustomerSelect}
            showHeatmap={showHeatmap}
            showSensors={showSensors}
            showShelves={showShelves}
            showTrails={showTrails}
            zoom={zoom}
            paused={simulationPaused}
          />

          <div data-tour="twin-replay" className="absolute inset-x-4 bottom-4 z-10 rounded-lg border border-white/10 bg-black/70 px-3 py-2.5 backdrop-blur-md sm:left-auto sm:w-[360px]">
            <div className="mb-1.5 flex items-center justify-between text-[9px] text-zinc-400">
              <span>{new Date(DIGITAL_TWIN_FEED.startTime).toLocaleTimeString('en-EG')}</span>
              <span className="font-medium text-zinc-200">1-hour replay · 1s playback</span>
              <span>{new Date(DIGITAL_TWIN_FEED.endTime).toLocaleTimeString('en-EG')}</span>
            </div>
            <input type="range" min="0" max={DIGITAL_TWIN_FEED.frameCount - 1} value={state.frameIndex} onChange={event => setTick(Number(event.target.value))} className="h-1 w-full cursor-pointer accent-orange-500" aria-label="Camera feed replay position" />
          </div>
        </section>

        <aside className="flex min-h-0 flex-col gap-4">
          {(zoneData || personData) ? (
            <InspectorCard zone={zoneData} person={personData} onClose={() => { setSelectedZone(null); setSelectedCustomer(null); }} />
          ) : (
            <div data-tour="twin-inspector" className="glass rounded-xl p-4">
              <div className="mb-2 flex items-center gap-2"><Box size={15} className="text-orange-500" /><h3 className="text-sm font-semibold text-[var(--foreground)]">Scene inspector</h3></div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">Select a zone or tracked customer to inspect camera confidence, movement, dwell, queue, and checkout intent.</p>
            </div>
          )}
          <div data-tour="twin-activity" className="glass flex min-h-[260px] flex-1 flex-col overflow-hidden rounded-xl xl:min-h-0">
            <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 pulse-live" />
              <h3 className="text-sm font-semibold text-[var(--foreground)]">Feed activity</h3>
              <span className="ml-auto rounded-full bg-orange-500/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-orange-500">Streaming</span>
            </div>
            <div className="no-scrollbar min-h-0 flex-1 space-y-1 overflow-y-auto p-2.5">
              {events.length === 0 && <p className="px-2 py-8 text-center text-[11px] text-[var(--muted-foreground)]">Waiting for a movement or store event…</p>}
              {events.map(event => {
                const EventIcon = ICON_MAP[event.type] || ChevronRight;
                return (
                  <div key={event.id} className="flex items-start gap-2.5 rounded-lg p-2.5 hover:bg-[var(--muted)]">
                    <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-orange-500/10"><EventIcon size={11} className="text-orange-500" /></div>
                    <div className="min-w-0 flex-1"><p className="text-[11px] leading-relaxed text-[var(--foreground)]">{event.message}</p><p className="mt-0.5 text-[9px] text-[var(--muted-foreground)]">{new Date(event.timestamp).toLocaleTimeString('en-EG')}</p></div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ControlButton({ children, onClick, active = false }) {
  return <button onClick={onClick} className={`ui-button px-3 py-2 text-xs font-medium ${active ? 'border-orange-500/30 text-orange-500' : ''}`}>{children}</button>;
}

function ToggleButton({ active, onClick, icon: Icon, label }) {
  return (
    <button onClick={onClick} aria-pressed={active} className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-medium transition-colors ${active ? 'border-orange-500/30 bg-orange-500/10 text-orange-500' : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'}`}>
      <Icon size={12} /> {label}
    </button>
  );
}

function Legend({ color, label }) {
  return <span className="flex items-center gap-1.5 text-[10px] text-[var(--muted-foreground)]"><span className={`h-2 w-2 rounded-full ${color}`} />{label}</span>;
}

function FeedMetric({ icon: Icon, label, value, detail, alert = false }) {
  return (
    <div className={`glass rounded-xl border p-3.5 ${alert ? 'border-amber-500/35 bg-amber-500/5' : 'border-[var(--border)]'}`}>
      <div className="flex items-center gap-2"><div className={`grid h-7 w-7 place-items-center rounded-lg ${alert ? 'bg-amber-500/15 text-amber-500' : 'bg-orange-500/10 text-orange-500'}`}><Icon size={14} /></div><p className="text-[10px] font-medium uppercase tracking-wider text-[var(--muted-foreground)]">{label}</p></div>
      <p className="mt-2 text-lg font-semibold text-[var(--foreground)]">{value}</p>
      <p className="mt-0.5 text-[10px] text-[var(--muted-foreground)]">{detail}</p>
    </div>
  );
}

function InspectorCard({ zone, person, onClose }) {
  return (
    <div data-tour="twin-inspector" className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <div><p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-orange-500">Selected object</p><h3 className="mt-0.5 text-sm font-semibold text-[var(--foreground)]">{zone ? zone.name : `Track ${person?.id}`}</h3></div>
        <button onClick={onClose} className="grid h-7 w-7 place-items-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]" aria-label="Close inspector"><X size={14} /></button>
      </div>
      {zone && (
        <div className="grid grid-cols-2 gap-2">
          <MiniStat label="Occupancy" value={`${zone.currentCount}/${zone.capacity}`} />
          <MiniStat label="Heat intensity" value={`${zone.utilization}%`} accent />
          <MiniStat label="Attractions" value={zone.attractionCount} />
          <MiniStat label="Avg dwell" value={formatDuration(zone.avgDwell)} />
          {zone.queueLength != null && <MiniStat label="Queue length" value={zone.queueLength} />}
          {zone.avgWait != null && <MiniStat label="Avg wait" value={formatDuration(zone.avgWait)} />}
          {zone.staffPresent != null && <MiniStat label="Staff present" value={zone.staffPresent ? 'Yes' : 'No'} />}
          <MiniStat label="Zone type" value={zone.type.replace('_', ' ')} />
          {zone.alerts.length > 0 && <p className="col-span-2 rounded-lg border border-amber-500/20 bg-amber-500/10 px-2.5 py-2 text-[10px] text-amber-500">{zone.alerts.length} active queue overflow alert</p>}
        </div>
      )}
      {person && (
        <div className="grid grid-cols-2 gap-2">
          <MiniStat label="Tracking ID" value={person.id} />
          <MiniStat label="Current zone" value={person.zone} accent />
          <MiniStat label="Velocity" value={`${person.velocity.toFixed(2)} m/s`} />
          <MiniStat label="Heading" value={`${person.heading.toFixed(1)}°`} />
          <MiniStat label="Source camera" value={person.sourceCamera} />
          <MiniStat label="Confidence" value={`${Math.round(person.confidence * 100)}%`} />
          <MiniStat label="Path points" value={person.pathTrace.length} />
          <MiniStat label="Purchase signal" value={person.willPurchase == null ? 'Pending' : person.willPurchase ? 'Will purchase' : 'No purchase'} />
          <p className="col-span-2 rounded-lg border border-emerald-500/15 bg-emerald-500/5 px-2.5 py-2 text-[10px] text-emerald-500">{person.isStaff ? 'Staff track' : 'Anonymous customer session'} · re-identification hash only</p>
        </div>
      )}
    </div>
  );
}

function MiniStat({ label, value, accent = false }) {
  return <div className="rounded-lg bg-[var(--muted)] px-2.5 py-2"><p className="text-[9px] uppercase tracking-wider text-[var(--muted-foreground)]">{label}</p><p className={`mt-1 truncate text-xs font-semibold ${accent ? 'text-orange-500' : 'text-[var(--foreground)]'}`}>{value}</p></div>;
}
