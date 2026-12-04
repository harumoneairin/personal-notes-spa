import React from 'react';
import { useLocale } from '../contexts/LocaleContext';

export default function LoadingIndicator({ text, fullScreen = false }) {
  const { t } = useLocale();
  const message = text || t('loadingData');

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background/80 backdrop-blur-xl">
        <div className="relative flex items-center justify-center">
          <div className="w-16 h-16 rounded-full border-4 border-primary-fixed border-t-primary animate-spin shadow-lg" />
          <div className="absolute w-8 h-8 rounded-full bg-secondary-fixed/50 animate-pulse" />
        </div>
        <p className="mt-5 text-sm sm:text-base font-semibold text-on-surface animate-pulse tracking-wide">
          {message}
        </p>
      </div>
    );
  }

  return (
    <div className="w-full py-16 px-4 flex flex-col items-center justify-center text-center">
      <div className="relative flex items-center justify-center mb-4">
        <div className="w-12 h-12 rounded-full border-3 border-primary-fixed border-t-primary animate-spin shadow-sm" />
        <div className="absolute w-6 h-6 rounded-full bg-secondary-fixed/60 animate-pulse" />
      </div>
      <p className="text-sm font-semibold text-on-surface-variant animate-pulse">
        {message}
      </p>
    </div>
  );
}
