import React from 'react';
import { Link } from 'react-router-dom';
import { useLocale } from '../contexts/LocaleContext';

export default function NotFoundPage() {
  const { t } = useLocale();

  return (
    <div className="w-full max-w-xl mx-auto py-20 px-4 text-center animate-in fade-in duration-300">
      <div className="w-24 h-24 rounded-full bg-secondary-fixed/50 text-secondary flex items-center justify-center mx-auto mb-6 shadow-inner">
        <span className="material-symbols-outlined text-[48px]">explore_off</span>
      </div>

      <div className="inline-block px-4 py-1 rounded-full bg-error-container text-error text-xs font-bold uppercase tracking-wider mb-4">
        Error 404
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-on-surface mb-3 tracking-tight">
        {t('notFoundTitle')}
      </h1>

      <p className="text-base text-on-surface-variant max-w-md mx-auto mb-8 leading-relaxed">
        {t('notFoundDesc')}
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-secondary-container via-primary-container to-primary text-white font-semibold text-sm shadow-[0_8px_20px_-4px_rgba(132,85,239,0.35)] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all"
      >
        <span className="material-symbols-outlined text-[20px]">home</span>
        <span>{t('backToHomeButton')}</span>
      </Link>
    </div>
  );
}
