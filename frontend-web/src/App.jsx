import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';

// Components & Shell
import { AppLayout } from './components/AppLayout';
import { ProtectedRoute } from './components/ProtectedRoute';
import { LoadingFallback } from './components/LoadingFallback';
import Colors from './constants/colors';

// Lazy Loaded Pages
const AuthPage = lazy(() => import('./pages/AuthPage'));
const Dashboard = lazy(() => import('./pages/Dashboard'));
const PersonsList = lazy(() => import('./pages/PersonsList'));
const PersonDetails = lazy(() => import('./pages/PersonDetails'));
const Transactions = lazy(() => import('./pages/Transactions'));
const SettledTransactions = lazy(() => import('./pages/SettledTransactions'));
const Settings = lazy(() => import('./pages/Settings'));

// Themed Toaster Component matching Colors constants
const ThemedToaster = () => {
  const { isDark } = useTheme();
  const themeColors = isDark ? Colors.dark : Colors.light;

  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3500,
        style: {
          background: themeColors.surface,
          color: themeColors.textPrimary,
          border: `1px solid ${themeColors.border}`,
          borderRadius: '0.75rem',
          padding: '0.75rem 1rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.05)',
          maxWidth: '400px',
          fontSize: '0.875rem',
          lineHeight: '1.4',
        },
        success: {
          iconTheme: {
            primary: themeColors.amountGet,
            secondary: themeColors.surface,
          },
        },
        error: {
          iconTheme: {
            primary: themeColors.amountGive,
            secondary: themeColors.surface,
          },
        },
      }}
    />
  );
};

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <ThemedToaster />
          <Router>
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                {/* Default redirect to Login (no landing page) */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<AuthPage initialMode="login" />} />
                <Route path="/register" element={<AuthPage initialMode="register" />} />
                <Route path="/forgot-password" element={<Navigate to="/login" replace />} />

                {/* Protected Authenticated Routes */}
                <Route element={<ProtectedRoute />}>
                  <Route path="/app" element={<AppLayout />}>
                    <Route index element={<Navigate to="/app/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="persons" element={<PersonsList />} />
                    <Route path="persons/:personId" element={<PersonDetails />} />
                    <Route path="entries" element={<Transactions />} />
                    <Route path="settled-entries" element={<SettledTransactions />} />
                    <Route path="settled" element={<Navigate to="/app/settled-transactions" replace />} />
                    <Route path="settings" element={<Settings />} />
                  </Route>
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/login" replace />} />
              </Routes>
            </Suspense>
          </Router>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
