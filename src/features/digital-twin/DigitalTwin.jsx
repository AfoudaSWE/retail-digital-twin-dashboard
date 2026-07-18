import { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '../../store/appStore';
import { getDigitalTwinState, generateLiveEvents } from '../../services/mock/digitalTwinService';
import PageHeader from '../../components/common/PageHeader.jsx';
import ThreeStoreScene from './ThreeStoreScene.jsx';
import { formatDuration, formatEGP } from '../../constants';
import {
  Play, Pause, RotateCcw, ZoomIn, ZoomOut, Thermometer, Radio,
  Package, MapPin, X, LogIn, LogOut, User, CreditCard,
  AlertTriangle, ChevronRight, Box, MousePointer2, Orbit,
} from 'lucide-react';

const ICON_MAP = {
  customer_enter: LogIn,
  customer_exit: LogOut,
  zone_move: MapPin,
  queue_alert: AlertTriangle,
  pos_available: CreditCard,
  stock_critical: Package,
  staff_move: User,
  payment_complete: CreditCard,
};

export default function DigitalTwin() {
  const storeId = useAppStore(s => s.selectedStoreId);
  const simulationPaused = useAppStore(s => s.simulationPaused);
  const toggleSimulation = useAppStore(s => s.toggleSimulation);
  const [tick, setTick] = useState(0);
  const [state, setState] = useState(null);
  const [events, setEvents] = useState([]);
  const [selectedZone, setSelectedZone] = useState(null);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [showSensors, setShowSensors] = useState(true);
  const [showShelves, setShowShelves] = useState(true);
  const [showTrails, setShowTrails] = useState(false);

  useEffect(() => {
    if (simulationPaused) return undefined;
    const interval = setInterval(() => setTick(current => current + 1), 3000);
    return () => clearInterval(interval);
  }, [simulationPaused]);

  useEffect(() => {
    const nextState = getDigitalTwinState(storeId, tick);
    setState(nextState);
    setEvents(previous => [...generateLiveEvents(tick), ...previous].slice(0, 30));
  }, [storeId, tick]);

  const handleReset = useCallback(() => {
    setTick(0);
    setSelectedZone(null);
    setSelectedCustomer(null);
    setZoom(1);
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
  const customerData = selectedCustomer ? state.customers.find(customer => customer.id === selectedCustomer) : null;

  return (
    <div>
      <PageHeader title="Live Digital Twin" subtitle="Real-time 3D store operations and spatial intelligence" />

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <ControlButton onClick={toggleSimulation} active={!simulationPaused}>
          {simulationPaused ? <Play size={13} /> : <Pause size={13} />}
          {simulationPaused ? 'Resume' : 'Pause live'}
        </ControlButton>
        <ControlButton onClick={handleReset}>
          <RotateCcw size={13} /> Reset view
        </ControlButton>

        <div className="ui-button overflow-hidden p-0">
          <button onClick={() => setZoom(value => Math.max(0.65, value - 0.1))} className="p-2 hover:text-orange-500" aria-label="Zoom out">
            <ZoomOut size={13} />
          </button>
          <span className="min-w-10 text-center text-[11px] text-[var(--muted-foreground)]">{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(value => Math.min(1.65, value + 0.1))} className="p-2 hover:text-orange-500" aria-label="Zoom in">
            <ZoomIn size={13} />
          </button>
        </div>

        <div className="mx-1 hidden h-6 w-px bg-[var(--border)] sm:block" />
        <ToggleButton active={showHeatmap} onClick={() => setShowHeatmap(value => !value)} icon={Thermometer} label="Heatmap" />
        <ToggleButton active={showSensors} onClick={() => setShowSensors(value => !value)} icon={Radio} label="Sensors" />
        <ToggleButton active={showShelves} onClick={() => setShowShelves(value => !value)} icon={Package} label="Fixtures" />
        <ToggleButton active={showTrails} onClick={() => setShowTrails(value => !value)} icon={MapPin} label="Movement" />

        <div className="ml-auto hidden items-center gap-4 xl:flex">
          <Legend color="bg-zinc-100" label={`Customers ${state.customers.length}`} />
          <Legend color="bg-orange-500" label={`Staff ${state.staff.length}`} />
          <Legend color="bg-amber-400" label="In queue" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_320px]">
        <section className="glass relative min-h-[620px] overflow-hidden rounded-xl border-[var(--border)] bg-black">
          <div className="pointer-events-none absolute left-4 top-4 z-10 flex items-center gap-2 rounded-lg border border-white/10 bg-black/65 px-3 py-2 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              {!simulationPaused && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-70" />}
              <span className={`relative inline-flex h-2 w-2 rounded-full ${simulationPaused ? 'bg-zinc-500' : 'bg-orange-500'}`} />
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white">3D Operations View</p>
              <p className="text-[9px] text-zinc-400">Updated {new Date(state.timestamp).toLocaleTimeString('en-EG')}</p>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-4 left-4 z-10 hidden items-center gap-3 rounded-lg border border-white/10 bg-black/60 px-3 py-2 text-[10px] text-zinc-400 backdrop-blur-md sm:flex">
            <span className="flex items-center gap-1.5"><Orbit size={12} className="text-orange-500" /> Drag to orbit</span>
            <span className="flex items-center gap-1.5"><MousePointer2 size={12} className="text-orange-500" /> Click to inspect</span>
            <span>Scroll to zoom</span>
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
        </section>

        <aside className="flex min-h-0 flex-col gap-4">
          {(zoneData || customerData) ? (
            <InspectorCard
              zone={zoneData}
              customer={customerData}
              onClose={() => { setSelectedZone(null); setSelectedCustomer(null); }}
            />
          ) : (
            <div className="glass rounded-xl p-4">
              <div className="mb-2 flex items-center gap-2">
                <Box size={15} className="text-orange-500" />
                <h3 className="text-sm font-semibold text-[var(--foreground)]">Scene inspector</h3>
              </div>
              <p className="text-xs leading-relaxed text-[var(--muted-foreground)]">
                Select a zone or customer in the 3D scene to inspect occupancy, dwell time, conversion, and live operational status.
              </p>
            </div>
          )}

          <div className="glass flex min-h-[360px] flex-1 flex-col overflow-hidden rounded-xl">
            <div className="flex items-center gap-2 border-b border-[var(--border)] px-4 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-500 pulse-live" />
              <h3 className="text-sm font-semibold text-[var(--foreground)]">Live activity</h3>
              <span className="ml-auto rounded-full bg-orange-500/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-orange-500">Streaming</span>
            </div>
            <div className="no-scrollbar max-h-[460px] flex-1 space-y-1 overflow-y-auto p-2.5">
              {events.map(event => {
                const EventIcon = ICON_MAP[event.type] || ChevronRight;
                return (
                  <div key={event.id} className="flex items-start gap-2.5 rounded-lg p-2.5 hover:bg-[var(--muted)]">
                    <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-orange-500/10">
                      <EventIcon size={11} className="text-orange-500" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] leading-relaxed text-[var(--foreground)]">{event.message}</p>
                      <p className="mt-0.5 text-[9px] text-[var(--muted-foreground)]">{new Date(event.timestamp).toLocaleTimeString('en-EG')}</p>
                    </div>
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
  return (
    <button onClick={onClick} className={`ui-button px-3 py-2 text-xs font-medium ${active ? 'border-orange-500/30 text-orange-500' : ''}`}>
      {children}
    </button>
  );
}

function ToggleButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[11px] font-medium transition-colors ${
        active
          ? 'border-orange-500/30 bg-orange-500/10 text-orange-500'
          : 'border-[var(--border)] bg-[var(--card)] text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]'
      }`}
    >
      <Icon size={12} /> {label}
    </button>
  );
}

function Legend({ color, label }) {
  return <span className="flex items-center gap-1.5 text-[10px] text-[var(--muted-foreground)]"><span className={`h-2 w-2 rounded-full ${color}`} />{label}</span>;
}

function InspectorCard({ zone, customer, onClose }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-orange-500">Selected object</p>
          <h3 className="mt-0.5 text-sm font-semibold text-[var(--foreground)]">{zone ? zone.name : `Session ${customer?.id}`}</h3>
        </div>
        <button onClick={onClose} className="grid h-7 w-7 place-items-center rounded-md text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]" aria-label="Close inspector">
          <X size={14} />
        </button>
      </div>

      {zone && (
        <div className="grid grid-cols-2 gap-2">
          <MiniStat label="Occupancy" value={`${zone.currentCount}/${zone.capacity}`} />
          <MiniStat label="Utilization" value={`${zone.utilization}%`} accent />
          <MiniStat label="Visitors" value={zone.visitorsToday} />
          <MiniStat label="Avg dwell" value={formatDuration(zone.avgDwell)} />
          <MiniStat label="Engagement" value={`${zone.engagementRate}%`} />
          <MiniStat label="Conversion" value={`${zone.conversion}%`} />
          <MiniStat label="Sales" value={formatEGP(zone.salesGenerated)} />
          <MiniStat label="Staff" value={zone.assignedStaff} />
          {zone.alerts > 0 && <p className="col-span-2 rounded-lg border border-amber-500/20 bg-amber-500/10 px-2.5 py-2 text-[10px] text-amber-500">{zone.alerts} active operational alert</p>}
        </div>
      )}

      {customer && (
        <div className="grid grid-cols-2 gap-2">
          <MiniStat label="Tracking ID" value={customer.id} />
          <MiniStat label="Current zone" value={customer.zone} accent />
          <MiniStat label="Visit duration" value={formatDuration(customer.visitDuration)} />
          <MiniStat label="Zones visited" value={customer.zonesVisited} />
          <MiniStat label="Dwell time" value={formatDuration(customer.dwellTime)} />
          <MiniStat label="Queue" value={customer.queueStatus || 'Not queued'} />
          <p className="col-span-2 rounded-lg border border-emerald-500/15 bg-emerald-500/5 px-2.5 py-2 text-[10px] text-emerald-500">Anonymous session · no identity data collected</p>
        </div>
      )}
    </div>
  );
}

function MiniStat({ label, value, accent = false }) {
  return (
    <div className="rounded-lg bg-[var(--muted)] px-2.5 py-2">
      <p className="text-[9px] uppercase tracking-wider text-[var(--muted-foreground)]">{label}</p>
      <p className={`mt-1 truncate text-xs font-semibold ${accent ? 'text-orange-500' : 'text-[var(--foreground)]'}`}>{value}</p>
    </div>
  );
}
