export const unavailable = (value) =>
  value === null || value === undefined || Number.isNaN(value) ? "—" : value;
const ratio = (numerator, denominator, percent = true) =>
  denominator > 0 ? (numerator / denominator) * (percent ? 100 : 1) : null;
export const supermarketKpis = {
  conversionRate: (transactions, visitors) => ratio(transactions, visitors),
  averageBasketValue: (sales, transactions) =>
    ratio(sales, transactions, false),
  unitsPerBasket: (units, transactions) => ratio(units, transactions, false),
  revenuePerVisitor: (sales, visitors) => ratio(sales, visitors, false),
  grossMargin: (sales, cogs) => ratio(sales - cogs, sales),
  availableStock: (stock) =>
    Math.max(
      0,
      stock.onHand -
        stock.reserved -
        stock.damaged -
        stock.quarantined -
        stock.expired,
    ),
  inStockRate: (available, active) => ratio(available, active),
  outOfStockRate: (out, active) => ratio(out, active),
  onShelfAvailability: (available, expected) => ratio(available, expected),
  daysOfSupply: (available, demand) => ratio(available, demand, false),
  inventoryTurnover: (cogs, averageInventory) =>
    ratio(cogs, averageInventory, false),
  sellThroughRate: (sold, received) => ratio(sold, received),
  wasteRate: (waste, sales) => ratio(waste, sales),
  shrinkageRate: (book, physical, sales) => ratio(book - physical, sales),
  supplierFillRate: (received, ordered) => ratio(received, ordered),
  orderFillRate: (fulfilled, orders) => ratio(fulfilled, orders),
  temperatureCompliance: (compliant, readings) => ratio(compliant, readings),
  averageQueueWait: (wait, served) => ratio(wait, served, false),
  checkoutUtilization: (busy, available) => ratio(busy, available),
  itemsScannedPerMinute: (items, minutes) => ratio(items, minutes, false),
};

export const expiryState = (
  expiry,
  now = new Date("2026-07-20T12:00:00+03:00"),
) => {
  const days = Math.ceil((new Date(expiry) - now) / 86400000);
  return days < 0 ? "expired" : days <= 3 ? "near-expiry" : "fresh";
};

export const selectFefoBatch = (batches) =>
  [...batches]
    .filter(
      (batch) => batch.quantity > 0 && expiryState(batch.expiry) !== "expired",
    )
    .sort((a, b) => new Date(a.expiry) - new Date(b.expiry))[0] ?? null;
