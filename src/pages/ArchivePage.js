import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import NotesList from '../components/NotesList';
import DeleteModal from '../components/DeleteModal';
import LoadingIndicator from '../components/LoadingIndicator';
import { getArchivedNotes, unarchiveNote, deleteNote } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';

export default function ArchivePage({ onNoteCountChange, showToast }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const { t } = useLocale();
  const keyword = searchParams.get('title') || '';

  const loadArchivedNotes = async () => {
    setLoading(true);
    const { error, data } = await getArchivedNotes();
    if (!error && Array.isArray(data)) {
      setNotes(data);
      if (typeof onNoteCountChange === 'function') {
        onNoteCountChange({ archived: data.length });
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadArchivedNotes();
  }, []);

  const handleToggleArchive = async (id) => {
    const { error } = await unarchiveNote(id);
    if (!error) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (showToast) showToast(t('noteUnarchivedToast'), 'unarchive');
      if (typeof onNoteCountChange === 'function') {
        onNoteCountChange({ archivedDecrement: 1, activeIncrement: 1 });
      }
    }
  };

  const handleDeleteRequest = (id) => {
    const found = notes.find((n) => n.id === id);
    setDeleteTarget(found || { id, title: 'Catatan' });
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    const { id } = deleteTarget;
    const { error } = await deleteNote(id);
    if (!error) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (showToast) showToast(t('noteDeletedToast'), 'delete');
      if (typeof onNoteCountChange === 'function') {
        onNoteCountChange({ archivedDecrement: 1 });
      }
    }
    setDeleteTarget(null);
  };

  const filteredNotes = notes.filter((n) =>
    (n.title || '').toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div className="archives-page w-full animate-in fade-in duration-300">
      {/* Header Banner */}
      <section className="w-full pt-4 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-surface-container-lowest/90 dark:bg-[#141126]/95 backdrop-blur-xl shadow-[0_12px_40px_-8px_rgba(167,139,250,0.18)] dark:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.6)] p-6 sm:p-8 border border-outline-variant/30 dark:border-white/10">
          <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-primary-fixed/40 dark:bg-indigo-950/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high dark:bg-[#282247] text-on-surface-variant dark:text-[#c0b8d4] text-xs font-semibold shadow-xs">
                <span className="material-symbols-outlined text-[15px]">inventory_2</span>
                <span>{t('archiveBadge')}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-on-surface dark:text-[#f5f2fd] tracking-tight flex items-center gap-2">
                {t('archiveTitle')}
              </h1>
              <p className="text-sm sm:text-base text-on-surface-variant dark:text-[#c0b8d4] font-normal leading-relaxed">
                {t('archiveSubtitle')}
              </p>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container-low/80 dark:bg-[#1a1630] backdrop-blur-md self-start md:self-auto shadow-sm border border-outline-variant/20 dark:border-white/10">
              <div className="w-12 h-12 rounded-full bg-secondary-fixed dark:bg-secondary/20 flex items-center justify-center text-secondary dark:text-secondary-fixed shadow-inner">
                <span className="material-symbols-outlined text-[26px]">archive</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-secondary dark:text-secondary-fixed">{notes.length}</span>
                  <span className="text-xs text-outline dark:text-[#8c82a5] uppercase font-semibold tracking-wider">
                    {t('archivedNotes')}
                  </span>
                </div>
                <span className="text-xs text-outline dark:text-[#8c82a5] font-medium flex items-center gap-1 mt-0.5">
                  {t('archivedTag')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Archived Notes List Section */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-on-surface flex items-center gap-2">
            <span>{t('archivedNotesSection')}</span>
            <span className="text-sm font-medium text-outline">
              ({filteredNotes.length})
            </span>
          </h2>
          {keyword && (
            <span className="text-xs text-outline bg-surface-container-low px-3 py-1 rounded-full">
              Filter: "{keyword}"
            </span>
          )}
        </div>

        {loading ? (
          <LoadingIndicator text={t('loadingData')} />
        ) : (
          <NotesList
            notes={filteredNotes}
            emptyMessage={
              keyword
                ? `${t('emptySearchArchive')} "${keyword}"`
                : t('emptyArchive')
            }
            onToggleArchive={handleToggleArchive}
            onDelete={handleDeleteRequest}
          />
        )}
      </section>

      {/* Floating Add Note Action Button */}
      <div className="homepage__action">
        <Link
          to="/notes/new"
          className="action fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-gradient-to-r from-secondary-container via-primary-container to-primary text-white flex items-center justify-center shadow-[0_12px_28px_-4px_rgba(132,85,239,0.5)] hover:scale-105 active:scale-95 transition-all"
          title={t('addNoteAction')}
          aria-label={t('addNoteAction')}
        >
          <span className="material-symbols-outlined text-[28px]">add</span>
        </Link>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteModal
        isOpen={Boolean(deleteTarget)}
        noteTitle={deleteTarget?.title || ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
