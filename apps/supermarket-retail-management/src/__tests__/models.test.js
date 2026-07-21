import { describe, expect, it } from "vitest";
import {
  expiryState,
  selectFefoBatch,
  supermarketKpis,
  unavailable,
} from "@supermarket/models";
describe("Supermarket KPI formulas", () => {
  it("calculates business formulas without changing Retail functions", () => {
    const k = supermarketKpis;
    expect(k.conversionRate(80, 100)).toBe(80);
    expect(k.averageBasketValue(1000, 10)).toBe(100);
    expect(k.unitsPerBasket(35, 10)).toBe(3.5);
    expect(k.grossMargin(1000, 700)).toBe(30);
    expect(
      k.availableStock({
        onHand: 100,
        reserved: 10,
        damaged: 3,
        quarantined: 2,
        expired: 5,
      }),
    ).toBe(80);
    expect(k.onShelfAvailability(94, 100)).toBe(94);
    expect(k.daysOfSupply(80, 20)).toBe(4);
    expect(k.wasteRate(25, 1000)).toBe(2.5);
    expect(k.supplierFillRate(90, 100)).toBe(90);
    expect(k.temperatureCompliance(97, 100)).toBe(97);
    expect(k.averageQueueWait(180, 60)).toBe(3);
    expect(k.checkoutUtilization(45, 60)).toBe(75);
  });
  it("returns unavailable instead of dividing by zero", () => {
    expect(supermarketKpis.conversionRate(1, 0)).toBeNull();
    expect(unavailable(supermarketKpis.conversionRate(1, 0))).toBe("—");
  });
  it("classifies expiry and selects FEFO", () => {
    expect(expiryState("2026-07-19")).toBe("expired");
    expect(expiryState("2026-07-22")).toBe("near-expiry");
    expect(
      selectFefoBatch([
        { id: "later", expiry: "2026-08-10", quantity: 4 },
        { id: "first", expiry: "2026-07-24", quantity: 2 },
      ]).id,
    ).toBe("first");
  });
});
