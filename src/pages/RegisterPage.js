import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useInput from '../hooks/useInput';
import { register } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';

export default function RegisterPage() {
  const [name, onNameChange] = useInput('');
  const [email, onEmailChange] = useInput('');
  const [password, onPasswordChange] = useInput('');
  const [confirmPassword, onConfirmPasswordChange] = useInput('');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const navigate = useNavigate();
  const { t } = useLocale();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (password !== confirmPassword) {
      setErrorMessage(t('passwordMismatch'));
      return;
    }

    if (password.length < 6) {
      setErrorMessage(t('passwordPlaceholder'));
      return;
    }

    setLoading(true);
    const { error, message } = await register({ name, email, password });
    setLoading(false);

    if (!error) {
      setSuccessMessage(t('registerSuccess'));
      setTimeout(() => {
        navigate('/');
      }, 1500);
    } else if (message) {
      setErrorMessage(message);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto py-8 sm:py-12 animate-in fade-in duration-300">
      <div className="rounded-3xl bg-surface-container-lowest/90 dark:bg-[#141126]/95 backdrop-blur-xl p-8 sm:p-10 shadow-[0_20px_60px_-15px_rgba(167,139,250,0.22)] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] border border-outline-variant/30 dark:border-white/10 relative overflow-hidden">
        <div className="absolute -top-12 -right-12 w-36 h-36 bg-primary-fixed/40 dark:bg-indigo-950/20 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-secondary-fixed/30 dark:bg-purple-950/20 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-secondary-container via-primary-container to-secondary-fixed flex items-center justify-center shadow-[0_8px_20px_-4px_rgba(132,85,239,0.4)] mx-auto mb-4">
            <span className="material-symbols-outlined text-white text-[30px]">person_add</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-on-surface dark:text-[#f5f2fd] tracking-tight mb-2">
            {t('registerTitle')} ✨
          </h1>
          <p className="text-sm text-on-surface-variant dark:text-[#c0b8d4] leading-relaxed">
            {t('registerSubtitle')}
          </p>
        </div>

        {errorMessage && (
          <div className="mb-6 p-3.5 rounded-2xl bg-error-container/50 border border-error-container text-error text-xs sm:text-sm font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">error</span>
            <span>{errorMessage}</span>
          </div>
        )}

        {successMessage && (
          <div className="mb-6 p-3.5 rounded-2xl bg-emerald-100/70 border border-emerald-300 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
          <div>
            <label
              htmlFor="registerName"
              className="block text-xs font-bold uppercase tracking-wider text-on-surface dark:text-[#f5f2fd] mb-2"
            >
              {t('nameLabel')}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-outline dark:text-[#8c82a5] text-[20px] pointer-events-none">
                person
              </span>
              <input
                id="registerName"
                type="text"
                value={name}
                onChange={onNameChange}
                placeholder={t('namePlaceholder')}
                required
                className="w-full h-12 pl-11 pr-4 rounded-2xl bg-surface-container-low/70 dark:bg-[#18142e] text-on-surface dark:text-[#f5f2fd] text-sm placeholder:text-outline dark:placeholder:text-[#8c82a5] border border-outline-variant/30 dark:border-white/10 focus:outline-none focus:bg-surface-container-lowest dark:focus:bg-[#1f1a3a] focus:ring-2 focus:ring-primary shadow-xs transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="registerEmail"
              className="block text-xs font-bold uppercase tracking-wider text-on-surface dark:text-[#f5f2fd] mb-2"
            >
              {t('emailLabel')}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-outline dark:text-[#8c82a5] text-[20px] pointer-events-none">
                mail
              </span>
              <input
                id="registerEmail"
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
              htmlFor="registerPassword"
              className="block text-xs font-bold uppercase tracking-wider text-on-surface dark:text-[#f5f2fd] mb-2"
            >
              {t('passwordLabel')}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-outline dark:text-[#8c82a5] text-[20px] pointer-events-none">
                key
              </span>
              <input
                id="registerPassword"
                type="password"
                value={password}
                onChange={onPasswordChange}
                placeholder={t('passwordPlaceholder')}
                required
                className="w-full h-12 pl-11 pr-4 rounded-2xl bg-surface-container-low/70 dark:bg-[#18142e] text-on-surface dark:text-[#f5f2fd] text-sm placeholder:text-outline dark:placeholder:text-[#8c82a5] border border-outline-variant/30 dark:border-white/10 focus:outline-none focus:bg-surface-container-lowest dark:focus:bg-[#1f1a3a] focus:ring-2 focus:ring-primary shadow-xs transition-all"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="registerConfirmPassword"
              className="block text-xs font-bold uppercase tracking-wider text-on-surface dark:text-[#f5f2fd] mb-2"
            >
              {t('confirmPasswordLabel')}
            </label>
            <div className="relative flex items-center">
              <span className="material-symbols-outlined absolute left-3.5 text-outline dark:text-[#8c82a5] text-[20px] pointer-events-none">
                verified_user
              </span>
              <input
                id="registerConfirmPassword"
                type="password"
                value={confirmPassword}
                onChange={onConfirmPasswordChange}
                placeholder={t('confirmPasswordPlaceholder')}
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
                <span>{t('registering')}</span>
              </>
            ) : (
              <>
                <span>{t('registerButton')}</span>
                <span className="material-symbols-outlined text-[18px]">how_to_reg</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-outline-variant/20 text-center relative z-10">
          <p className="text-sm text-on-surface-variant">
            {t('hasAccountPrompt')}{' '}
            <Link
              to="/"
              className="font-bold text-primary hover:text-primary-container underline underline-offset-4 transition-colors"
            >
              {t('loginHere')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
