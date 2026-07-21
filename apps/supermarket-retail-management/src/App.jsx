import { BrowserRouter, Route, Routes } from "react-router-dom";
import Shell from "./components/Shell.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import DigitalTwinPage from "./pages/DigitalTwinPage.jsx";
import BusinessPage from "./pages/BusinessPage.jsx";
import AIInsights from "./pages/AIInsights.jsx";
import Workflows from "./pages/Workflows.jsx";
import WorkflowEditor from "@retail/features/agent-workflows/pages/WorkflowEditor.jsx";
import ExecutionsPage from "@retail/features/agent-workflows/pages/ExecutionsPage.jsx";
import WorkflowSettings from "@retail/features/agent-workflows/pages/WorkflowSettings.jsx";
import ToolsPage from "@retail/features/agent-workflows/pages/ToolsPage.jsx";
import ConnectionsPage from "@retail/features/agent-workflows/pages/ConnectionsPage.jsx";
import { SUPERMARKET_ROUTES } from "@supermarket/configuration";
export { SUPERMARKET_ROUTES };
const business = [
  "footfall",
  "checkout",
  "sales",
  "catalog",
  "inventory",
  "shelf-availability",
  "replenishment",
  "fresh-food",
  "expiry",
  "waste",
  "promotions",
  "purchasing",
  "suppliers",
  "omnichannel",
  "cold-chain",
  "stores",
  "alerts",
  "settings",
];
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/digital-twin" element={<DigitalTwinPage />} />
          {business.map((type) => (
            <Route
              key={type}
              path={`/${type}`}
              element={<BusinessPage type={type} />}
            />
          ))}
          <Route path="/ai-insights" element={<AIInsights />} />
          <Route path="/agent-workflows" element={<Workflows />} />
          <Route path="/agent-workflows/new" element={<WorkflowEditor />} />
          <Route
            path="/agent-workflows/:workflowId"
            element={<WorkflowEditor />}
          />
          <Route
            path="/agent-workflows/:workflowId/executions"
            element={<ExecutionsPage />}
          />
          <Route
            path="/agent-workflows/:workflowId/settings"
            element={<WorkflowSettings />}
          />
          <Route path="/agent-tools" element={<ToolsPage />} />
          <Route path="/agent-connections" element={<ConnectionsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
