import { useState } from "react";
import {
  Server,
  Plus,
  RefreshCw,
  Trash2,
  CheckCircle2,
  XCircle,
  Shield,
  WifiOff,
} from "lucide-react";
import { useWorkflowStore } from "../store/workflowStore";
import { checkOllama } from "../../../services/ollamaService";
export default function ConnectionsPage() {
  const connections = useWorkflowStore((s) => s.connections);
  const add = useWorkflowStore((s) => s.addConnection);
  const remove = useWorkflowStore((s) => s.removeConnection);
  const [testing, setTesting] = useState(null);
  const [results, setResults] = useState({});
  const test = async (c) => {
    setTesting(c.id);
    try {
      if (c.type === "ollama") {
        const value = await checkOllama();
        setResults((r) => ({
          ...r,
          [c.id]: value.available
            ? { ok: true, text: `Connected · ${value.models.length} models` }
            : {
                ok: false,
                text: "Model qwen3.5:9b is not available. Run: ollama pull qwen3.5:9b",
              },
        }));
      } else
        setResults((r) => ({
          ...r,
          [c.id]: {
            ok: false,
            text: "MCP gateway is not configured in this UI-only deployment.",
          },
        }));
    } catch (error) {
      setResults((r) => ({
        ...r,
        [c.id]: { ok: false, text: `Ollama unavailable: ${error.message}` },
      }));
    } finally {
      setTesting(null);
    }
  };
  const addMcp = () => {
    const name = prompt("MCP server name");
    if (name)
      add({
        id: `mcp_${crypto.randomUUID().slice(0, 8)}`,
        type: "mcp",
        name,
        status: "unavailable",
        transport: "Streamable HTTP",
        endpoint: "Stored by server gateway",
        tools: 0,
        lastTestedAt: null,
      });
  };
  return (
    <div data-tour="agent-connections" className="space-y-5">
      <div className="flex justify-between">
        <div>
          <h1 className="text-xl font-bold">Agent Connections</h1>
          <p className="mt-1 text-xs text-[var(--muted-foreground)]">
            Server-managed Ollama and MCP connections. Secrets are never stored
            in browser state.
          </p>
        </div>
        <button
          onClick={addMcp}
          className="ui-button ui-button-primary px-3 py-2 text-xs"
        >
          <Plus size={14} />
          Add MCP server
        </button>
      </div>
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-600">
        <Shield size={14} className="mr-2 inline" />
        UI-only demo: connection records contain no credentials. Production MCP
        URLs, commands, headers, and environment secrets must be encrypted in
        the server gateway.
      </div>
      <div className="grid gap-3 lg:grid-cols-2">
        {connections.map((c) => (
          <article
            key={c.id}
            className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-indigo-500/10 text-indigo-500">
                <Server size={18} />
              </span>
              <span className="rounded-full bg-[var(--muted)] px-2 py-1 text-[9px] uppercase">
                {c.type}
              </span>
            </div>
            <h2 className="mt-3 text-sm font-semibold">{c.name}</h2>
            <p className="mt-1 text-[10px] text-[var(--muted-foreground)]">
              {c.type === "ollama"
                ? `Model: ${c.model} · URL: ${c.baseUrl}`
                : `${c.transport} · ${c.tools || 0} tools discovered`}
            </p>
            {results[c.id] && (
              <div
                className={`mt-3 flex items-start gap-2 rounded-lg p-2 text-[10px] ${results[c.id].ok ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"}`}
              >
                {results[c.id].ok ? (
                  <CheckCircle2 size={13} />
                ) : (
                  <WifiOff size={13} />
                )}
                <span>{results[c.id].text}</span>
              </div>
            )}
            <div className="mt-4 flex gap-2">
              <button
                onClick={() => test(c)}
                disabled={testing === c.id}
                className="ui-button flex-1 px-3 py-2 text-xs"
              >
                <RefreshCw
                  size={12}
                  className={testing === c.id ? "animate-spin" : ""}
                />
                {c.type === "ollama" ? "Test connection" : "Test & discover"}
              </button>
              {c.type === "mcp" && (
                <button
                  onClick={() => remove(c.id)}
                  className="ui-button px-3 text-red-500"
                >
                  <Trash2 size={13} />
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
