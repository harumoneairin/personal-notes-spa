import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useInRouterContext } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ArchivePage from './pages/ArchivePage';
import DetailPage from './pages/DetailPage';
import NewNotePage from './pages/NewNotePage';
import NotFoundPage from './pages/NotFoundPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import LoadingIndicator from './components/LoadingIndicator';
import { ThemeProvider } from './contexts/ThemeContext';
import { LocaleProvider, useLocale } from './contexts/LocaleContext';
import {
  getAccessToken,
  putAccessToken,
  getUserLogged,
  getActiveNotes,
  getArchivedNotes,
} from './utils/network-data';

function AppContent() {
  const [authedUser, setAuthedUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [activeNotesCount, setActiveNotesCount] = useState(0);
  const [archivedNotesCount, setArchivedNotesCount] = useState(0);
  const [toast, setToast] = useState({ show: false, message: '', icon: 'auto_awesome' });

  const { t } = useLocale();

  const showToastNotification = (message, icon = 'auto_awesome') => {
    setToast({ show: true, message, icon });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, 3000);
  };

  const refreshCounts = async () => {
    try {
      const [activeRes, archivedRes] = await Promise.all([
        getActiveNotes(),
        getArchivedNotes(),
      ]);
      if (!activeRes.error && Array.isArray(activeRes.data)) {
        setActiveNotesCount(activeRes.data.length);
      }
      if (!archivedRes.error && Array.isArray(archivedRes.data)) {
        setArchivedNotesCount(archivedRes.data.length);
      }
    } catch {
      // Ignored
    }
  };

  useEffect(() => {
    async function initUser() {
      const token = getAccessToken();
      if (token) {
        const { error, data } = await getUserLogged();
        if (!error && data) {
          setAuthedUser(data);
          await refreshCounts();
        } else {
          putAccessToken('');
          setAuthedUser(null);
        }
      }
      setInitializing(false);
    }

    initUser();
  }, []);

  const handleLoginSuccess = async (loginData) => {
    putAccessToken(loginData.accessToken);
    const { error, data } = await getUserLogged();
    if (!error && data) {
      setAuthedUser(data);
      await refreshCounts();
      showToastNotification(t('loginSuccessToast'), 'verified_user');
    }
  };

  const handleLogout = () => {
    putAccessToken('');
    setAuthedUser(null);
    showToastNotification(t('logoutSuccessToast'), 'logout');
  };

  const handleNoteCountChange = (changes = {}) => {
    if (changes.active !== undefined) {
      setActiveNotesCount(changes.active);
    }
    if (changes.archived !== undefined) {
      setArchivedNotesCount(changes.archived);
    }
    if (changes.activeIncrement) {
      setActiveNotesCount((prev) => prev + changes.activeIncrement);
    }
    if (changes.activeDecrement) {
      setActiveNotesCount((prev) => Math.max(0, prev - changes.activeDecrement));
    }
    if (changes.archivedIncrement) {
      setArchivedNotesCount((prev) => prev + changes.archivedIncrement);
    }
    if (changes.archivedDecrement) {
      setArchivedNotesCount((prev) => Math.max(0, prev - changes.archivedDecrement));
    }
  };

  if (initializing) {
    return <LoadingIndicator text={t('loadingApp')} fullScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-hidden bg-background dark:bg-[#0b0914] text-on-surface dark:text-[#f5f2fd] font-sans antialiased selection:bg-secondary-fixed selection:text-on-secondary-fixed transition-colors duration-200">
      {/* Ambient background bloom highlights */}
      <div className="fixed -top-24 -left-24 w-[32rem] h-[32rem] rounded-full bg-gradient-to-br from-secondary-fixed/40 via-primary-fixed/25 to-transparent dark:from-purple-900/15 dark:via-indigo-950/10 dark:to-transparent blur-3xl pointer-events-none -z-10 ambient-bloom-1 dark:opacity-30" />
      <div className="fixed top-80 -right-24 w-[30rem] h-[30rem] rounded-full bg-gradient-to-bl from-primary-fixed-dim/30 via-secondary-container/15 to-transparent dark:from-indigo-900/15 dark:via-purple-950/10 dark:to-transparent blur-3xl pointer-events-none -z-10 ambient-bloom-2 dark:opacity-30" />
      <div className="fixed -bottom-32 left-1/3 w-[26rem] h-[26rem] rounded-full bg-surface-container-high/40 dark:bg-purple-950/10 blur-3xl pointer-events-none -z-10 dark:opacity-20" />

      {/* Global Navbar */}
      <Navbar
        authedUser={authedUser}
        onLogout={handleLogout}
        activeCount={activeNotesCount}
        archivedCount={archivedNotesCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {authedUser === null ? (
          <Routes>
            <Route path="/register" element={<RegisterPage />} />
            <Route
              path="*"
              element={<LoginPage loginSuccess={handleLoginSuccess} />}
            />
          </Routes>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  onNoteCountChange={handleNoteCountChange}
                  showToast={showToastNotification}
                />
              }
            />
            <Route
              path="/archives"
              element={
                <ArchivePage
                  onNoteCountChange={handleNoteCountChange}
                  showToast={showToastNotification}
                />
              }
            />
            <Route path="/archive" element={<Navigate to="/archives" replace />} />
            <Route
              path="/notes/new"
              element={<NewNotePage showToast={showToastNotification} />}
            />
            <Route
              path="/notes/:id"
              element={<DetailPage showToast={showToastNotification} />}
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        )}
      </main>

      {/* Floating Toast Notification */}
      <div
        id="toastNotification"
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 pointer-events-none ${
          toast.show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-center gap-2.5 px-5 py-3 rounded-full bg-inverse-surface text-inverse-on-surface shadow-2xl text-sm font-semibold border border-outline-variant/30">
          <span className="material-symbols-outlined text-[20px] text-primary-fixed">
            {toast.icon}
          </span>
          <span>{toast.message}</span>
        </div>
      </div>

      {/* App Footer */}
      <footer className="w-full border-t border-outline-variant/20 dark:border-white/10 bg-surface-container-lowest/60 dark:bg-[#120f24]/80 backdrop-blur-md py-6 text-center text-xs text-outline dark:text-[#8c82a5] font-medium transition-colors">
        <p>{t('madeBy')}</p>
      </footer>
    </div>
  );
}

export default function App() {
  const inRouter = useInRouterContext();

  const content = (
    <ThemeProvider>
      <LocaleProvider>
        <AppContent />
      </LocaleProvider>
    </ThemeProvider>
  );

  if (inRouter) {
    return content;
  }

  return <BrowserRouter>{content}</BrowserRouter>;
}
