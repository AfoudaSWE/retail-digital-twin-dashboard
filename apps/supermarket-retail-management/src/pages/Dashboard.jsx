import { useEffect, useState } from "react";
import {
  Users,
  Footprints,
  Banknote,
  Receipt,
  Percent,
  ShoppingBasket,
  Boxes,
  Timer,
  ScanLine,
  AlertTriangle,
  Sparkles,
  Thermometer,
} from "lucide-react";
import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";
import MetricCard from "@retail/components/common/MetricCard.jsx";
import ChartCard from "@retail/components/common/ChartCard.jsx";
import PageHeader from "../components/PageHeader.jsx";
import {
  supermarketRepository,
  useSupermarketStore,
} from "@supermarket/data-access";
import { DEMO_SCENARIOS } from "@supermarket/configuration";

const money = (value) => `${Math.round(value).toLocaleString("en-EG")} EGP`;
const hourly = Array.from({ length: 12 }, (_, i) => ({
  hour: `${8 + i}:00`,
  footfall: 180 + Math.round(Math.sin(i / 2) * 90 + i * 18),
  sales: 42 + Math.round(Math.sin(i / 2 + 0.5) * 22 + i * 5),
  queue: 2 + Math.round(Math.max(0, Math.sin(i / 1.6) * 5)),
}));
const depts = [
  "Produce",
  "Grocery",
  "Dairy",
  "Bakery",
  "Meat",
  "Beverages",
  "Household",
].map((name, i) => ({
  name,
  sales: 290 - i * 24 + (i % 2) * 42,
  waste: i < 4 ? 18 - i * 3 : 2,
  availability: 91 + (i % 5),
}));
export default function Dashboard() {
  const [data, setData] = useState(null);
  const operational = useSupermarketStore((s) => s.operational);
  useEffect(() => {
    supermarketRepository.getDashboard().then(setData);
  }, []);
  if (!data)
    return (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 8 }, (_, i) => (
          <MetricCard key={i} loading />
        ))}
      </div>
    );
  const k = data.kpis;
  const metrics = [
    ["Customers Inside Now", k.customersInside, Users],
    ["Visitors Today", k.visitorsToday, Footprints],
    ["Net Sales Today", money(k.netSales), Banknote],
    ["Completed Transactions", k.transactions, Receipt],
    ["Conversion Rate", k.conversion.toFixed(1) + "%", Percent],
    ["Average Basket Value", money(k.averageBasket), ShoppingBasket],
    ["Units per Basket", k.unitsPerBasket.toFixed(1), Boxes],
    ["Gross Margin", k.grossMargin.toFixed(1) + "%", Percent],
    [
      "Checkout Wait Time",
      (operational.queueCongestion ? "8.6" : k.checkoutWait) + " min",
      Timer,
    ],
    ["Active Checkout Counters", k.activeCheckouts, ScanLine],
    [
      "On-Shelf Availability",
      (operational.shelfGap ? "92.8" : k.onShelfAvailability.toFixed(1)) + "%",
      Boxes,
    ],
    [
      "Out-of-Stock Products",
      k.outOfStock + (operational.shelfGap ? 1 : 0),
      AlertTriangle,
    ],
    ["Low-Stock Products", k.lowStock, AlertTriangle],
    ["Expiring Products", k.expiring, Timer],
    ["Waste Value", money(k.wasteValue), Banknote],
    ["Online Order Fill Rate", k.orderFillRate + "%", ShoppingBasket],
    [
      "Active Cold-Chain Alerts",
      operational.temperatureAlert ? 2 : k.coldAlerts,
      Thermometer,
    ],
    ["AI Recommended Actions", k.aiActions, Sparkles],
  ];
  return (
    <>
      <PageHeader
        title="Supermarket Command Center"
        subtitle="Live operations across sales, inventory, fresh food and fulfilment"
      />
      <div className="glass rounded-xl p-4 mb-5">
        <div className="flex items-center justify-between gap-3 mb-3">
          <div>
            <h2 className="text-sm font-semibold">Demo Control Panel</h2>
            <p className="text-[11px] text-gray-500">
              Connected deterministic scenarios update Twin, KPIs, alerts and
              workflows.
            </p>
          </div>
          {operational.activeScenario && (
            <span className="text-[10px] px-2 py-1 rounded bg-orange-500/10 text-orange-500 capitalize">
              {operational.activeScenario.replaceAll("-", " ")}
            </span>
          )}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {DEMO_SCENARIOS.map((s) => (
            <button
              key={s.id}
              onClick={() =>
                useSupermarketStore.getState().triggerScenario(s.id)
              }
              className={`ui-button shrink-0 px-3 py-2 text-[10px] ${s.id === "reset" ? "border-red-500/30 text-red-500" : ""}`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mb-5">
        {metrics.map(([title, value, icon], i) => (
          <MetricCard
            key={title}
            title={title}
            value={value}
            icon={icon}
            change={i % 4 === 0 ? 2.4 : null}
            color={i === 11 || i === 12 ? "red" : i === 16 ? "amber" : "cyan"}
          />
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-4 mb-4">
        <ChartCard
          title="Footfall vs Sales"
          subtitle="Hourly traffic and EGP sales index"
        >
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={hourly}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--grid)" />
              <XAxis dataKey="hour" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Legend />
              <Area dataKey="footfall" stroke="#f97316" fill="#f9731633" />
              <Area dataKey="sales" stroke="#111113" fill="#11111318" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Sales by Department" subtitle="EGP thousands">
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={depts}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--grid)" />
              <XAxis dataKey="name" tick={{ fontSize: 9 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="sales" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {[
          "Inventory Health",
          "Fresh Food Performance",
          "Online vs In-Store Sales",
        ].map((title, i) => (
          <ChartCard key={title} title={title}>
            <div className="space-y-3">
              {depts.slice(i, i + 4).map((d) => (
                <div key={d.name}>
                  <div className="flex justify-between text-[11px]">
                    <span>{d.name}</span>
                    <span>{d.availability}%</span>
                  </div>
                  <div className="h-2 bg-[var(--muted)] rounded mt-1">
                    <div
                      className="h-full bg-orange-500 rounded"
                      style={{ width: `${d.availability}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        ))}
      </div>
    </>
  );
}
