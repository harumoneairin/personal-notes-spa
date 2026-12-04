import React from 'react';
import { Link, NavLink, useNavigate, useSearchParams } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useLocale } from '../contexts/LocaleContext';

export default function Navbar({ authedUser = null, onLogout = () => {}, activeCount = 0, archivedCount = 0 }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { theme, toggleTheme, isDark } = useTheme();
  const { locale, toggleLocale, t } = useLocale();

  const titleQuery = searchParams.get('title') || '';

  const handleSearchChange = (e) => {
    const val = e.target.value;
    if (val) {
      setSearchParams({ title: val });
    } else {
      setSearchParams({});
    }
  };

  const handleClearSearch = () => {
    setSearchParams({});
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-surface-container-lowest/85 dark:bg-[#120f24]/90 backdrop-blur-xl shadow-[0_4px_24px_-2px_rgba(167,139,250,0.15)] dark:shadow-[0_4px_30px_rgba(0,0,0,0.7)] border-b border-outline-variant/30 dark:border-white/10 transition-colors">
      <div className="h-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-4">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group transition-transform active:scale-95 shrink-0">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary-container via-secondary-container to-primary-fixed flex items-center justify-center shadow-[0_4px_16px_-2px_rgba(132,85,239,0.35)] group-hover:rotate-6 transition-all">
            <span className="material-symbols-outlined text-white text-[24px]">auto_awesome</span>
          </div>
          <div className="hidden sm:flex flex-col justify-center">
            <span className="font-bold text-lg text-on-surface dark:text-[#f5f2fd] tracking-tight leading-none group-hover:text-primary transition-colors">
              {t('appTitle')}
            </span>
            <span className="text-[11px] text-on-surface-variant dark:text-[#8c82a5] font-medium tracking-wider uppercase mt-1">
              Personal Notes
            </span>
          </div>
        </Link>

        {/* Global Search (only when user is authenticated) */}
        {authedUser && (
          <div className="flex items-center flex-1 max-w-md mx-1 sm:mx-4">
            <div className="relative w-full flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-outline dark:text-[#8c82a5] text-[18px] sm:text-[20px] pointer-events-none">
                search
              </span>
              <input
                id="globalSearchInput"
                type="text"
                value={titleQuery}
                onChange={handleSearchChange}
                onFocus={() => {
                  if (window.location.pathname !== '/' && window.location.pathname !== '/archives') {
                    navigate(`/?title=${encodeURIComponent(titleQuery)}`);
                  }
                }}
                className="w-full h-10 pl-9 sm:pl-10 pr-8 sm:pr-9 bg-surface-container-low/70 dark:bg-[#18142e] rounded-full text-xs sm:text-sm text-on-surface dark:text-[#f5f2fd] placeholder:text-outline dark:placeholder:text-[#8c82a5] focus:outline-none focus:bg-surface-container-lowest dark:focus:bg-[#1f1a3a] focus:shadow-[0_0_0_3px_rgba(167,139,250,0.3)] border border-outline-variant/20 dark:border-white/10 transition-all"
                placeholder={t('searchPlaceholder')}
              />
              {titleQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  className="absolute right-2.5 sm:right-3 w-5 h-5 rounded-full bg-surface-container-high text-outline hover:text-on-surface flex items-center justify-center transition-all"
                  title={t('clearSearch')}
                >
                  <span className="material-symbols-outlined text-[13px]">close</span>
                </button>
              )}
            </div>
          </div>
        )}

        {/* Actions & Navigation */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Notes Tabs Navigation (for logged in users) */}
          {authedUser && (
            <nav className="hidden md:flex items-center p-1 bg-surface-container-low/80 dark:bg-[#18142e] rounded-full border border-outline-variant/30 dark:border-white/10 shadow-inner">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 sm:px-4 py-1.5 transition-all rounded-full text-xs sm:text-sm font-semibold ${
                    isActive
                      ? 'bg-primary-container text-white shadow-sm'
                      : 'text-on-surface-variant dark:text-[#c0b8d4] hover:text-on-surface dark:hover:text-white'
                  }`
                }
              >
                <span>{t('activeNotes')}</span>
                <span className="px-1.5 py-0.2 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-semibold">
                  {activeCount}
                </span>
              </NavLink>

              <NavLink
                to="/archives"
                className={({ isActive }) =>
                  `flex items-center gap-1.5 px-3 sm:px-4 py-1.5 transition-all rounded-full text-xs sm:text-sm font-semibold ${
                    isActive
                      ? 'bg-primary-container text-white shadow-sm'
                      : 'text-on-surface-variant dark:text-[#c0b8d4] hover:text-on-surface dark:hover:text-white'
                  }`
                }
              >
                <span>{t('archivedNotes')}</span>
                <span className="px-1.5 py-0.2 rounded-full bg-surface-container-high dark:bg-[#282247] text-on-surface-variant dark:text-[#c0b8d4] text-xs font-medium">
                  {archivedCount}
                </span>
              </NavLink>
            </nav>
          )}

          {/* Theme Toggle Button */}
          <button
            type="button"
            id="themeToggleBtn"
            onClick={toggleTheme}
            className="w-10 h-10 rounded-full bg-surface-container-low/80 dark:bg-[#18142e] hover:bg-surface-container dark:hover:bg-[#251f42] text-on-surface-variant dark:text-[#f5f2fd] hover:text-primary flex items-center justify-center border border-outline-variant/30 dark:border-white/10 shadow-sm transition-all active:scale-95 cursor-pointer"
            title={isDark ? t('toggleThemeLight') : t('toggleThemeDark')}
            aria-label={isDark ? t('toggleThemeLight') : t('toggleThemeDark')}
          >
            <span className="material-symbols-outlined text-[20px]">
              {isDark ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          {/* Locale Toggle Button */}
          <button
            type="button"
            id="localeToggleBtn"
            onClick={toggleLocale}
            className="h-10 px-3 rounded-full bg-surface-container-low/80 dark:bg-[#18142e] hover:bg-surface-container dark:hover:bg-[#251f42] text-on-surface-variant dark:text-[#f5f2fd] hover:text-primary flex items-center gap-1 border border-outline-variant/30 dark:border-white/10 shadow-sm transition-all active:scale-95 cursor-pointer text-xs font-bold"
            title={t('toggleLocale')}
            aria-label={t('toggleLocale')}
          >
            <span className="material-symbols-outlined text-[18px]">translate</span>
            <span className="uppercase">{locale}</span>
          </button>

          {/* Auth Section */}
          {authedUser ? (
            <div className="flex items-center gap-2 pl-1 border-l border-outline-variant/30">
              <div className="hidden sm:flex flex-col text-right">
                <span className="text-xs font-bold text-on-surface dark:text-[#f5f2fd] line-clamp-1 max-w-[120px]">
                  {authedUser.name}
                </span>
                <span className="text-[10px] text-outline dark:text-[#8c82a5] line-clamp-1 max-w-[120px]">
                  {authedUser.email}
                </span>
              </div>

              <div
                className="w-9 h-9 rounded-full bg-gradient-to-tr from-secondary-fixed via-primary-fixed to-secondary-fixed-dim text-on-secondary-fixed flex items-center justify-center font-bold text-sm shadow-xs"
                title={authedUser.name}
              >
                {authedUser.name ? authedUser.name.charAt(0).toUpperCase() : 'U'}
              </div>

              <button
                type="button"
                id="logoutBtn"
                onClick={onLogout}
                className="w-10 h-10 rounded-full bg-error-container/40 hover:bg-error-container text-error flex items-center justify-center transition-all cursor-pointer shadow-sm active:scale-95"
                title={t('logoutTooltip')}
                aria-label={t('logout')}
              >
                <span className="material-symbols-outlined text-[20px]">logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-primary-container text-white shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`
                }
              >
                {t('login')}
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-primary-container text-white shadow-sm'
                      : 'bg-primary-fixed text-on-primary-fixed-variant hover:bg-primary-fixed-dim shadow-xs'
                  }`
                }
              >
                {t('register')}
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
