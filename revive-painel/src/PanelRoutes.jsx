import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/layout/AppShell';
import DashboardPage from './pages/DashboardPage';
import AnalyticsPage from './pages/AnalyticsPage';
import DetalhesPage from './pages/DetalhesPage';
import MetasPage from './pages/MetasPage';
import CalendarPage from './pages/CalendarPage';
import AchievementsPage from './pages/AchievementsPage';
import ReportsPage from './pages/ReportsPage';
import ProfilePage from './pages/ProfilePage';
import SyncPage from './pages/SyncPage';
import TipsPage from './pages/TipsPage';

// Keep the authenticated screens in one module. Offline navigation must work
// even when the browser rejects dynamic imports before consulting its cache.
export default function PanelRoutes() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<DashboardPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="metas" element={<MetasPage />} />
        <Route path="vicios/:id" element={<DetalhesPage />} />
        <Route path="calendario" element={<CalendarPage />} />
        <Route path="conquistas" element={<AchievementsPage />} />
        <Route path="relatorios" element={<ReportsPage />} />
        <Route path="perfil" element={<ProfilePage />} />
        <Route path="sincronizacao" element={<SyncPage />} />
        <Route path="dicas" element={<TipsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
