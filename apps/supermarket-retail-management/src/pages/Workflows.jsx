import { Link } from "react-router-dom";
import {
  Workflow,
  Boxes,
  ShieldCheck,
  BrainCircuit,
  PlugZap,
  Wrench,
} from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import {
  SUPERMARKET_NODES,
  SUPERMARKET_TEMPLATES,
  OLLAMA_REUSE,
  MCP_REUSE,
} from "@supermarket/workflows";
export default function Workflows() {
  return (
    <>
      <PageHeader
        title="Agent Workflows"
        subtitle="Retail workflow engine with isolated Supermarket nodes, triggers and templates"
        actions={
          <Link
            to="/agent-workflows/new"
            className="ui-button ui-button-primary px-3 py-2 text-xs"
          >
            Open workflow editor
          </Link>
        }
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
        <Card
          icon={Workflow}
          label="Templates"
          value={SUPERMARKET_TEMPLATES.length}
        />
        <Card
          icon={Boxes}
          label="Supermarket nodes"
          value={SUPERMARKET_NODES.length}
        />
        <Card
          icon={BrainCircuit}
          label="Ollama model"
          value={OLLAMA_REUSE.model}
        />
        <Card icon={PlugZap} label="MCP governance" value="Approval gated" />
      </div>
      <div className="grid xl:grid-cols-[1.25fr_.75fr] gap-4">
        <div className="glass rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-[var(--border)]">
            <h2 className="text-sm font-semibold">
              Supermarket workflow templates
            </h2>
            <p className="text-[10px] text-gray-500 mt-1">
              Built on the existing graph, validation, runtime, execution and
              approval foundation.
            </p>
          </div>
          {SUPERMARKET_TEMPLATES.map((t) => (
            <article
              key={t.id}
              className="p-4 border-b border-[var(--border)] last:border-0 hover:bg-[var(--muted)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-xs font-semibold">{t.name}</h3>
                  <p className="text-[10px] text-gray-500 mt-1">
                    {t.description}
                  </p>
                </div>
                <span className="text-[9px] text-orange-500 shrink-0">
                  {t.nodes.length} nodes
                </span>
              </div>
              <div className="flex gap-1.5 overflow-x-auto mt-3 pb-1">
                {t.nodes.map((n, i) => (
                  <span
                    key={n.id}
                    className="flex items-center gap-1 shrink-0 text-[9px] px-2 py-1 rounded bg-[var(--muted)]"
                  >
                    {i > 0 && <span className="text-orange-500">→</span>}
                    {n.type}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <div className="space-y-4">
          <div className="glass rounded-xl p-4">
            <h2 className="text-sm font-semibold">Governed reuse</h2>
            <div className="space-y-3 mt-4">
              <Feature
                icon={BrainCircuit}
                title="Ollama provider"
                text={`${OLLAMA_REUSE.model} via ${OLLAMA_REUSE.endpoint}`}
              />
              <Feature
                icon={PlugZap}
                title="MCP registry"
                text={MCP_REUSE.registry}
              />
              <Feature
                icon={ShieldCheck}
                title="Human approval"
                text="Price, quarantine, transfers, purchase, disposal, staff and high-risk tools pause."
              />
              <Feature
                icon={Wrench}
                title="Retry and audit"
                text="Existing idempotent runtime, logs, permissions and histories are reused."
              />
            </div>
          </div>
          <div className="glass rounded-xl p-4">
            <h2 className="text-sm font-semibold">Extension node registry</h2>
            <div className="flex flex-wrap gap-1.5 mt-3 max-h-[420px] overflow-y-auto">
              {SUPERMARKET_NODES.map((n) => (
                <span
                  key={n.type}
                  className="text-[9px] px-2 py-1.5 rounded bg-orange-500/5 border border-orange-500/10"
                >
                  {n.label}
                  {n.defaults.requiresApproval ? " · approval" : ""}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
function Card({ icon: Icon, label, value }) {
  return (
    <div className="glass rounded-xl p-4">
      <Icon size={15} className="text-orange-500" />
      <p className="text-lg font-bold mt-3 truncate">{value}</p>
      <p className="text-[10px] text-gray-500">{label}</p>
    </div>
  );
}
function Feature({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-3">
      <span className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 grid place-items-center shrink-0">
        <Icon size={14} />
      </span>
      <div>
        <p className="text-xs font-medium">{title}</p>
        <p className="text-[10px] text-gray-500 mt-1">{text}</p>
      </div>
    </div>
  );
}
