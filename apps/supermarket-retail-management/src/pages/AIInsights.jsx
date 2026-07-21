import {
  BrainCircuit,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import { useSupermarketStore } from "@supermarket/data-access";
const base = [
  [
    "Empty shelf while stock exists in backroom",
    "Dairy",
    "Full Cream Milk",
    "High",
    "4,850 EGP recovered sales",
    "Approve priority replenishment",
    "Empty Shelf with Backroom Stock",
  ],
  [
    "Product may run out before next delivery",
    "Produce",
    "Red Apples",
    "High",
    "12,400 EGP estimated lost sales",
    "Review transfer or purchase recommendation",
    "Predicted Stockout",
  ],
  [
    "Near-expiry inventory requires action",
    "Dairy",
    "Plain Yoghurt lot LOT-0019",
    "Medium",
    "6,240 EGP at-risk value",
    "Review markdown, return or donation",
    "Near-Expiry Recovery",
  ],
  [
    "Bakery production exceeds demand",
    "Bakery",
    "Baladi Bread",
    "Medium",
    "3,100 EGP estimated waste",
    "Review tomorrow production plan",
    "High Fresh-Food Waste",
  ],
  [
    "Checkout congestion above target",
    "Checkout",
    "Staffed lanes",
    "High",
    "8.6 min wait",
    "Approve opening checkout 12",
    "Queue Congestion",
  ],
  [
    "Supplier fill rate declined",
    "Grocery",
    "Nile Delta Foods",
    "Medium",
    "Fill rate 81%",
    "Create supplier follow-up",
    "Supplier Delivery Risk",
  ],
  [
    "Online picking is behind SLA",
    "Omnichannel",
    "Picking zone",
    "High",
    "14 orders at risk",
    "Reassign an approved picker",
    "Daily Manager Brief",
  ],
  [
    "Fridge repeatedly near its limit",
    "Cold Chain",
    "Dairy fridge 04",
    "Critical",
    "34,200 EGP stock exposed",
    "Request human inspection",
    "Cold-Chain Excursion",
  ],
  [
    "Aisle traffic is high but sales are low",
    "Beverages",
    "Beverages aisle",
    "Low",
    "Conversion estimate -8%",
    "Review assortment and display",
    "Promotion Underperformance",
  ],
];
export default function AIInsights() {
  const store = useSupermarketStore((s) => s.getSelectedStore());
  return (
    <>
      <PageHeader
        title="Supermarket AI Insights"
        subtitle="Evidence-based recommendations from the reused Ollama qwen3.5:4b provider"
      />
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {base.map(
          (
            [title, department, product, severity, impact, action, workflow],
            i,
          ) => (
            <article key={title} className="glass rounded-xl p-5">
              <div className="flex items-start justify-between">
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-orange-500/10 text-orange-500">
                  <BrainCircuit size={17} />
                </span>
                <span
                  className={`text-[9px] px-2 py-1 rounded-full ${severity === "Critical" || severity === "High" ? "bg-red-500/10 text-red-500" : "bg-amber-500/10 text-amber-500"}`}
                >
                  {severity}
                </span>
              </div>
              <h2 className="text-sm font-semibold mt-4">{title}</h2>
              <p className="text-[11px] text-gray-500 mt-2 leading-relaxed">
                Observed from current demo KPIs. This is a model suggestion, not
                a guaranteed fact.
              </p>
              <div className="mt-4 space-y-2 text-[10px]">
                <Row label="Store" value={store.name} />
                <Row label="Department" value={department} />
                <Row label="Product / zone" value={product} />
                <Row label="Supporting KPI" value={impact} />
                <Row label="Data freshness" value={`${4 + i} sec`} />
                <Row label="Related workflow" value={workflow} />
              </div>
              <div className="mt-4 rounded-lg bg-orange-500/5 border border-orange-500/10 p-3">
                <p className="text-[9px] text-gray-500 uppercase">
                  Recommended action
                </p>
                <p className="text-[11px] mt-1 font-medium">{action}</p>
              </div>
              <div className="flex items-center gap-1.5 text-[9px] text-amber-500 mt-3">
                <ShieldCheck size={11} />
                Human approval required before operational change
              </div>
            </article>
          ),
        )}
      </div>
    </>
  );
}
function Row({ label, value }) {
  return (
    <div className="flex justify-between gap-3 border-b border-[var(--border)] pb-2">
      <span className="text-gray-500">{label}</span>
      <span className="text-right">{value}</span>
    </div>
  );
}
