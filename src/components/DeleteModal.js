import React from 'react';
import { useLocale } from '../contexts/LocaleContext';

export default function DeleteModal({ isOpen, noteTitle, onConfirm, onCancel }) {
  const { t } = useLocale();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-on-background/40 backdrop-blur-sm transition-opacity"
        onClick={onCancel}
      />

      <div className="relative w-full max-w-md bg-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-outline-variant/30 text-center z-10 animate-in fade-in zoom-in-95 duration-200">
        <div className="w-16 h-16 rounded-full bg-error-container/70 text-error flex items-center justify-center mx-auto mb-4">
          <span className="material-symbols-outlined text-[32px]">delete_forever</span>
        </div>

        <h3 className="text-xl font-bold text-on-surface mb-2">
          {t('deleteModalTitle')}
        </h3>

        <p className="text-sm text-on-surface-variant mb-6 leading-relaxed">
          {t('deleteModalDesc')} <span className="font-semibold text-on-surface">"{noteTitle}"</span>? {t('deleteModalWarning')}
        </p>

        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 px-4 rounded-full border border-outline-variant text-sm font-semibold text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
          >
            {t('cancelModal')}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 py-2.5 px-4 rounded-full bg-error text-white text-sm font-semibold hover:bg-error/90 shadow-[0_4px_14px_rgba(186,26,26,0.3)] transition-colors cursor-pointer"
          >
            {t('confirmDelete')}
          </button>
        </div>
      </div>
    </div>
  );
}
