import { beforeEach, describe, expect, it } from "vitest";
import { useSupermarketStore } from "@supermarket/data-access";
describe("shelf gap connected demo", () => {
  beforeEach(() => useSupermarketStore.getState().triggerScenario("reset"));
  it("checks backroom context, pauses for approval, replenishes and resolves the alert", () => {
    useSupermarketStore.getState().triggerScenario("empty-shelf");
    let state = useSupermarketStore.getState();
    expect(state.operational.shelfGap).toBe(true);
    expect(state.notifications[0].message).toContain("workflow");
    state.approveReplenishment();
    state = useSupermarketStore.getState();
    expect(state.operational.shelfGap).toBe(false);
    expect(state.operational.alertResolved).toBe(true);
    expect(state.notifications[0].title).toBe("Shelf replenished");
  });
});
