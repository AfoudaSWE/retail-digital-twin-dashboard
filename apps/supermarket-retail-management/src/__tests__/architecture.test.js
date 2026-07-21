import { describe, expect, it } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { resolve, join } from "node:path";
import { SUPERMARKET_ROUTES } from "../App.jsx";
const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
describe("Nx architecture and route isolation", () => {
  it("registers all Supermarket routes independently", () => {
    expect(SUPERMARKET_ROUTES).toContain("/digital-twin");
    expect(SUPERMARKET_ROUTES).toContain("/agent-workflows");
    expect(SUPERMARKET_ROUTES).toContain("/cold-chain");
    expect(new Set(SUPERMARKET_ROUTES).size).toBe(SUPERMARKET_ROUTES.length);
  });
  it("has no Retail to Supermarket dependency", () => {
    const retail = resolve(process.cwd(), "apps/retail-management/src");
    for (const file of walk(retail).filter((f) =>
      /\.(js|jsx|ts|tsx)$/.test(f),
    )) {
      expect(readFileSync(file, "utf8")).not.toMatch(
        /@supermarket|libs[\\/]supermarket/,
      );
    }
  });
});
