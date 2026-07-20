# Retail non-regression report

## Contract comparison

| Contract          | Before migration                                                                   | After migration                                   | Result              |
| ----------------- | ---------------------------------------------------------------------------------- | ------------------------------------------------- | ------------------- |
| Routes            | 18 route literals, default `/`                                                     | Same 18 paths and default                         | Unchanged           |
| Navigation        | 14 items from Command Center through Settings                                      | Same labels and order                             | Unchanged           |
| KPI functions     | Existing dashboard, footfall, queue, sales, inventory, stores and product services | Same source modules and formulas                  | Unchanged           |
| Service contracts | Existing named mock and AI service exports                                         | Same names and return behavior                    | Unchanged           |
| Event contracts   | `eventType`, organization/store/source/timestamp/correlation/payload               | Same runtime implementation                       | Unchanged           |
| Public exports    | Existing module exports                                                            | Existing exports plus route compatibility surface | Backward compatible |
| Theme/branding    | RetailTwin, current light/dark tokens and `retail-twin-theme` key                  | Same Retail source and styles                     | Unchanged           |
| Digital Twin      | JSONL feed, state mapping and simulation event generation                          | Same file and functions                           | Unchanged           |
| Agent workflows   | Existing catalog, templates, tools, graph, permissions, runtime, Ollama/MCP        | Same implementation                               | Unchanged           |
| Mock data         | Existing values, generators and relationships                                      | Same Retail files                                 | Unchanged           |

## Verification comparison

- Before: tests passed — 3 files, 8 tests. Build passed — 2,862 modules.
- After characterization: Retail tests passed — 5 files, 13 tests.
- Before lint: no lint target existed.
- After: Nx Retail lint target added and passing.
- After build: Nx Retail build passed with the original 2,862 transformed modules.

## Infrastructure-only Retail changes

- Relocated the application into `apps/retail-management`.
- Added Nx project targets, Vite root/output/cache configuration and TypeScript workspace paths.
- Added a route compatibility export.
- Added characterization and protected-route tests.

Pre-existing failures: none in baseline tests/build; lint was not configured. Migration regressions
fixed: Vite configuration loading required `--configLoader runner` under the Windows sandbox. No
Retail business regression was identified.

## Verification environment limitation

The `nx serve retail-management` target was invoked. This managed execution environment blocks
Vite's development dependency optimizer when its esbuild subprocess resolves installed packages
across the app-root sandbox boundary. The production Vite build, route contract tests, lint, and
all unit and characterization tests passed. Run the documented serve command in a normal local
shell for the remaining interactive browser/console smoke check.
