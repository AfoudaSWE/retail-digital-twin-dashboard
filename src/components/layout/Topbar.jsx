import { useAppStore } from '../../store/appStore';
import {
  Search, Bell, Moon, Sun, Activity, Signal, Menu, Play, Pause, RotateCcw
} from 'lucide-react';
import StoreSelector from '../common/StoreSelector.jsx';

export default function Topbar() {
  const sidebarCollapsed = useAppStore(s => s.sidebarCollapsed);
  const liveMode = useAppStore(s => s.liveMode);
  const setLiveMode = useAppStore(s => s.setLiveMode);
  const theme = useAppStore(s => s.theme);
  const toggleTheme = useAppStore(s => s.toggleTheme);
  const demoMode = useAppStore(s => s.demoMode);
  const simulationPaused = useAppStore(s => s.simulationPaused);
  const toggleSimulation = useAppStore(s => s.toggleSimulation);
  const resetDemo = useAppStore(s => s.resetDemo);
  const setSidebarOpen = useAppStore(s => s.setSidebarOpen);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-30 h-14 flex items-center justify-between px-3 sm:px-4 gap-2
        ${sidebarCollapsed ? 'lg:left-[68px]' : 'lg:left-[240px]'}
        topbar-surface backdrop-blur-xl border-b transition-all duration-300`}
    >
      {/* Left side */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Mobile menu */}
        <button
          className="lg:hidden text-[var(--muted-foreground)] hover:text-[var(--foreground)] p-1.5 rounded-md hover:bg-[var(--muted)]"
          onClick={() => setSidebarOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={20} />
        </button>

        <StoreSelector />

        {/* Live mode toggle */}
        <div className="hidden sm:flex items-center gap-0.5 bg-[var(--muted)] rounded-lg p-0.5 border border-[var(--border)]">
          <button
            onClick={() => setLiveMode(true)}
            className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all ${
              liveMode ? 'bg-[var(--card)] text-[var(--foreground)] shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              {liveMode && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 pulse-live" />}
              Live
            </span>
          </button>
          <button
            onClick={() => setLiveMode(false)}
            className={`px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all ${
              !liveMode ? 'bg-[var(--card)] text-orange-500 shadow-sm' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
            }`}
          >
            Historical
          </button>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Demo indicator */}
        {demoMode && (
          <div className="hidden md:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20">
            <Activity size={12} className="text-amber-400" />
            <span className="text-[11px] font-medium text-amber-400">Demo Mode</span>
            <button
              onClick={toggleSimulation}
              className="ml-0.5 text-amber-400/70 hover:text-amber-300"
              title={simulationPaused ? 'Resume simulation' : 'Pause simulation'}
              aria-label={simulationPaused ? 'Resume simulation' : 'Pause simulation'}
            >
              {simulationPaused ? <Play size={12} /> : <Pause size={12} />}
            </button>
            <button
              onClick={resetDemo}
              className="text-amber-400/70 hover:text-amber-300"
              title="Reset Demo"
              aria-label="Reset Demo"
            >
              <RotateCcw size={12} />
            </button>
          </div>
        )}

        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg text-[var(--muted-foreground)] hover:text-orange-500 hover:bg-[var(--muted)] transition-colors"
          aria-label="Notifications"
        >
          <Bell size={16} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
        </button>

        {/* Theme */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-[var(--muted-foreground)] hover:text-orange-500 hover:bg-[var(--muted)] transition-colors"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* System status */}
        <div className="hidden md:flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[var(--muted)] border border-[var(--border)]">
          <Signal size={11} className="text-emerald-400" />
          <span className="text-[11px] text-gray-400">OK</span>
        </div>

        {/* User */}
        <button className="flex items-center gap-2 px-1.5 sm:px-2 py-1.5 rounded-lg hover:bg-[var(--muted)] transition-colors">
          <div className="w-7 h-7 rounded-full bg-brand-500 flex items-center justify-center shrink-0 ring-2 ring-orange-500/15">
            <span className="text-[11px] font-bold text-white">RM</span>
          </div>
          <div className="hidden lg:block text-left">
            <p className="text-xs font-medium text-gray-200">Retail Manager</p>
          </div>
        </button>
      </div>
    </header>
  );
}
