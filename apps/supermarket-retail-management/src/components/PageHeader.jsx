import { Clock, Wifi, Download, GitCompare } from "lucide-react";
import { useSupermarketStore } from "@supermarket/data-access";
export default function PageHeader({ title, subtitle, actions }) {
  const live = useSupermarketStore((s) => s.liveMode);
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
      <div>
        <h1 className="text-2xl font-bold text-[var(--foreground)] tracking-tight">
          {title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 mt-1">
          {subtitle && <p className="text-sm text-gray-400">{subtitle}</p>}
          <span className="flex items-center gap-1 text-[11px] text-gray-500">
            <Clock size={11} />
            20 Jul 2026, 12:00
          </span>
          {live && (
            <span className="flex items-center gap-1 text-[11px] text-emerald-500">
              <Wifi size={11} />
              <span className="pulse-live">Live</span>
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {actions}
        <button className="ui-button hidden sm:flex px-3 py-2 text-xs">
          <GitCompare size={13} />
          Compare
        </button>
        <button className="ui-button hidden sm:flex px-3 py-2 text-xs">
          <Download size={13} />
          Export
        </button>
      </div>
    </div>
  );
}
