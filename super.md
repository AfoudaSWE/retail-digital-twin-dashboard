You are a senior Nx monorepo architect, React engineer, retail technology specialist, and Digital Twin developer.

Inspect the current Nx workspace and create a new React application named:

supermarket-retail-management

Suggested product name:

SupermarketTwin AI

The new application must be based on the existing:

retail-management

application.

It must reuse the same application shell, layout, visual design, shared components, Digital Twin foundation, and AI Workflow feature.

However, it must contain Supermarket and Hypermarket-specific business features, mock data, Digital Twin layout, zones, cameras, products, inventory, KPIs, alerts, and AI workflows.

Do not modify or break the existing Retail application.

==================================================
0. HIGHEST-PRIORITY REQUIREMENTS
==================================================

The existing Retail Management application is a protected baseline.

The new Supermarket application must:

- Use the same layout as Retail.
- Use the same visual design as Retail.
- Use the same white, orange, and black color palette.
- Use the same typography.
- Use the same card styling.
- Use the same spacing.
- Use the same sidebar design.
- Use the same topbar design.
- Use the same tables.
- Use the same charts.
- Use the same buttons and form controls.
- Use the same loading states.
- Use the same responsive behavior.
- Reuse the existing AI Workflow feature.
- Reuse the existing Agent Workflow editor.
- Reuse the existing Ollama integration.
- Reuse the existing MCP integration.
- Reuse the existing Digital Twin foundation.

The new application must not:

- Change the existing Retail business.
- Change existing Retail KPIs.
- Change Retail routes.
- Change Retail navigation.
- Change Retail mock data.
- Change Retail Digital Twin behavior.
- Change Retail AI Workflow behavior.
- Change Retail components in a way that alters their appearance.
- Apply Supermarket rules to the Retail application.
- Duplicate the complete Retail application without using reusable libraries.
- create new generic components when compatible shared components already exist.

If Supermarket requirements differ from Retail:

1. Keep Retail unchanged.
2. Create a Supermarket-specific configuration, adapter, component, hook, service, or library.
3. Reuse the stable shared foundation.
4. Do not introduce conditional Supermarket logic directly into protected Retail pages.

==================================================
1. INSPECT THE CURRENT WORKSPACE FIRST
==================================================

Before modifying code:

1. Read repository instructions and applicable AGENTS.md files.
2. Inspect nx.json.
3. Inspect package.json and the lock file.
4. Inspect all applications and libraries.
5. Identify the current Retail application project name.
6. Inspect the Retail:
   - App shell.
   - Sidebar.
   - Topbar.
   - Theme.
   - Design tokens.
   - Routes.
   - Navigation.
   - Pages.
   - Shared components.
   - Charts.
   - Tables.
   - State management.
   - Data-access services.
   - Mock-data services.
   - Digital Twin implementation.
   - Customer movement simulation.
   - Camera simulation.
   - Agent Workflow builder.
   - AI Insights.
   - Ollama integration.
   - MCP connections and tools.
   - Roles and permissions.
   - Tests.
7. Identify what can be reused without changing Retail behavior.
8. Run current lint, tests, and production builds.
9. Record pre-existing failures separately.
10. Create a concise implementation plan.
11. Then implement the new application.

Do not initialize another repository.

Do not rewrite the existing workspace.

Do not upgrade unrelated dependencies.

==================================================
2. CREATE THE NEW NX APPLICATION
==================================================

Create:

apps/supermarket-retail-management

Register it as a normal Nx application.

It must run independently using a command equivalent to:

nx serve supermarket-retail-management

It must build independently using:

nx build supermarket-retail-management

Create Supermarket-specific libraries where appropriate:

libs/
  supermarket/
    configuration/
    models/
    dashboard/
    digital-twin/
    footfall/
    checkout/
    sales/
    catalog/
    inventory/
    shelf-availability/
    replenishment/
    fresh-food/
    expiry/
    waste/
    promotions/
    purchasing/
    suppliers/
    omnichannel/
    cold-chain/
    alerts/
    ai-insights/
    workflows/
    data-access/

  mock-data/
    supermarket/

Adjust names to current workspace conventions.

Do not move existing Retail business into Supermarket libraries.

==================================================
3. DEPENDENCY DIRECTION
==================================================

Use the following dependency direction:

shared ← retail ← supermarket

Allowed:

- supermarket → shared
- supermarket → stable Retail public libraries
- retail → shared
- applications → their relevant libraries

Forbidden:

- retail → supermarket
- shared → supermarket
- shared → retail
- retail-management app → supermarket libraries

Supermarket may reuse stable Retail components and functionality.

This does not authorize Supermarket to modify Retail behavior.

Configure Nx module-boundary tags and rules when the workspace already uses them.

==================================================
4. SAME DESIGN AS RETAIL
==================================================

The Supermarket application must visually look like part of the same product family as Retail.

Use exactly the same:

- White background and surfaces.
- Orange primary color.
- Black or near-black typography and navigation.
- Card radius.
- Card shadows.
- Border style.
- Button appearance.
- Form controls.
- Table style.
- Chart style.
- Sidebar.
- Topbar.
- Page headers.
- KPI cards.
- Icon approach.
- Typography scale.
- Grid system.
- Spacing system.
- Loading skeletons.
- Empty states.
- Error states.
- Toasts.
- Drawers.
- Modals.
- Animations.
- Responsive breakpoints.

Do not create a blue, purple, dark, or futuristic theme.

Do not redesign the application.

The new application should feel like the same Retail application specialized for a Supermarket.

Use application-specific branding only for:

- Application name.
- Logo text.
- Supermarket navigation.
- Supermarket business content.
- Supermarket Digital Twin map.
- Supermarket data and KPIs.

Prefer reusing the existing Retail AppShell with configuration such as:

supermarketManagementConfig

The configuration may define:

- Product name.
- Logo text.
- Navigation.
- Routes.
- Feature flags.
- KPI cards.
- Demo scenarios.
- Store selector.
- Supermarket terminology.

==================================================
5. SAME APPLICATION LAYOUT
==================================================

Reuse the existing Retail layout.

The application must have:

- The same sidebar.
- The same sidebar collapse behavior.
- The same topbar.
- The same store selector.
- The same date-range selector.
- The same live/historical switch.
- The same notification area.
- The same user menu.
- The same theme behavior.
- The same page containers.
- The same desktop, tablet, and mobile behavior.

Only the navigation items and business pages should be adapted for Supermarket.

Suggested navigation:

- Command Center.
- Live Digital Twin.
- Footfall Analytics.
- Checkout Analytics.
- Sales Intelligence.
- Product Catalog.
- Inventory.
- Shelf Availability.
- Replenishment.
- Fresh Food.
- Expiry Management.
- Waste & Shrinkage.
- Pricing & Promotions.
- Purchasing.
- Suppliers.
- Omnichannel.
- Cold Chain.
- Stores.
- Alerts.
- AI Insights.
- Agent Workflows.
- Settings.

==================================================
6. SUPERMARKET COMMAND CENTER
==================================================

Create a Supermarket Command Center using the same Retail dashboard layout and components.

Reuse the existing:

- Page header.
- KPI card layout.
- Chart cards.
- Insight cards.
- Alert cards.
- Store selector.
- Date filters.
- Live indicators.

Replace Retail demo content with Supermarket-specific data.

Primary KPIs:

- Customers Inside Now.
- Visitors Today.
- Net Sales Today.
- Completed Transactions.
- Conversion Rate.
- Average Basket Value.
- Units per Basket.
- Gross Margin.
- Checkout Wait Time.
- Active Checkout Counters.
- On-Shelf Availability.
- Out-of-Stock Products.
- Low-Stock Products.
- Expiring Products.
- Waste Value.
- Online Order Fill Rate.
- Active Cold-Chain Alerts.
- AI Recommended Actions.

Charts:

- Footfall vs Sales.
- Sales by Hour.
- Sales by Department.
- Occupancy Trend.
- Checkout Queue Trend.
- Inventory Health.
- On-Shelf Availability.
- Waste by Department.
- Promotion Performance.
- Store Comparison.
- Fresh Food Performance.
- Online vs In-Store Sales.

Reuse existing Retail charts where the presentation is compatible.

Do not modify the original Retail chart implementations.

==================================================
7. SUPERMARKET DIGITAL TWIN
==================================================

Reuse the existing Retail Digital Twin technical foundation and layout style.

Do not copy or reuse the Retail mock store map as Supermarket data.

Create a separate, larger Supermarket/Hypermarket Digital Twin.

The Supermarket twin must visually contain:

- Main entrance.
- Main exit.
- Shopping-cart area.
- Produce section.
- Bakery.
- Meat and poultry section.
- Seafood section.
- Dairy section.
- Frozen-food section.
- Grocery aisles.
- Beverages.
- Snacks.
- Household products.
- Personal-care products.
- Baby products.
- Promotional end caps.
- Customer service.
- Staff room.
- Backroom.
- Warehouse area.
- Cold room.
- Receiving area.
- Online-order picking area.
- Staffed checkout lanes.
- Express checkout.
- Self-checkout area.

Use many more entities than the current Retail demo.

==================================================
8. SUPERMARKET CAMERAS AND DEVICES
==================================================

Create realistic Supermarket Digital Twin mock devices.

Add at least:

- 20–30 cameras.
- Entrance cameras.
- Exit cameras.
- Aisle cameras.
- Checkout cameras.
- Self-checkout cameras.
- Fresh-food cameras.
- Bakery camera.
- Backroom cameras.
- Receiving-dock camera.
- Cold-room camera.
- Online-picking-area cameras.

Also simulate:

- Shelf sensors.
- Temperature sensors.
- Freezer sensors.
- Fridge sensors.
- Door sensors.
- POS terminals.
- Self-checkout terminals.
- Digital price labels.
- Device gateways.

Each device must have:

- ID.
- Name.
- Type.
- Store.
- Zone.
- Position.
- Online/offline status.
- Health status.
- Last heartbeat.
- Current event count.
- Data freshness.
- Alert state.

Camera states:

- Online.
- Offline.
- Degraded.
- Maintenance.
- High latency.

Do not render all camera feeds as video.

Use camera markers and preview panels with controlled mock snapshots or abstract placeholders.

==================================================
9. LIVE MOVING MOCK DATA
==================================================

Create a deterministic live simulation for the Supermarket Digital Twin.

Simulate:

- 80–200 anonymous customers inside the store.
- Customers entering and exiting.
- Customers taking shopping carts.
- Customers moving between aisles.
- Customers stopping near shelves.
- Customers visiting fresh-food areas.
- Customers entering checkout queues.
- Customers moving to another queue.
- Customers completing payment.
- Customers leaving the store.
- Employees moving between zones.
- Storekeepers replenishing shelves.
- Online-order pickers moving between aisles.
- Checkout counters opening and closing.
- Self-checkout interventions.
- Shelf-stock changes.
- Temperature readings.
- Device online/offline events.
- Queue congestion.
- Product stockouts.
- Near-expiry alerts.
- Promotional-area engagement.
- Backroom-to-shelf replenishment.

The simulation must:

- Use a seeded pseudo-random generator.
- Be deterministic after reset.
- Not generate random values during React rendering.
- Update through a simulation service.
- Support pause.
- Support resume.
- Support reset.
- Support speed controls such as 1x, 2x, and 4x.
- Support Live and Playback modes.
- Avoid memory leaks.
- Avoid unnecessary React re-renders.
- Remain smooth with many moving objects.
- Use requestAnimationFrame or an efficient existing animation mechanism.
- Aggregate markers when required for performance.

Do not attempt to render hundreds of heavy React components every frame if a Canvas or SVG layer is more efficient.

==================================================
10. DIGITAL TWIN CONTROLS
==================================================

Reuse the same Retail Digital Twin control layout.

Add toggles for:

- Customer markers.
- Staff markers.
- Online-order pickers.
- Movement trails.
- Heatmap.
- Cameras.
- Sensors.
- Checkout queues.
- Shelf availability.
- Replenishment tasks.
- Promotion displays.
- Cold-chain status.
- Active alerts.
- Zone labels.

Add:

- Zoom in.
- Zoom out.
- Fit view.
- Reset view.
- Pause/resume.
- Simulation speed.
- Live/playback mode.
- Timeline slider.
- Store selector.
- Zone filter.
- Device filter.

==================================================
11. DIGITAL TWIN INTERACTIONS
==================================================

Selecting a customer marker should show only anonymous information:

- Anonymous tracking ID.
- Current zone.
- Visit duration.
- Zones visited.
- Queue status.
- Basket-size estimate only when generated by demo data.
- No face.
- No name.
- No personal identity.
- No demographic inference.

Selecting a camera should show:

- Camera name.
- Zone.
- Status.
- Health.
- Last heartbeat.
- Objects currently detected.
- Events today.
- Related alerts.

Selecting an aisle should show:

- Department.
- Customer count.
- Average dwell time.
- Shelf availability.
- Sales today.
- Gross margin.
- Out-of-stock products.
- Low-stock products.
- Active replenishment tasks.
- Promotion status.
- AI recommendation.

Selecting a shelf should show:

- Assigned products.
- Shelf capacity.
- Shelf stock.
- Backroom stock.
- Empty facings.
- Sales velocity.
- Days of supply.
- Replenishment urgency.
- Expiry risk.
- Recommended action.

Selecting a checkout should show:

- Terminal status.
- Checkout type.
- Cashier.
- Queue length.
- Current service duration.
- Average waiting time.
- Items scanned per minute.
- Transactions per hour.
- Last payment time.
- Active alerts.

==================================================
12. SUPERMARKET BUSINESS FEATURES
==================================================

Add Supermarket-specific functionality without changing generic Retail modules.

Product Catalog:

- Products.
- SKUs.
- GTIN and barcodes.
- Brands.
- Categories.
- Departments.
- Units of measure.
- Pack sizes.
- Cases and individual units.
- Weighted products.
- Variable-weight barcodes.
- Perishable products.
- Non-perishable products.
- Substitute products.
- Storage requirements.

Inventory:

- Shelf stock.
- Backroom stock.
- Warehouse stock.
- Reserved stock.
- Damaged stock.
- Quarantined stock.
- Expired stock.
- In-transit stock.
- Batch and lot tracking.
- Expiry dates.
- Stock movements.
- Cycle counts.
- Transfers.
- Adjustments.
- Replenishment.

Fresh Food:

- Produce.
- Bakery.
- Meat.
- Poultry.
- Seafood.
- Dairy.
- Deli.
- Prepared meals.
- Production batches.
- Yield.
- Shelf life.
- Freshness.
- Waste.

Expiry:

- Best-before.
- Use-by.
- Expiry.
- Near-expiry.
- FEFO.
- Markdown recommendations.
- Supplier returns.
- Donations.
- Waste.

Pricing and Promotions:

- Base price.
- Loyalty price.
- Store price.
- Promotions.
- Coupons.
- Multi-buy.
- Buy-one-get-one.
- Mix-and-match.
- Bundles.
- Near-expiry markdowns.

Suppliers and Purchasing:

- Suppliers.
- Purchase orders.
- Goods receipt.
- Delivery status.
- Fill rate.
- Lead time.
- Supplier returns.
- Quality issues.

Omnichannel:

- Online orders.
- Click and collect.
- Home delivery.
- Store picking.
- Product substitutions.
- Missing items.
- Order staging.
- Dispatch.

Cold Chain:

- Fridges.
- Freezers.
- Cold rooms.
- Temperature sensors.
- Temperature alerts.
- Door-open alerts.
- Device health.

==================================================
13. SUPERMARKET KPI FORMULAS
==================================================

Implement Supermarket KPI calculations inside Supermarket libraries only.

Do not change existing Retail KPI functions.

Conversion Rate:

Completed Transactions / Store Visitors × 100

Average Basket Value:

Net Sales / Completed Transactions

Units per Basket:

Units Sold / Completed Transactions

Revenue per Visitor:

Net Sales / Store Visitors

Gross Margin:

(Net Sales − Cost of Goods Sold) / Net Sales × 100

Available Stock:

On Hand − Reserved − Damaged − Quarantined − Expired

In-Stock Rate:

Available Active SKUs / Total Active SKUs × 100

Out-of-Stock Rate:

Out-of-Stock Active SKUs / Total Active SKUs × 100

On-Shelf Availability:

Available Shelf SKUs / Expected Shelf SKUs × 100

Days of Supply:

Available Stock / Average Daily Demand

Inventory Turnover:

Cost of Goods Sold / Average Inventory Value

Sell-Through Rate:

Units Sold / Units Received × 100

Waste Rate:

Waste Value / Net Sales × 100

Shrinkage Rate:

(Book Inventory Value − Physical Inventory Value)
/
Net Sales × 100

Supplier Fill Rate:

Received Quantity / Ordered Quantity × 100

Order Fill Rate:

Fully Fulfilled Orders / Total Orders × 100

Temperature Compliance:

Measurements Within Allowed Range / Total Measurements × 100

Average Queue Wait:

Total Waiting Time / Customers Served

Checkout Utilization:

Busy Checkout Time / Available Checkout Time × 100

Items Scanned per Minute:

Items Scanned / Active Scanning Minutes

Never divide by zero.

Display “—” when data is unavailable.

Identify forecasts and lost-sales calculations as estimates.

==================================================
14. REUSE THE EXISTING AI WORKFLOW FEATURE
==================================================

The Supermarket application must use the same existing Agent Workflow feature available in Retail.

Reuse:

- Workflow list.
- Workflow builder.
- Drag-and-drop canvas.
- Node components.
- Edges.
- Validation.
- Workflow versions.
- Workflow execution.
- Execution history.
- Human approval.
- Tool registry.
- MCP server support.
- MCP tools.
- Ollama provider.
- Current configured model.
- Execution logs.
- Retry behavior.
- Audit logs.
- Permissions.

Do not fork or duplicate the complete Agent Workflow engine.

Do not change Retail workflow behavior.

Extend the workflow engine only through its documented public extension points or registries.

Supermarket-specific nodes, templates, tools, and triggers must live under Supermarket scope.

If the current Ollama model is:

qwen3.5:4b

reuse the same configured provider.

Do not introduce another model provider unless the existing architecture requires an adapter.

==================================================
15. SUPERMARKET WORKFLOW NODES
==================================================

Add Supermarket-specific nodes:

Triggers:

- Shelf Gap Detected.
- Stockout Predicted.
- Low Stock Detected.
- Batch Near Expiry.
- Batch Expired.
- Queue Threshold Exceeded.
- Temperature Threshold Exceeded.
- Device Offline.
- Delivery Delayed.
- Promotion Performance Dropped.
- Online Order Item Unavailable.
- Waste Threshold Exceeded.

Inventory Nodes:

- Get Shelf Stock.
- Get Backroom Stock.
- Get Warehouse Stock.
- Calculate Days of Supply.
- Predict Stockout.
- Find Nearby Branch Stock.
- Create Replenishment Task.
- Suggest Purchase Order.
- Suggest Branch Transfer.

Expiry and Waste Nodes:

- Get Expiring Batches.
- Validate FEFO.
- Calculate At-Risk Value.
- Suggest Markdown.
- Suggest Supplier Return.
- Suggest Donation.
- Record Waste.
- Analyze Waste Root Cause.

Checkout Nodes:

- Get Queue Metrics.
- Get Available Checkout Counters.
- Recommend Opening Checkout.
- Recommend Staff Reassignment.
- Monitor Queue Recovery.

Cold-Chain Nodes:

- Get Temperature Status.
- Get Affected Products.
- Create Critical Alert.
- Request Human Inspection.
- Create Maintenance Task.
- Create Quarantine Recommendation.

Supplier Nodes:

- Get Supplier Scorecard.
- Check Delivery Delay.
- Calculate Fill Rate.
- Predict Delivery Impact.
- Create Supplier Follow-Up Task.

Omnichannel Nodes:

- Get Pending Orders.
- Find Product Substitute.
- Check Substitution Rules.
- Create Substitution Recommendation.
- Optimize Picking Route.
- Escalate Delayed Order.

==================================================
16. SUPERMARKET WORKFLOW TEMPLATES
==================================================

Create these templates:

1. Empty Shelf with Backroom Stock

SHELF_GAP_DETECTED
→ Get Shelf Stock
→ Get Backroom Stock
→ If Backroom Stock > 0
→ Create Priority Replenishment Task
→ Notify Storekeeper
→ Verify Shelf Refilled

2. Predicted Stockout

INVENTORY_CHANGED
→ Get Sales Velocity
→ Calculate Days of Supply
→ Predict Stockout
→ Check Backroom and Nearby Stores
→ Inventory Agent
→ Human Approval
→ Create Replenishment, Transfer, or Purchase Recommendation

3. Near-Expiry Recovery

BATCH_NEAR_EXPIRY
→ Get Batch Data
→ Calculate At-Risk Value
→ Check Demand
→ Expiry Agent
→ Suggest Markdown, Transfer, Return, or Donation
→ Human Approval
→ Create Action
→ Track Recovered Value

4. Queue Congestion

QUEUE_THRESHOLD_EXCEEDED
→ Get Queue Metrics
→ Get Available Checkout Counters
→ Queue Optimization Agent
→ Recommend Opening Checkout
→ Human Approval
→ Create Operations Task
→ Monitor Queue Recovery

5. Cold-Chain Excursion

TEMPERATURE_THRESHOLD_EXCEEDED
→ Validate Sensor Reading
→ Check Excursion Duration
→ Get Affected Products
→ Create Critical Alert
→ Request Human Inspection
→ Create Quarantine Recommendation
→ Create Maintenance Task
→ Record Corrective Action

Never allow AI to declare affected food safe automatically.

6. Supplier Delivery Risk

DELIVERY_DELAY_DETECTED
→ Get Supplier Scorecard
→ Get Affected Inventory
→ Predict Stockout Risk
→ Find Alternative Stock
→ Purchasing Agent
→ Human Approval
→ Create Follow-Up Task

7. Promotion Underperformance

PROMOTION_PERFORMANCE_DROPPED
→ Get Promotion Metrics
→ Check Stock Availability
→ Check Display Compliance
→ Promotion Agent
→ Recommend Replenishment or Promotion Review
→ Manager Approval
→ Create Task

8. High Fresh-Food Waste

STORE_CLOSING
→ Get Fresh Production
→ Get Fresh Sales
→ Get Waste
→ Compare Planned vs Actual
→ Fresh Food Agent
→ Recommend Tomorrow’s Production Plan
→ Department Manager Approval

9. Online Product Substitution

ORDER_ITEM_UNAVAILABLE
→ Find Equivalent Products
→ Validate Price and Allergen Rules
→ Rank Substitutes
→ Human or Customer Approval
→ Create Substitution Recommendation

10. Daily Supermarket Manager Brief

STORE_CLOSING
→ Get Sales
→ Get Footfall
→ Get Checkout Metrics
→ Get Shelf Availability
→ Get Inventory Alerts
→ Get Expiry Risk
→ Get Waste
→ Get Supplier Issues
→ Get Omnichannel SLA
→ Supermarket Analyst Agent
→ Generate Structured Brief
→ Dashboard Notification

==================================================
17. AI INSIGHTS
==================================================

Reuse the same AI Insight visual components and provider used by Retail.

Create Supermarket-specific insights:

- Empty shelf while stock exists in the backroom.
- Product predicted to run out before the next delivery.
- Near-expiry inventory requiring markdown.
- Excess bakery production.
- High produce waste.
- Checkout congestion.
- Self-checkout intervention increase.
- Promotion has high sales but low margin.
- Promotion display not compliant.
- Supplier fill rate declined.
- Online picking is behind SLA.
- Alternative stock exists in another branch.
- Fridge temperature is repeatedly close to the limit.
- Customer traffic is higher than available staffing.
- Aisle has high traffic but low sales.

Every insight must show:

- Title.
- Explanation.
- Supporting KPIs.
- Affected store.
- Department.
- Product or zone.
- Severity.
- Estimated impact.
- Recommended action.
- Data freshness.
- Related workflow.
- Human approval requirement.

Do not present model suggestions as guaranteed facts.

==================================================
18. SUPERMARKET MOCK DATA
==================================================

Create a separate deterministic Supermarket dataset.

Do not modify Retail mock data.

Requirements:

- 5 Supermarket or Hypermarket branches.
- At least 15 departments.
- At least 40 categories.
- At least 300 products for the MVP.
- Perishable and non-perishable products.
- Weighted products.
- Multiple pack sizes.
- At least 100 inventory batches.
- Multiple expiry dates.
- Shelf stock.
- Backroom stock.
- Warehouse stock.
- 30 days of sales.
- Hourly footfall.
- 80–200 live anonymous customers.
- Employees.
- Online-order pickers.
- 20–30 cameras per large store.
- Temperature sensors.
- Shelf sensors.
- POS terminals.
- Self-checkout terminals.
- Supplier deliveries.
- Purchase orders.
- Waste records.
- Promotions.
- Online orders.
- Alerts.
- AI insights.
- Workflow executions.

Use:

- Currency: EGP.
- Timezone: Africa/Cairo.
- Realistic Egyptian Supermarket data.
- Realistic departments.
- Realistic product names.
- Deterministic seeded values.

Do not use names such as Product 1 or Store 1.

Pages must consume services or hooks, not raw data files.

==================================================
19. DEMO SCENARIOS
==================================================

Add a Supermarket Demo Control Panel using the same Retail demo UI.

Scenarios:

- Morning customer rush.
- Weekend hypermarket rush.
- Empty shelf.
- Low stock.
- Predicted stockout.
- Near-expiry batch.
- High fresh-food waste.
- Checkout congestion.
- Self-checkout failure.
- Camera offline.
- Fridge temperature alert.
- Supplier delivery delay.
- Promotion underperformance.
- Online-order picking delay.
- Reset simulation.

When a scenario is triggered, update consistently:

- Digital Twin.
- Customer movement.
- KPIs.
- Charts.
- Alerts.
- AI Insights.
- Agent Workflow execution.
- Device state.
- Inventory state.

Example connected demo:

1. Milk shelf becomes empty.
2. Digital Twin highlights the shelf.
3. Shelf Gap Alert appears.
4. The Agent Workflow starts.
5. It checks shelf and backroom inventory.
6. It finds backroom stock.
7. It creates a replenishment recommendation.
8. The manager approves.
9. A storekeeper moves toward the aisle.
10. The shelf stock increases.
11. The alert is resolved.
12. On-Shelf Availability improves.

==================================================
20. PERFORMANCE REQUIREMENTS
==================================================

The large Digital Twin must remain smooth.

Requirements:

- Avoid unnecessary React re-renders.
- Separate simulation ticks from page rendering.
- Use selectors for state subscriptions.
- Batch state updates.
- Memoize stable data.
- Use Canvas, SVG, or WebGL efficiently.
- Do not render heavy DOM nodes for every object every frame.
- Aggregate customers at low zoom levels if necessary.
- Pause animation when the page is hidden.
- Dispose timers and subscriptions.
- Cancel animation frames on unmount.
- Avoid memory leaks.
- Keep chart updates controlled.
- Do not regenerate entire mock datasets on every tick.

Add basic performance verification for the live simulation.

==================================================
21. PRIVACY AND SAFETY
==================================================

Digital Twin people must remain anonymous.

Do not implement:

- Face recognition.
- Customer identity tracking.
- Gender inference.
- Age inference.
- Emotion inference.
- Ethnicity inference.
- Automated theft accusations.
- Automated employee disciplinary decisions.

Use anonymous temporary tracking IDs.

Require human approval for:

- Purchase requests.
- Price changes.
- Markdown application.
- Stock transfers.
- Stock adjustments.
- Product quarantine.
- Food disposal.
- Supplier communication.
- Staff assignment.
- Allergen-sensitive substitution.
- High-risk MCP actions.

==================================================
22. TESTING
==================================================

Preserve all existing tests.

Add tests for:

Architecture:

- Supermarket Nx registration.
- Allowed dependency direction.
- No Retail-to-Supermarket dependency.
- No circular dependencies.
- Retail non-regression.

Design:

- Retail theme remains unchanged.
- Supermarket uses the Retail white/orange/black theme.
- Shared AppShell renders correctly.
- Application navigation is isolated.

Digital Twin:

- Seeded simulation.
- Pause and resume.
- Reset.
- Speed control.
- Customer movement.
- Camera status.
- Zone selection.
- Shelf selection.
- Checkout selection.
- Cleanup on unmount.
- No duplicate timers.

Business:

- Available stock.
- On-shelf availability.
- Days of supply.
- Waste rate.
- Expiry state.
- FEFO selection.
- Supplier fill rate.
- Queue calculations.
- Temperature compliance.

AI Workflow:

- Supermarket nodes are registered.
- Retail nodes remain unchanged.
- Supermarket templates load.
- Human approval pauses execution.
- Approved workflow resumes.
- Failed node retry is idempotent.
- Ollama and MCP are mocked in automated tests.

Add at least one integration test for:

Shelf gap
→ Backroom stock check
→ Approval
→ Replenishment
→ Digital Twin update
→ Alert resolution

==================================================
23. DOCUMENTATION
==================================================

Update the workspace documentation with:

- Supermarket application overview.
- Application routes.
- Library structure.
- Dependency rules.
- How the Retail design is reused.
- How the Retail AppShell is reused.
- How Supermarket business remains isolated.
- How Digital Twin simulation works.
- How to add a Supermarket zone.
- How to add a camera.
- How to add a sensor.
- How to add a product.
- How to add a workflow node.
- How to add a workflow template.
- How Ollama and MCP are reused.
- How mock services can later be replaced by real APIs.
- How to run the application.
- How to build and test it.

==================================================
24. VERIFICATION
==================================================

After implementation:

1. Run Nx project discovery.
2. Run formatting.
3. Run affected lint.
4. Run affected tests.
5. Run affected builds.
6. Build retail-management.
7. Verify Retail behavior is unchanged.
8. Build fashion-retail-management if it exists.
9. Verify Fashion behavior is unchanged.
10. Build supermarket-retail-management.
11. Start supermarket-retail-management.
12. Verify every Supermarket route.
13. Verify white, orange, and black styling.
14. Verify the same Retail layout is used.
15. Verify the Supermarket Digital Twin.
16. Verify many moving customers.
17. Verify all cameras and sensors.
18. Verify pause, resume, reset, and speed.
19. Verify demo scenarios.
20. Verify Agent Workflow reuse.
21. Verify Ollama reuse.
22. Verify MCP reuse.
23. Verify human approval.
24. Verify responsive layouts.
25. Verify no new browser console errors.
26. Verify no memory leaks from simulation.
27. Verify Nx dependency constraints.
28. Verify no circular dependencies.
29. Fix all issues introduced by this task.

Do not claim success without running the available verification commands.

==================================================
25. DEFINITION OF DONE
==================================================

The task is complete only when:

- supermarket-retail-management exists as an Nx application.
- It runs independently.
- It builds independently.
- It uses the same Retail AppShell.
- It uses the same Retail white/orange/black design.
- It uses the same shared components where compatible.
- It has separate Supermarket routes.
- It has separate Supermarket mock data.
- It has a large Supermarket Digital Twin.
- It simulates many anonymous customers.
- It contains 20–30 mock cameras for large stores.
- It contains sensors and checkout devices.
- Moving data remains smooth.
- Demo scenarios update connected business data.
- The existing Agent Workflow engine is reused.
- Supermarket nodes and templates are added through extensions.
- Ollama and MCP integrations are reused.
- Retail workflows remain unchanged.
- Retail business remains unchanged.
- Fashion business remains unchanged if present.
- Supermarket business logic is isolated.
- Tests pass except documented pre-existing failures.
- Production builds pass.
- Documentation is complete.

==================================================
26. FINAL RESPONSE
==================================================

At the end, report:

1. Repository analysis.
2. Implementation plan completed.
3. Application created.
4. Libraries created.
5. Shared Retail components reused.
6. Supermarket routes.
7. Supermarket business features.
8. Digital Twin implementation.
9. Number of mock zones.
10. Number of mock cameras and sensors.
11. Simulation behavior.
12. Demo scenarios.
13. AI Workflow reuse.
14. Supermarket workflow extensions.
15. Ollama and MCP reuse.
16. Tests added.
17. Commands executed.
18. Lint results.
19. Test results.
20. Build results.
21. Retail non-regression result.
22. Fashion non-regression result if applicable.
23. Known limitations.
24. Recommended next production steps.

Do not stop after creating the application shell, empty routes, or static dashboard.

Deliver a functional, polished Supermarket/Hypermarket MVP that looks exactly like the existing Retail product family while using separate Supermarket business data and behavior.
