const DEPARTMENTS = [
  "Produce",
  "Bakery",
  "Meat & Poultry",
  "Seafood",
  "Dairy",
  "Frozen Food",
  "Grocery",
  "Beverages",
  "Snacks",
  "Household",
  "Personal Care",
  "Baby",
  "Deli",
  "Prepared Meals",
  "Health & Wellness",
];
const CATEGORY_SUFFIXES = [
  "Essentials",
  "Premium",
  "Everyday",
  "Family",
  "Fresh",
  "Value",
  "Organic",
  "Local",
];
const PRODUCT_NAMES = [
  "Baladi Bread",
  "Full Cream Milk",
  "Egyptian Rice",
  "Sunflower Oil",
  "White Sugar",
  "Red Apples",
  "Bananas",
  "Tomatoes",
  "Potatoes",
  "Chicken Breast",
  "Minced Beef",
  "Tilapia Fillet",
  "Feta Cheese",
  "Plain Yoghurt",
  "Frozen Molokhia",
  "Orange Juice",
  "Mineral Water",
  "Black Tea",
  "Ground Coffee",
  "Pasta",
  "Lentils",
  "Dish Soap",
  "Laundry Powder",
  "Baby Diapers",
  "Shampoo",
  "Date Biscuits",
  "Tahini",
  "Hummus",
  "Mixed Pickles",
  "Fresh Croissant",
];
const BRANDS = [
  "Juhayna",
  "Domty",
  "Edita",
  "Al Doha",
  "Abu Auf",
  "Vitrac",
  "Fresh Farm",
  "Nile Choice",
  "Cairo Pantry",
  "Alexandria Foods",
];

export function createRng(seed = 20260720) {
  let state = seed >>> 0;
  return () => (state = (1664525 * state + 1013904223) >>> 0) / 4294967296;
}
const pick = (items, rng) => items[Math.floor(rng() * items.length)];
export const departments = DEPARTMENTS;
export const categories = Array.from(
  { length: 40 },
  (_, i) =>
    `${DEPARTMENTS[i % DEPARTMENTS.length]} ${CATEGORY_SUFFIXES[i % CATEGORY_SUFFIXES.length]}`,
);
export const stores = [
  ["cairo-festival", "SupermarketTwin Cairo Festival Hypermarket", "New Cairo"],
  ["maadi", "SupermarketTwin Maadi Grand Market", "Maadi"],
  ["sheikh-zayed", "SupermarketTwin Sheikh Zayed Hypermarket", "Giza"],
  ["alexandria", "SupermarketTwin Alexandria Corniche", "Alexandria"],
  ["mansoura", "SupermarketTwin Mansoura Plaza", "Mansoura"],
].map(([id, name, city]) => ({ id, name, city, status: "live" }));

export function createProducts(seed = 41) {
  const rng = createRng(seed);
  return Array.from({ length: 320 }, (_, i) => {
    const department = DEPARTMENTS[i % DEPARTMENTS.length];
    const base = PRODUCT_NAMES[i % PRODUCT_NAMES.length];
    return {
      id: `SKU-${String(i + 1).padStart(4, "0")}`,
      sku: `SM-${100000 + i}`,
      gtin: `622${String(1000000000 + i).padStart(10, "0")}`,
      name: `${pick(BRANDS, rng)} ${base} ${i % 3 === 0 ? "1 kg" : i % 3 === 1 ? "500 g" : "1 unit"}`,
      brand: pick(BRANDS, rng),
      department,
      category: categories[i % categories.length],
      unit: i % 7 === 0 ? "kg" : "each",
      packSize: i % 3 === 0 ? "case 12" : "single",
      weighted: i % 7 === 0,
      perishable: [
        "Produce",
        "Bakery",
        "Meat & Poultry",
        "Seafood",
        "Dairy",
        "Deli",
        "Prepared Meals",
      ].includes(department),
      storage:
        department === "Frozen Food"
          ? "frozen"
          : ["Dairy", "Meat & Poultry", "Seafood"].includes(department)
            ? "chilled"
            : "ambient",
      price: Math.round((12 + rng() * 380) * 100) / 100,
      active: true,
    };
  });
}

export function createInventory(products = createProducts(), seed = 92) {
  const rng = createRng(seed);
  return products.map((product, i) => {
    const onHand = Math.floor(rng() * 180);
    const reserved = Math.floor(rng() * 8);
    const damaged = i % 43 === 0 ? 2 : 0;
    const quarantined = i % 79 === 0 ? 3 : 0;
    const expired = product.perishable && i % 61 === 0 ? 4 : 0;
    return {
      ...product,
      onHand,
      reserved,
      damaged,
      quarantined,
      expired,
      shelfStock: Math.min(onHand, Math.floor(rng() * 28)),
      backroomStock: Math.floor(rng() * 70),
      warehouseStock: Math.floor(rng() * 220),
      dailyDemand: Math.max(1, Math.round(rng() * 18)),
    };
  });
}

export function createBatches(products = createProducts(), seed = 77) {
  const rng = createRng(seed);
  return Array.from({ length: 140 }, (_, i) => ({
    id: `LOT-${String(i + 1).padStart(4, "0")}`,
    productId: products[i % products.length].id,
    quantity: 4 + Math.floor(rng() * 65),
    received: "2026-07-" + String(1 + (i % 18)).padStart(2, "0"),
    expiry: `2026-${i % 9 === 0 ? "07" : "08"}-${String(18 + (i % 12)).padStart(2, "0")}`,
    location: i % 3 === 0 ? "shelf" : "backroom",
  }));
}

export const zones = [
  ["entrance", "Main Entrance", 1, 8, 10, 12],
  ["carts", "Shopping Carts", 12, 8, 10, 12],
  ["produce", "Produce", 24, 8, 20, 20],
  ["bakery", "Bakery", 46, 8, 16, 20],
  ["meat", "Meat & Poultry", 64, 8, 18, 20],
  ["seafood", "Seafood", 84, 8, 14, 20],
  ["grocery-a", "Grocery Aisles A", 6, 32, 26, 28],
  ["grocery-b", "Grocery Aisles B", 34, 32, 26, 28],
  ["beverages", "Beverages & Snacks", 62, 32, 18, 28],
  ["household", "Household & Care", 82, 32, 16, 28],
  ["dairy", "Dairy", 6, 63, 18, 16],
  ["frozen", "Frozen Food", 26, 63, 18, 16],
  ["baby", "Baby & Personal Care", 46, 63, 18, 16],
  ["online", "Online Picking", 66, 63, 14, 16],
  ["service", "Customer Service", 82, 63, 16, 16],
  ["checkouts", "Staffed Checkouts", 5, 82, 44, 14],
  ["express", "Express Checkout", 51, 82, 18, 14],
  ["self-checkout", "Self Checkout", 71, 82, 18, 14],
  ["exit", "Main Exit", 91, 82, 7, 14],
  ["backroom", "Backroom", 101, 8, 17, 30],
  ["warehouse", "Warehouse", 101, 40, 17, 25],
  ["cold-room", "Cold Room", 101, 67, 17, 13],
  ["receiving", "Receiving Area", 101, 82, 17, 14],
  ["staff", "Staff Room", 91, 63, 8, 16],
].map(([id, name, x, y, w, h]) => ({ id, name, x, y, w, h, department: name }));

export function createDevices(storeId = "cairo-festival", seed = 55) {
  const rng = createRng(seed);
  const cameras = Array.from({ length: 26 }, (_, i) => {
    const zone = zones[i % zones.length];
    return {
      id: `CAM-${String(i + 1).padStart(2, "0")}`,
      name: `${zone.name} Camera ${1 + Math.floor(i / zones.length)}`,
      type: "camera",
      store: storeId,
      zone: zone.id,
      position: {
        x: zone.x + 2 + rng() * Math.max(2, zone.w - 4),
        y: zone.y + 2 + rng() * Math.max(2, zone.h - 4),
      },
      status: i === 9 ? "degraded" : i === 19 ? "maintenance" : "online",
      health: i === 9 ? "warning" : "healthy",
      lastHeartbeat: "2026-07-20T12:00:00+03:00",
      eventCount: Math.floor(rng() * 900),
      freshness: "4 sec",
      alert: i === 9,
    };
  });
  const sensorTypes = [
    "shelf-sensor",
    "temperature-sensor",
    "freezer-sensor",
    "fridge-sensor",
    "door-sensor",
    "pos-terminal",
    "self-checkout-terminal",
    "digital-price-label",
    "gateway",
  ];
  const sensors = Array.from({ length: 48 }, (_, i) => {
    const zone = zones[(i * 3) % zones.length];
    return {
      id: `DEV-${String(i + 1).padStart(2, "0")}`,
      name: `${zone.name} ${sensorTypes[i % sensorTypes.length]}`,
      type: sensorTypes[i % sensorTypes.length],
      store: storeId,
      zone: zone.id,
      position: { x: zone.x + zone.w / 2, y: zone.y + zone.h / 2 },
      status: i === 23 ? "offline" : "online",
      health: i === 23 ? "critical" : "healthy",
      lastHeartbeat: "2026-07-20T11:59:56+03:00",
      eventCount: Math.floor(rng() * 500),
      freshness: i === 23 ? "12 min" : "6 sec",
      alert: i === 23,
    };
  });
  return [...cameras, ...sensors];
}

export function createSales(seed = 88) {
  const rng = createRng(seed);
  return Array.from({ length: 30 }, (_, day) => ({
    date: `2026-07-${String(day + 1).padStart(2, "0")}`,
    netSales: Math.round(680000 + rng() * 520000),
    transactions: 1800 + Math.floor(rng() * 1400),
    visitors: 2600 + Math.floor(rng() * 1800),
    units: 6200 + Math.floor(rng() * 7000),
    cogs: Math.round(430000 + rng() * 300000),
  }));
}
