import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserProvider, useUser } from './context/UserContext';

// Screen components
import LanguageSelector from './components/LanguageSelector';
import ValueProp from './components/ValueProp';
import UpiEntry from './components/UpiEntry';
import ConsentScreen from './components/ConsentScreen';
import ScanningScreen from './components/ScanningScreen';
import ScoreReveal from './components/ScoreReveal';
import CreditOfferPage from './components/CreditOffer';
import Dashboard from './components/Dashboard';

// Infrastructure
import Toast from './components/Toast';
import DemoSwitcher from './components/DemoSwitcher';

/* ── Protected Route ──────────────────────── */
function ProtectedRoute({ children }) {
  const { incomeScore } = useUser();
  if (!incomeScore) return <Navigate to="/" replace />;
  return children;
}

/* ── App Routes ───────────────────────────── */
function AppRoutes() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LanguageSelector />} />
        <Route path="/value" element={<ValueProp />} />
        <Route path="/upi" element={<UpiEntry />} />
        <Route path="/consent" element={<ConsentScreen />} />
        <Route path="/scanning" element={<ScanningScreen />} />
        <Route
          path="/score"
          element={
            <ProtectedRoute>
              <ScoreReveal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/offer"
          element={
            <ProtectedRoute>
              <CreditOfferPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <DemoSwitcher />
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </UserProvider>
  );
}
