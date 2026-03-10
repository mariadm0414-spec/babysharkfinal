import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './store';
import LandingBabyShark from './pages/LandingBabyShark';
import OnboardingShark from './pages/OnboardingShark';
import DashboardShark from './pages/DashboardShark';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import LandingEmotional from './pages/LandingEmotional';
import TimeCapsule from './pages/TimeCapsule';

function AppRoutes() {
  const { state } = useApp();
  const { baby } = state;

  // For simplicity in this demo, "user" is the baby profile existing
  const isAuthenticated = true; // For now let's allow access to show the UI

  if (!baby.onboardingComplete) {
    return (
      <Routes>
        <Route path="/" element={<LandingBabyShark />} />
        <Route path="/1" element={<LandingEmotional />} />
        <Route path="/onboarding" element={<OnboardingShark />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/time-capsule" element={<TimeCapsule />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<DashboardShark />} />
      <Route path="/dashboard" element={<DashboardShark />} />
      <Route path="/onboarding" element={<OnboardingShark />} />
      <Route path="/time-capsule" element={<TimeCapsule />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
