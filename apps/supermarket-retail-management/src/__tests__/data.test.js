import { describe, expect, it } from "vitest";
import {
  createBatches,
  createDevices,
  createInventory,
  createProducts,
  departments,
  categories,
  stores,
  zones,
} from "@mock-data/supermarket";
describe("deterministic Egyptian Supermarket dataset", () => {
  it("meets MVP scale and uses meaningful data", () => {
    const a = createProducts(),
      b = createProducts();
    expect(a).toEqual(b);
    expect(a).toHaveLength(320);
    expect(a[0].name).not.toMatch(/Product \d/);
    expect(departments.length).toBeGreaterThanOrEqual(15);
    expect(categories.length).toBeGreaterThanOrEqual(40);
    expect(stores).toHaveLength(5);
    expect(zones.length).toBeGreaterThanOrEqual(24);
    expect(createBatches(a).length).toBeGreaterThanOrEqual(100);
    expect(createInventory(a)).toHaveLength(320);
  });
  it("creates realistic device contracts", () => {
    const devices = createDevices();
    expect(devices.filter((d) => d.type === "camera")).toHaveLength(26);
    expect(devices.filter((d) => d.type !== "camera")).toHaveLength(48);
    devices.forEach((d) =>
      expect(d).toEqual(
        expect.objectContaining({
          id: expect.any(String),
          name: expect.any(String),
          store: expect.any(String),
          zone: expect.any(String),
          position: expect.any(Object),
          status: expect.any(String),
          health: expect.any(String),
          lastHeartbeat: expect.any(String),
          eventCount: expect.any(Number),
          freshness: expect.any(String),
          alert: expect.any(Boolean),
        }),
      ),
    );
  });
});
