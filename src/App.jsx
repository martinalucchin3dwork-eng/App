import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import { Layout } from './components/layout/Layout';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { GoalsPage } from './features/goals/GoalsPage';
import { SettingsPage } from './features/settings/SettingsPage';
import { WorkLayout } from './features/work/WorkLayout';
import { LavoroPage } from './features/work/LavoroPage';
import { ClientDetailPage } from './features/work/ClientDetailPage';
import { ClientiFeliciPage } from './features/work/ClientiFeliciPage';
import { WorkDashboardPage } from './features/work/WorkDashboardPage';
import { PersonaleLayout } from './features/personal/PersonaleLayout';
import { PersonaleOverviewPage } from './features/personal/PersonaleOverviewPage';
import { CorpoPage } from './features/personal/CorpoPage';
import { MenteAnimaPage } from './features/personal/MenteAnimaPage';
import { useReminderScheduler } from './features/notifications/useReminderScheduler';
import { useMonthlyChecklistGeneration } from './features/work/useMonthlyChecklistGeneration';

function BackgroundTasks() {
  useReminderScheduler();
  useMonthlyChecklistGeneration();
  return null;
}

function App() {
  return (
    <SettingsProvider>
      <BackgroundTasks />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/goals" element={<GoalsPage />} />
            <Route path="/lavoro" element={<WorkLayout />}>
              <Route index element={<LavoroPage />} />
              <Route path="clienti/:clientId" element={<ClientDetailPage />} />
              <Route path="clienti-felici" element={<ClientiFeliciPage />} />
              <Route path="liberta" element={<WorkDashboardPage />} />
            </Route>
            <Route path="/personale" element={<PersonaleLayout />}>
              <Route index element={<PersonaleOverviewPage />} />
              <Route path="corpo" element={<CorpoPage />} />
              <Route path="mente-anima" element={<MenteAnimaPage />} />
            </Route>
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SettingsProvider>
  );
}

export default App;
