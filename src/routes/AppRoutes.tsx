import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../components/auth/Login';
import DashboardPage from '../components/dashboard/DashboardPage';
import AdminLayout from '../components/layouts/AdminLayout';
import LogHarvest from '../components/log/LogHarvest';
import LogExpenses from '../components/log/LogExpenses';
import LogSales from '../components/log/LogSales';
import LogEggLoss from '../components/log/LogEggLoss';
import LogHomePage from '../components/log/LogHomePage';
import LogHistoryHomePage from '../components/log/LogHistoryHomePage';
import LogHistoryHarvest from '../components/log/LogHistoryHarvest';
import LogHistorySales from '../components/log/LogHistorySales';
import LogHistoryEggLoss from '../components/log/LogHistoryEggLoss';
import LogHistoryExpenses from '../components/log/LogHistoryExpenses';
import AnalyticsHomePage from '../components/analytics/AnalyticsHomePage';
import ProfitComparisonPage from '../components/analytics/ProfitComparisonPage';
import EggProductionComparisonPage from '../components/analytics/EggProductionComparisonPage';
import EggProductionTrendPage from '../components/analytics/EggProductionTrendPage';
import EggInventoryLeftPage from '../components/analytics/EggInventoryLeftPage';
import EggPriceProfitabilityPage from '../components/analytics/EggPriceProfitabilityPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="log-history" element={<LogHistoryHomePage />} />
        <Route path="log-history/harvest" element={<LogHistoryHarvest />} />
        <Route path="log-history/sales" element={<LogHistorySales />} />
        <Route path="log-history/expenses" element={<LogHistoryExpenses />} />
        <Route path="log-history/egg-loss" element={<LogHistoryEggLoss />} />
        <Route path="analytics" element={<AnalyticsHomePage />} />
        <Route path="analytics/egg-inventory-left" element={<EggInventoryLeftPage />} />
        <Route path="analytics/egg-price-profitability" element={<EggPriceProfitabilityPage />} />
        <Route path="analytics/profit" element={<ProfitComparisonPage />} />
        <Route path="analytics/egg-production-trend" element={<EggProductionTrendPage />} />
        <Route path="analytics/egg-production" element={<EggProductionComparisonPage />} />
      </Route>
      <Route path="/log-harvest" element={<LogHarvest />} />
      <Route path="/log-expenses" element={<LogExpenses />} />
      <Route path="/log-sales" element={<LogSales />} />
      <Route path="/log-egg-loss" element={<LogEggLoss />} />
      <Route path="/log-homepage" element={<LogHomePage />} />
    </Routes>
  );
};

export default AppRoutes;
