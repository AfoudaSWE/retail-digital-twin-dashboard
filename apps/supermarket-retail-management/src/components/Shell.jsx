import { NavLink, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Shield,
  Bell,
  Moon,
  Sun,
  Signal,
  Play,
  Pause,
  Gauge,
} from "lucide-react";
import { supermarketManagementConfig } from "@supermarket/configuration";
import { useSupermarketStore } from "@supermarket/data-access";

function Sidebar({ mobile = false }) {
  const collapsed = useSupermarketStore((s) => s.sidebarCollapsed) && !mobile;
  const open = useSupermarketStore((s) => s.sidebarOpen);
  const toggle = useSupermarketStore((s) => s.toggleSidebar);
  const close = () => useSupermarketStore.getState().setSidebarOpen(false);
  return (
    <aside
      className={`${mobile ? "w-[280px]" : "fixed left-0 top-0"} z-40 h-dvh flex flex-col transition-all duration-300 ${collapsed ? "w-[68px]" : "w-[240px]"} sidebar-surface border-r shadow-[4px_0_24px_rgba(0,0,0,.04)]`}
    >
      <div
        className={`flex items-center h-14 border-b border-[var(--border)] shrink-0 ${collapsed ? "justify-center px-2" : "gap-2.5 px-3"}`}
      >
        <div className="w-10 h-9 rounded-lg bg-black text-orange-500 grid place-items-center font-black text-lg">
          S
        </div>
        {!collapsed && (
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold leading-tight">
              SupermarketTwin AI
            </p>
            <p className="text-[9px] text-[var(--muted-foreground)] uppercase tracking-[.1em]">
              Hypermarket Intelligence
            </p>
          </div>
        )}
        {mobile && (
          <button onClick={close} className="ml-auto">
            <X size={18} />
          </button>
        )}
      </div>
      <nav className="flex-1 py-3 px-2 overflow-y-auto no-scrollbar">
        <div className="space-y-0.5">
          {supermarketManagementConfig.navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={close}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-[12px] font-medium transition-all ${isActive ? "bg-orange-500/10 text-orange-500 border border-orange-500/20" : "text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--muted)] border border-transparent"} ${collapsed ? "justify-center px-2" : ""}`
              }
            >
              <item.icon size={17} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </NavLink>
          ))}
        </div>
      </nav>
      {!collapsed && (
        <div className="px-3 py-2 mx-2 mb-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
          <div className="flex items-center gap-2 text-[11px] text-emerald-500">
            <Shield size={12} />
            Anonymous Analytics
          </div>
          <p className="text-[9px] text-gray-500 mt-1">
            No identity, face or demographic inference
          </p>
        </div>
      )}
      {!mobile && (
        <button
          onClick={toggle}
          className="h-10 border-t border-[var(--border)] grid place-items-center text-gray-500 hover:text-orange-500"
        >
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      )}
    </aside>
  );
}

function Topbar() {
  const [notes, setNotes] = useState(false);
  const collapsed = useSupermarketStore((s) => s.sidebarCollapsed);
  const stores = useSupermarketStore((s) => s.stores);
  const selected = useSupermarketStore((s) => s.selectedStoreId);
  const theme = useSupermarketStore((s) => s.theme);
  const live = useSupermarketStore((s) => s.liveMode);
  const paused = useSupermarketStore((s) => s.paused);
  const speed = useSupermarketStore((s) => s.speed);
  const notifications = useSupermarketStore((s) => s.notifications);
  return (
    <header
      className={`fixed top-0 right-0 left-0 z-30 h-14 flex items-center justify-between px-3 sm:px-4 gap-2 ${collapsed ? "lg:left-[68px]" : "lg:left-[240px]"} topbar-surface backdrop-blur-xl border-b transition-all`}
    >
      <div className="flex items-center gap-2">
        <button
          className="lg:hidden p-1.5"
          onClick={() => useSupermarketStore.getState().setSidebarOpen(true)}
        >
          <Menu size={20} />
        </button>
        <select
          value={selected}
          onChange={(e) =>
            useSupermarketStore.getState().setSelectedStore(e.target.value)
          }
          className="workflow-input max-w-[210px] h-9 py-1"
        >
          <option value={selected}>
            {stores.find((s) => s.id === selected)?.name}
          </option>
          {stores
            .filter((s) => s.id !== selected)
            .map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
        </select>
        <div className="hidden sm:flex bg-[var(--muted)] p-0.5 rounded-lg border border-[var(--border)]">
          <button
            onClick={() => useSupermarketStore.getState().setLiveMode(true)}
            className={`px-2.5 py-1.5 rounded-md text-[11px] ${live ? "bg-[var(--card)] shadow-sm" : ""}`}
          >
            Live
          </button>
          <button
            onClick={() => useSupermarketStore.getState().setLiveMode(false)}
            className={`px-2.5 py-1.5 rounded-md text-[11px] ${!live ? "bg-[var(--card)] text-orange-500 shadow-sm" : ""}`}
          >
            Playback
          </button>
        </div>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={() => useSupermarketStore.getState().togglePaused()}
          className="ui-button px-2 py-1.5 text-[11px]"
        >
          {paused ? <Play size={12} /> : <Pause size={12} />}
          <span className="hidden md:inline">
            {paused ? "Resume" : "Pause"}
          </span>
        </button>
        <button
          onClick={() =>
            useSupermarketStore.getState().setSpeed(speed === 4 ? 1 : speed * 2)
          }
          className="ui-button px-2 py-1.5 text-[11px]"
        >
          <Gauge size={12} />
          {speed}x
        </button>
        <div className="relative">
          <button
            onClick={() => setNotes(!notes)}
            className="relative p-2 text-gray-500 hover:text-orange-500"
          >
            <Bell size={16} />
            {notifications.length > 0 && (
              <span className="absolute right-0 top-0 w-4 h-4 rounded-full bg-red-500 text-white text-[9px] grid place-items-center">
                {notifications.length}
              </span>
            )}
          </button>
          {notes && (
            <div className="absolute right-0 top-11 w-[330px] max-w-[90vw] rounded-xl glass shadow-xl overflow-hidden">
              <div className="p-3 border-b border-[var(--border)] text-xs font-semibold">
                Operations notifications
              </div>
              {notifications.length ? (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className="p-3 border-b border-[var(--border)]"
                  >
                    <p className="text-xs font-semibold capitalize">
                      {n.title}
                    </p>
                    <p className="text-[10px] text-gray-500 mt-1">
                      {n.message}
                    </p>
                  </div>
                ))
              ) : (
                <p className="p-6 text-center text-xs text-gray-500">
                  No notifications
                </p>
              )}
            </div>
          )}
        </div>
        <button
          onClick={() => useSupermarketStore.getState().toggleTheme()}
          className="p-2 text-gray-500 hover:text-orange-500"
        >
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <span className="hidden md:flex items-center gap-1 text-[11px] text-gray-500 px-2">
          <Signal size={11} className="text-emerald-500" />
          OK
        </span>
        <div className="w-7 h-7 rounded-full bg-orange-500 text-white grid place-items-center text-[10px] font-bold">
          SM
        </div>
      </div>
    </header>
  );
}

export default function Shell() {
  const collapsed = useSupermarketStore((s) => s.sidebarCollapsed);
  const open = useSupermarketStore((s) => s.sidebarOpen);
  const theme = useSupermarketStore((s) => s.theme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  return (
    <div className="min-h-screen app-surface">
      {open && (
        <div
          onClick={() => useSupermarketStore.getState().setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
        />
      )}
      <div className="hidden lg:block">
        <Sidebar />
      </div>
      <div
        className={`lg:hidden fixed inset-y-0 left-0 z-40 transition-transform ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Sidebar mobile />
      </div>
      <Topbar />
      <main
        className={`pt-14 min-h-screen transition-all ${collapsed ? "lg:pl-[68px]" : "lg:pl-[240px]"}`}
      >
        <div className="p-3 sm:p-4 lg:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
