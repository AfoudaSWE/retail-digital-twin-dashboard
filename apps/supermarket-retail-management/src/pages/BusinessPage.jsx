import { useEffect, useMemo, useState } from "react";
import {
  Search,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Package,
  Thermometer,
  Truck,
  ShoppingBag,
} from "lucide-react";
import PageHeader from "../components/PageHeader.jsx";
import ChartCard from "@retail/components/common/ChartCard.jsx";
import StatusBadge from "@retail/components/common/StatusBadge.jsx";
import { supermarketRepository } from "@supermarket/data-access";
import { supermarketKpis, expiryState } from "@supermarket/models";

const definitions = {
  footfall: [
    "Footfall Analytics",
    "Anonymous occupancy, zone dwell and traffic flow",
  ],
  checkout: [
    "Checkout Analytics",
    "Queue wait, utilisation, service rate and interventions",
  ],
  sales: [
    "Sales Intelligence",
    "Net sales, margin, basket and department performance",
  ],
  catalog: [
    "Product Catalog",
    "SKU, GTIN, pack, weight and storage master data",
  ],
  inventory: [
    "Inventory",
    "Shelf, backroom, reserved, damaged, quarantined and in-transit stock",
  ],
  "shelf-availability": [
    "Shelf Availability",
    "Facings, gaps and on-shelf availability",
  ],
  replenishment: ["Replenishment", "Prioritised backroom-to-shelf tasks"],
  "fresh-food": [
    "Fresh Food",
    "Production, yield, freshness and department waste",
  ],
  expiry: [
    "Expiry Management",
    "Best-before, use-by, FEFO and recovery recommendations",
  ],
  waste: ["Waste & Shrinkage", "Fresh waste, damage and inventory variance"],
  promotions: [
    "Pricing & Promotions",
    "Base, loyalty, multi-buy and markdown performance",
  ],
  purchasing: [
    "Purchasing",
    "Purchase orders, receipts and expected deliveries",
  ],
  suppliers: [
    "Suppliers",
    "Fill rate, lead time, quality and return scorecards",
  ],
  omnichannel: [
    "Omnichannel",
    "Click-and-collect, delivery, picking and substitutions",
  ],
  "cold-chain": ["Cold Chain", "Fridge, freezer and cold-room compliance"],
  stores: ["Stores", "Five Egyptian supermarket and hypermarket branches"],
  alerts: ["Alerts", "Prioritised operational alerts requiring attention"],
  settings: [
    "Settings",
    "Application, simulation, workflow and data preferences",
  ],
};
export default function BusinessPage({ type }) {
  const [inventory, setInventory] = useState([]);
  const [products, setProducts] = useState([]);
  const [batches, setBatches] = useState([]);
  const [stores, setStores] = useState([]);
  const [query, setQuery] = useState("");
  useEffect(() => {
    Promise.all([
      supermarketRepository.getInventory(),
      supermarketRepository.getProducts(),
      supermarketRepository.getBatches(),
      supermarketRepository.getStores(),
    ]).then(([i, p, b, s]) => {
      setInventory(i);
      setProducts(p);
      setBatches(b);
      setStores(s);
    });
  }, []);
  const [title, subtitle] = definitions[type];
  const rows = useMemo(() => {
    if (type === "stores")
      return stores.map((s) => ({
        id: s.id,
        name: s.name,
        detail: s.city,
        value: "Live",
        status: "healthy",
      }));
    if (type === "expiry")
      return batches
        .slice(0, 80)
        .map((b) => ({
          id: b.id,
          name: b.productId,
          detail: `Expires ${b.expiry}`,
          value: `${b.quantity} units`,
          status: expiryState(b.expiry),
        }));
    if (["catalog", "promotions", "sales"].includes(type))
      return products
        .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 60)
        .map((p) => ({
          id: p.id,
          name: p.name,
          detail: `${p.department} · ${p.gtin}`,
          value: `${p.price.toLocaleString("en-EG")} EGP`,
          status: p.perishable ? "perishable" : "active",
        }));
    return inventory
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 60)
      .map((p) => ({
        id: p.id,
        name: p.name,
        detail: `Shelf ${p.shelfStock} · Backroom ${p.backroomStock}`,
        value: `${supermarketKpis.availableStock(p)} available`,
        status:
          supermarketKpis.availableStock(p) < 12 ? "low stock" : "healthy",
      }));
  }, [type, inventory, products, batches, stores, query]);
  const cards = [
    ["Records", rows.length, Package],
    [
      "Needs attention",
      rows.filter((r) =>
        ["low stock", "expired", "near-expiry"].includes(r.status),
      ).length,
      AlertTriangle,
    ],
    ["Service level", "94.7%", CheckCircle2],
    ["Data freshness", "6 sec", Clock],
  ];
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {cards.map(([label, value, Icon]) => (
          <div key={label} className="glass rounded-xl p-4">
            <div className="flex items-center gap-2 text-[11px] text-gray-500">
              <Icon size={14} />
              {label}
            </div>
            <p className="text-2xl font-bold mt-2">{value}</p>
          </div>
        ))}
      </div>
      <ChartCard
        title={`${title} overview`}
        actions={
          <div className="relative">
            <Search
              size={13}
              className="absolute left-2.5 top-2.5 text-gray-500"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              className="workflow-input pl-8 h-8 py-1 w-44"
            />
          </div>
        }
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] uppercase text-gray-500 border-b border-[var(--border)]">
                <th className="py-2">Name</th>
                <th>Details</th>
                <th>Value</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-[var(--border)] last:border-0 text-xs hover:bg-[var(--muted)]"
                >
                  <td className="py-3 pr-4 font-medium">{row.name}</td>
                  <td className="pr-4 text-gray-500">{row.detail}</td>
                  <td className="pr-4">{row.value}</td>
                  <td>
                    <span
                      className={`px-2 py-1 rounded-full text-[9px] ${["healthy", "active"].includes(row.status) ? "bg-emerald-500/10 text-emerald-500" : ["low stock", "near-expiry"].includes(row.status) ? "bg-amber-500/10 text-amber-500" : "bg-red-500/10 text-red-500"}`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
      <div className="grid md:grid-cols-3 gap-4 mt-4">
        {[
          [
            Truck,
            "Human-controlled actions",
            "Purchase, transfer, supplier contact and assignment require approval.",
          ],
          [
            Thermometer,
            "Freshness and safety",
            "Temperature suggestions never declare food safe automatically.",
          ],
          [
            ShoppingBag,
            "API-ready service layer",
            "Pages consume repository methods so mock services can be replaced.",
          ],
        ].map(([Icon, t, d]) => (
          <div key={t} className="glass rounded-xl p-4">
            <Icon className="text-orange-500" size={20} />
            <h3 className="text-sm font-semibold mt-3">{t}</h3>
            <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
              {d}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}
