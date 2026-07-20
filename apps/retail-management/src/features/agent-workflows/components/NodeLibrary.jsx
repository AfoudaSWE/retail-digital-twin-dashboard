import { useMemo, useState } from 'react';
import { Search, Star, LayoutTemplate } from 'lucide-react';
import { NODE_CATALOG, CATEGORY_STYLES } from '../domain/catalog';
import { WORKFLOW_TEMPLATES } from '../domain/templates';

export default function NodeLibrary({onTemplate}){
  const [search,setSearch]=useState(''); const [tab,setTab]=useState('nodes');
  const groups=useMemo(()=>Object.entries(NODE_CATALOG.filter(n=>`${n.label} ${n.description}`.toLowerCase().includes(search.toLowerCase())).reduce((all,node)=>{(all[node.category]??=[]).push(node);return all},{})),[search]);
  const drag=(event,node)=>{event.dataTransfer.setData('application/retail-node',node.type);event.dataTransfer.effectAllowed='move'};
  return <aside className="flex h-full w-[250px] shrink-0 flex-col border-r border-[var(--border)] bg-[var(--card)]">
    <div className="border-b border-[var(--border)] p-3"><div className="flex rounded-lg bg-[var(--muted)] p-1"><button onClick={()=>setTab('nodes')} className={`flex-1 rounded-md px-2 py-1.5 text-[11px] ${tab==='nodes'?'bg-[var(--card)] shadow-sm':''}`}>Nodes</button><button onClick={()=>setTab('templates')} className={`flex-1 rounded-md px-2 py-1.5 text-[11px] ${tab==='templates'?'bg-[var(--card)] shadow-sm':''}`}>Templates</button></div><label className="mt-2 flex items-center gap-2 rounded-lg border border-[var(--border)] px-2.5 py-2"><Search size={13}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search nodes..." className="w-full bg-transparent text-xs outline-none"/></label></div>
    <div className="flex-1 overflow-y-auto p-2">
      {tab==='nodes'?groups.map(([category,nodes])=><section key={category} className="mb-3"><h3 className="mb-1 px-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">{CATEGORY_STYLES[category]?.label}</h3>{nodes.map(node=>{const Icon=node.icon;return <div key={node.type} draggable onDragStart={e=>drag(e,node)} className="workflow-draggable group mb-1 flex items-center gap-2 rounded-lg border border-transparent p-2 hover:border-[var(--border)] hover:bg-[var(--muted)]" title={node.description}><span className="grid h-7 w-7 place-items-center rounded-md" style={{background:CATEGORY_STYLES[node.category]?.bg,color:CATEGORY_STYLES[node.category]?.color}}><Icon size={14}/></span><span className="min-w-0 flex-1 truncate text-[11px] font-medium">{node.label}</span><Star size={11} className="opacity-0 group-hover:opacity-50"/></div>})}</section>):WORKFLOW_TEMPLATES.filter(t=>`${t.name} ${t.description}`.toLowerCase().includes(search.toLowerCase())).map(template=><button key={template.id} onClick={()=>onTemplate(template)} className="mb-2 w-full rounded-lg border border-[var(--border)] p-3 text-left hover:border-orange-500/40 hover:bg-orange-500/5"><LayoutTemplate size={15} className="mb-2 text-orange-500"/><p className="text-xs font-semibold">{template.name}</p><p className="mt-1 text-[10px] leading-relaxed text-[var(--muted-foreground)]">{template.description}</p><p className="mt-2 text-[9px] text-orange-500">{template.nodes.length} nodes</p></button>)}
    </div>
  </aside>
}
