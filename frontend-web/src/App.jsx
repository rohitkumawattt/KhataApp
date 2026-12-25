import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Context Providers
import { ThemeProvider, useTheme } from './context/ThemeContext';

// Components & Shell
import { LoadingFallback } from './components/LoadingFallback';
import Colors from './constants/colors';
import { ScrollToTop } from './components/ScrollToTop';

// Lazy Loaded Public Pages
const LandingPage = lazy(() => import('./pages/LandingPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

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
          borderRadius: '8px',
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
      <ThemedToaster />
      <Router>
        <Suspense fallback={<LoadingFallback />}>
          <ScrollToTop />
          <Routes>
            {/* Public Website Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
            <Route path="/terms" element={<LegalPage type="terms" />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Router>
    </ThemeProvider>
  );
}

export default App;