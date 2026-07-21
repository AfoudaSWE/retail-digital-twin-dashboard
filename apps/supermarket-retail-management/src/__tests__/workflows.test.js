import { describe, expect, it } from "vitest";
import { NODE_CATALOG as RETAIL_NODES } from "@retail/features/agent-workflows/domain/catalog.js";
import {
  SUPERMARKET_NODES,
  SUPERMARKET_TEMPLATES,
  OLLAMA_REUSE,
  MCP_REUSE,
} from "@supermarket/workflows";
describe("Supermarket workflow extensions", () => {
  it("registers isolated nodes and all ten templates", () => {
    expect(SUPERMARKET_NODES.length).toBeGreaterThanOrEqual(45);
    expect(SUPERMARKET_TEMPLATES).toHaveLength(10);
    expect(SUPERMARKET_NODES.some((n) => n.type === "shelfGapTrigger")).toBe(
      true,
    );
    expect(
      SUPERMARKET_NODES.some(
        (n) =>
          n.type === "quarantineRecommendation" && n.defaults.requiresApproval,
      ),
    ).toBe(true);
  });
  it("reuses provider contracts without mutating Retail catalog", () => {
    expect(OLLAMA_REUSE.model).toBe("qwen3.5:4b");
    expect(MCP_REUSE.highRiskRequiresApproval).toBe(true);
    expect(RETAIL_NODES.some((n) => n.type === "shelfGapTrigger")).toBe(false);
  });
});
