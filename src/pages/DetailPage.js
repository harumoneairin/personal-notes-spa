import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils/local-data.js';
import { getThemeConfig } from '../utils/theme.js';
import { getNote, archiveNote, unarchiveNote, deleteNote } from '../utils/network-data.js';
import LoadingIndicator from '../components/LoadingIndicator.js';
import DeleteModal from '../components/DeleteModal.js';
import { useLocale } from '../contexts/LocaleContext.js';

export default function DetailPage({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { locale, t } = useLocale();

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isProcessingAction, setIsProcessingAction] = useState(false);

  useEffect(() => {
    async function fetchDetail() {
      setLoading(true);
      const { error, data } = await getNote(id);
      if (!error && data) {
        setNote(data);
      } else {
        setNote(null);
      }
      setLoading(false);
    }

    fetchDetail();
  }, [id]);

  if (loading) {
    return <LoadingIndicator text={t('loadingData')} />;
  }

  if (!note) {
    return (
      <div className="w-full max-w-2xl mx-auto py-16 px-4 text-center animate-in fade-in duration-300">
        <div className="w-20 h-20 rounded-full bg-error-container/60 text-error flex items-center justify-center mx-auto mb-5 shadow-inner">
          <span className="material-symbols-outlined text-[40px]">search_off</span>
        </div>
        <h1 className="text-3xl font-bold text-on-surface mb-3 tracking-tight">
          {t('notFoundTitle')}
        </h1>
        <p className="text-base text-on-surface-variant max-w-md mx-auto mb-8 leading-relaxed">
          Catatan dengan ID <span className="font-mono bg-surface-container-high px-2 py-0.5 rounded text-sm text-primary font-semibold">{id}</span> {t('notFoundDesc')}
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-container text-white font-semibold text-sm shadow-[0_8px_20px_-4px_rgba(132,85,239,0.35)] hover:shadow-lg hover:-translate-y-0.5 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{t('backToHomeButton')}</span>
        </Link>
      </div>
    );
  }

  const themeConfig = getThemeConfig(note.category || note.title);
  const formattedDate = showFormattedDate(note.createdAt, locale);

  const handleToggleArchive = async () => {
    setIsProcessingAction(true);
    if (note.archived) {
      const { error } = await unarchiveNote(note.id);
      if (!error) {
        setNote((prev) => ({ ...prev, archived: false }));
        if (showToast) showToast(t('noteUnarchivedToast'), 'unarchive');
      }
    } else {
      const { error } = await archiveNote(note.id);
      if (!error) {
        setNote((prev) => ({ ...prev, archived: true }));
        if (showToast) showToast(t('noteArchivedToast'), 'archive');
      }
    }
    setIsProcessingAction(false);
  };

  const handleConfirmDelete = async () => {
    const { error } = await deleteNote(note.id);
    if (!error) {
      if (showToast) showToast(t('noteDeletedToast'), 'delete');
      navigate(note.archived ? '/archives' : '/');
    }
    setIsDeleting(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-4 animate-in fade-in duration-300">
      <div className="mb-6 flex items-center justify-between">
        <Link
          to={note.archived ? '/archives' : '/'}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low dark:bg-[#18142e] hover:bg-surface-container dark:hover:bg-[#251f42] text-on-surface dark:text-[#f5f2fd] text-sm font-semibold border border-outline-variant/30 dark:border-white/10 transition-all shadow-xs"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{note.archived ? t('backToArchive') : t('backToHome')}</span>
        </Link>

        <div className="detail-page__action flex items-center gap-2">
          <button
            type="button"
            disabled={isProcessingAction}
            onClick={handleToggleArchive}
            className={`action inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-all border cursor-pointer ${
              note.archived
                ? 'bg-secondary-fixed text-on-secondary-fixed border-secondary-container hover:bg-secondary-fixed-dim'
                : 'bg-surface-container-low dark:bg-[#18142e] text-on-surface dark:text-[#f5f2fd] border-outline-variant/40 dark:border-white/10 hover:bg-surface-container dark:hover:bg-[#251f42]'
            }`}
            title={note.archived ? t('unarchiveAction') : t('archiveAction')}
          >
            <span className="material-symbols-outlined text-[18px]">
              {note.archived ? 'unarchive' : 'archive'}
            </span>
            <span>{note.archived ? t('unarchiveAction') : t('archiveAction')}</span>
          </button>

          <button
            type="button"
            onClick={() => setIsDeleting(true)}
            className="action inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-low dark:bg-[#18142e] text-error border border-error-container/40 dark:border-error/20 hover:bg-error-container/40 dark:hover:bg-error/10 text-sm font-semibold transition-all cursor-pointer"
            title={t('deleteAction')}
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
            <span>{t('deleteAction')}</span>
          </button>
        </div>
      </div>

      <article
        className={`detail-page rounded-3xl ${themeConfig.themeClass} p-6 sm:p-12 shadow-[0_20px_50px_-12px_rgba(167,139,250,0.18)] border border-outline-variant/40 backdrop-blur-xl relative overflow-hidden`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-6 mb-6 border-b border-outline-variant/20">
          <div className="flex items-center gap-2.5">
            <span
              className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${themeConfig.badgeClass}`}
            >
              {note.category || 'Catatan'}
            </span>

            {note.archived && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-secondary-fixed text-on-secondary-fixed flex items-center gap-1">
                <span className="material-symbols-outlined text-[14px]">archive</span>
                <span>{t('archivedStatus')}</span>
              </span>
            )}
          </div>

          <div className="detail-page__createdAt flex items-center gap-1 text-xs sm:text-sm text-outline font-medium">
            <span className="material-symbols-outlined text-[16px]">calendar_today</span>
            <span>{formattedDate}</span>
          </div>
        </div>

        <h1 className="detail-page__title text-2xl sm:text-4xl font-extrabold text-on-surface tracking-tight leading-tight mb-6">
          {note.title}
        </h1>

        <div className="detail-page__body note-body text-base sm:text-lg text-on-surface leading-relaxed font-normal space-y-4">
          {typeof note.body === 'string' ? parser(note.body) : note.body}
        </div>
      </article>

      <DeleteModal
        isOpen={isDeleting}
        noteTitle={note.title}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleting(false)}
      />
    </div>
  );
}
