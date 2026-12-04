import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { login } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';

export default function LoginPage({ loginSuccess }) {
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const { t } = useLocale();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !password) {
      setErrorMessage(t('passwordPlaceholder'));
      return;
    }

    setLoading(true);
    const { error, data, message } = await login({ email, password });
    setLoading(false);

    if (!error && data) {
      loginSuccess(data);
    } else if (message) {
      setErrorMessage(message);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto py-8 sm:py-12 animate-in fade-in duration-300">
      <div className="rounded-3xl bg-surface-container-lowest/90 dark:bg-[#141126]/95 backdrop-blur-xl p-8 sm:p-10 shadow-[0_20px_60px_-15px_rgba(167,139,250,0.22)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border border-outline-variant/30 dark:border-white/10 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-secondary-fixed/40 dark:bg-purple-950/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-primary-fixed/30 dark:bg-indigo-950/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary-container via-secondary-container to-primary-fixed flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(132,85,239,0.4)] mx-auto mb-4">
            <span className="material-symbols-outlined text-white text-[30px]">lock_open</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface dark:text-[#f5f2fd] tracking-tight mb-2">
            {t('loginTitle')} 🌸
          </h1>
          <p className="text-sm text-on-surface-variant dark:text-[#c0b8d4] leading-relaxed">
            {t('loginSubtitle')}
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-2xl bg-error-container/50 border border-error-container text-error text-xs sm:text-sm font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
          <div>
            <label
              htmlFor="loginEmail"
              className="block text-xs font-bold uppercase tracking-wider text-on-surface dark:text-[#f5f2fd] mb-2"
            >
              {t('emailLabel')}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-outline dark:text-[#8c82a5] text-[20px] pointer-events-none">
                mail
              </span>
              <input
                id="loginEmail"
                type="email"
                value={email}
                onChange={onEmailChange}
                placeholder={t('emailPlaceholder')}
                required
                className="w-full h-12 pl-11 pr-4 rounded-2xl bg-surface-container-low/70 dark:bg-[#18142e] text-on-surface dark:text-[#f5f2fd] text-sm placeholder:text-outline dark:placeholder:text-[#8c82a5] border border-outline-variant/30 dark:border-white/10 focus:outline-none focus:bg-surface-container-lowest dark:focus:bg-[#1f1a3a] focus:ring-2 focus:ring-primary shadow-xs transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="loginPassword"
              className="block text-xs font-bold uppercase tracking-wider text-on-surface dark:text-[#f5f2fd] mb-2"
            >
              {t('passwordLabel')}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-outline dark:text-[#8c82a5] text-[20px] pointer-events-none">
                key
              </span>
              <input
                id="loginPassword"
                type="password"
                value={password}
                onChange={onPasswordChange}
                placeholder={t('passwordPlaceholder')}
                required
                className="w-full h-12 pl-11 pr-4 rounded-2xl bg-surface-container-low/70 dark:bg-[#18142e] text-on-surface dark:text-[#f5f2fd] text-sm placeholder:text-outline dark:placeholder:text-[#8c82a5] border border-outline-variant/30 dark:border-white/10 focus:outline-none focus:bg-surface-container-lowest dark:focus:bg-[#1f1a3a] focus:ring-2 focus:ring-primary shadow-xs transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-12 mt-2 rounded-2xl bg-gradient-to-r from-secondary-container via-primary-container to-primary text-white font-bold text-sm shadow-[0_10px_24px_-4px_rgba(132,85,239,0.4)] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>{t('loggingIn')}</span>
              </>
            ) : (
              <>
                <span>{t('loginButton')}</span>
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-outline-variant/20 text-center relative z-10">
          <p className="text-sm text-on-surface-variant">
            {t('noAccountPrompt')}{' '}
            <Link
              to="/register"
              className="font-bold text-primary hover:text-primary-container underline underline-offset-4 transition-colors"
            >
              {t('registerHere')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
