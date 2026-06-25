import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SchedulerProvider } from './context/SchedulerContext.jsx';
import Layout from './components/layout/Layout.jsx';
import SimulatorPage from './pages/SimulatorPage.jsx';
import ComparisonPage from './pages/ComparisonPage.jsx';

export default function App() {
  return (
    <BrowserRouter>
      <SchedulerProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<SimulatorPage />} />
            <Route path="compare" element={<ComparisonPage />} />
          </Route>
        </Routes>
      </SchedulerProvider>
    </BrowserRouter>
  );
}
