import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppShell from './components/layout/AppShell.jsx';
import CommandCenter from './features/dashboard/CommandCenter.jsx';
import DigitalTwin from './features/digital-twin/DigitalTwin.jsx';
import FootfallAnalytics from './features/footfall/FootfallAnalytics.jsx';
import QueueAnalytics from './features/queues/QueueAnalytics.jsx';
import SalesIntelligence from './features/sales/SalesIntelligence.jsx';
import InventoryPage from './features/inventory/InventoryPage.jsx';
import ProductPerformance from './features/products/ProductPerformance.jsx';
import StoresPage from './features/stores/StoresPage.jsx';
import AlertsPage from './features/alerts/AlertsPage.jsx';
import SettingsPage from './features/settings/SettingsPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<CommandCenter />} />
          <Route path="/digital-twin" element={<DigitalTwin />} />
          <Route path="/footfall" element={<FootfallAnalytics />} />
          <Route path="/queues" element={<QueueAnalytics />} />
          <Route path="/sales" element={<SalesIntelligence />} />
          <Route path="/inventory" element={<InventoryPage />} />
          <Route path="/products" element={<ProductPerformance />} />
          <Route path="/stores" element={<StoresPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
