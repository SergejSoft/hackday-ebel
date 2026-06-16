import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Home } from './pages/Home';
import { Arrival } from './pages/Arrival';
import { Orientation } from './pages/Orientation';
import { DailyLife } from './pages/DailyLife';
import { Survey } from './pages/Survey';
import { Admin } from './pages/Admin';
import { AppFirstLanding } from './pages/AppFirstLanding';
import { DemoSwitcher } from './components/DemoSwitcher';
import { ResponsiveChrome } from './components/v2/ResponsiveChrome';
import { AppPromptModal } from './components/v2/AppPromptModal';
import { useSession } from './state/SessionContext';

export default function App() {
  const { scenario, uiVersion } = useSession();
  const location = useLocation();
  const isAdmin = location.pathname === '/admin';
  const isV2 = uiVersion === 'v2';

  const routes = (
    <Routes>
      <Route
        path="/"
        element={scenario === 'app' ? <AppFirstLanding /> : <Home />}
      />
      <Route path="/anreise" element={<Arrival />} />
      <Route path="/wegweiser" element={<Orientation />} />
      <Route path="/alltag" element={<DailyLife />} />
      <Route path="/fragebogen" element={<Survey />} />
      <Route path="/admin" element={<Admin />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );

  return (
    <div className={`ui-${uiVersion}`}>
      {isV2 && !isAdmin ? <ResponsiveChrome>{routes}</ResponsiveChrome> : routes}
      {isV2 && !isAdmin && <AppPromptModal />}
      {!isAdmin && <DemoSwitcher />}
    </div>
  );
}
