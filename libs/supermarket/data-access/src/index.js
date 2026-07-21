import { create } from "zustand";
import {
  createBatches,
  createDevices,
  createInventory,
  createProducts,
  createSales,
  stores,
} from "@mock-data/supermarket";
import { supermarketKpis } from "@supermarket/models";

const products = createProducts();
const inventory = createInventory(products);
const batches = createBatches(products);
const sales = createSales();
const initialOperational = {
  shelfGap: false,
  queueCongestion: false,
  temperatureAlert: false,
  cameraOffline: false,
  activeScenario: null,
  alertResolved: false,
};
export const supermarketRepository = {
  async getProducts() {
    return products;
  },
  async getInventory() {
    return inventory;
  },
  async getBatches() {
    return batches;
  },
  async getDevices(storeId) {
    return createDevices(storeId);
  },
  async getSales() {
    return sales;
  },
  async getStores() {
    return stores;
  },
  async getDashboard() {
    const today = sales.at(-1);
    const available = inventory.filter(
      (i) => supermarketKpis.availableStock(i) > 0,
    ).length;
    return {
      today,
      inventory,
      products,
      kpis: {
        customersInside: 128,
        visitorsToday: today.visitors,
        netSales: today.netSales,
        transactions: today.transactions,
        conversion: supermarketKpis.conversionRate(
          today.transactions,
          today.visitors,
        ),
        averageBasket: supermarketKpis.averageBasketValue(
          today.netSales,
          today.transactions,
        ),
        unitsPerBasket: supermarketKpis.unitsPerBasket(
          today.units,
          today.transactions,
        ),
        grossMargin: supermarketKpis.grossMargin(today.netSales, today.cogs),
        checkoutWait: 3.8,
        activeCheckouts: 18,
        onShelfAvailability: supermarketKpis.onShelfAvailability(302, 320),
        outOfStock: products.length - available,
        lowStock: inventory.filter(
          (i) => supermarketKpis.availableStock(i) < 12,
        ).length,
        expiring: batches.filter(
          (b) => new Date(b.expiry) <= new Date("2026-07-23"),
        ).length,
        wasteValue: 18420,
        orderFillRate: 94.7,
        coldAlerts: 1,
        aiActions: 7,
      },
    };
  },
};

export const useSupermarketStore = create((set, get) => ({
  stores,
  selectedStoreId: stores[0].id,
  sidebarOpen: false,
  sidebarCollapsed: false,
  theme: "light",
  liveMode: true,
  speed: 1,
  paused: false,
  tick: 0,
  notifications: [],
  operational: { ...initialOperational },
  setSelectedStore: (id) => set({ selectedStoreId: id }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  toggleTheme: () =>
    set((s) => {
      const theme = s.theme === "light" ? "dark" : "light";
      return { theme };
    }),
  setLiveMode: (liveMode) => set({ liveMode }),
  setSpeed: (speed) => set({ speed }),
  togglePaused: () => set((s) => ({ paused: !s.paused })),
  advance: () => set((s) => ({ tick: s.tick + 1 })),
  addNotification: (n) =>
    set((s) => ({ notifications: [n, ...s.notifications].slice(0, 50) })),
  clearNotifications: () => set({ notifications: [] }),
  triggerScenario: (id) =>
    set((s) => {
      if (id === "reset")
        return {
          operational: { ...initialOperational },
          notifications: [],
          tick: 0,
          paused: false,
        };
      const operational = {
        ...s.operational,
        activeScenario: id,
        shelfGap: id === "empty-shelf",
        queueCongestion: id === "checkout-congestion" || id.includes("rush"),
        temperatureAlert: id === "temperature-alert",
        cameraOffline: id === "camera-offline",
        alertResolved: false,
      };
      return {
        operational,
        notifications: [
          {
            id: `${id}-${s.tick}`,
            title: id.replaceAll("-", " "),
            message:
              "Connected Supermarket demo scenario activated. Digital Twin, alerts, KPIs and workflow context updated.",
            createdAt: new Date().toISOString(),
          },
          ...s.notifications,
        ],
      };
    }),
  approveReplenishment: () =>
    set((s) => ({
      operational: { ...s.operational, shelfGap: false, alertResolved: true },
      notifications: [
        {
          id: `replenished-${s.tick}`,
          title: "Shelf replenished",
          message:
            "Manager approval recorded. Backroom milk moved to the shelf and the shelf-gap alert was resolved.",
          createdAt: new Date().toISOString(),
        },
        ...s.notifications,
      ],
    })),
  getSelectedStore: () =>
    stores.find((store) => store.id === get().selectedStoreId) || stores[0],
}));
