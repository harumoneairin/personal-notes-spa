import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import NotesList from '../components/NotesList';
import DeleteModal from '../components/DeleteModal';
import LoadingIndicator from '../components/LoadingIndicator';
import { getActiveNotes, archiveNote, deleteNote } from '../utils/network-data';
import { useLocale } from '../contexts/LocaleContext';

export default function HomePage({ onNoteCountChange, showToast }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const { t } = useLocale();
  const keyword = searchParams.get('title') || '';

  const loadActiveNotes = async () => {
    setLoading(true);
    const { error, data } = await getActiveNotes();
    if (!error && Array.isArray(data)) {
      setNotes(data);
      if (typeof onNoteCountChange === 'function') {
        onNoteCountChange({ active: data.length });
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    loadActiveNotes();
  }, []);

  const handleToggleArchive = async (id) => {
    const { error } = await archiveNote(id);
    if (!error) {
      setNotes((prev) => prev.filter((n) => n.id !== id));
      if (showToast) showToast(t('noteArchivedToast'), 'archive');
      if (typeof onNoteCountChange === 'function') {
        onNoteCountChange({ activeDecrement: 1, archivedIncrement: 1 });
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
        onNoteCountChange({ activeDecrement: 1 });
      }
    }
    setDeleteTarget(null);
  };

  const availableCategories = useMemo(() => {
    const set = new Set();
    notes.forEach((n) => {
      const cat = (n.category && n.category.trim()) || 'Catatan';
      set.add(cat);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [notes]);

  useEffect(() => {
    if (selectedCategory !== 'all' && !availableCategories.includes(selectedCategory)) {
      setSelectedCategory('all');
    }
  }, [availableCategories, selectedCategory]);

  let filteredNotes = notes.filter((n) =>
    (n.title || '').toLowerCase().includes(keyword.toLowerCase())
  );

  if (selectedCategory !== 'all') {
    filteredNotes = filteredNotes.filter(
      (n) => ((n.category && n.category.trim()) || 'Catatan') === selectedCategory
    );
  }

  const categories = [
    { id: 'all', label: t('allNotesTab') },
    ...availableCategories.map((cat) => ({ id: cat, label: cat }))
  ];

  return (
    <div className="homepage w-full animate-in fade-in duration-300">
      {/* Hero Welcome Card */}
      <section className="w-full pt-4 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-surface-container-lowest/90 dark:bg-[#141126]/95 backdrop-blur-xl shadow-[0_12px_40px_-8px_rgba(167,139,250,0.18)] dark:shadow-[0_12px_40px_-8px_rgba(0,0,0,0.6)] p-6 sm:p-8 border border-outline-variant/30 dark:border-white/10">
          <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-secondary-fixed/40 dark:bg-purple-950/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container-high dark:bg-[#282247] text-on-surface-variant dark:text-[#c0b8d4] text-xs font-semibold shadow-xs">
                <span className="material-symbols-outlined text-[15px]">sticky_note_2</span>
                <span>{t('dailyNotesBadge')}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-on-surface dark:text-[#f5f2fd] tracking-tight flex items-center gap-2">
                <span>{t('activeNotes')}</span>
                <span className="inline-block text-2xl">📝</span>
              </h1>
              <p className="text-sm sm:text-base text-on-surface-variant dark:text-[#c0b8d4] font-normal leading-relaxed">
                {t('homeSubtitle')}
              </p>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-surface-container-low/80 dark:bg-[#1a1630] backdrop-blur-md self-start md:self-auto shadow-sm border border-outline-variant/20 dark:border-white/10">
              <div className="w-12 h-12 rounded-full bg-primary-fixed dark:bg-primary/20 flex items-center justify-center text-primary dark:text-primary-fixed shadow-inner">
                <span className="material-symbols-outlined text-[26px]">draw</span>
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-bold text-primary dark:text-primary-fixed">{notes.length}</span>
                  <span className="text-xs text-outline dark:text-[#8c82a5] uppercase font-semibold tracking-wider">
                    {t('activeNotes')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {availableCategories.length > 1 && (
            <div className="mt-6 pt-5 border-t border-outline-variant/20 dark:border-white/10">
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {categories.map((cat) => {
                  const count = cat.id === 'all'
                    ? notes.length
                    : notes.filter((n) => ((n.category && n.category.trim()) || 'Catatan') === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-primary-container text-white shadow-sm scale-105'
                          : 'bg-surface-container-low dark:bg-[#1a1630] text-on-surface-variant dark:text-[#c0b8d4] hover:bg-surface-container dark:hover:bg-[#251f42] hover:text-on-surface dark:hover:text-white'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                          selectedCategory === cat.id
                            ? 'bg-white/20 text-white'
                            : 'bg-outline-variant/30 text-outline'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>


      {/* Notes List Section */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-bold text-on-surface dark:text-[#f5f2fd] flex items-center gap-2">
            <span>{t('activeNotesSection')}</span>
            <span className="text-sm font-medium text-outline dark:text-[#8c82a5]">
              ({filteredNotes.length})
            </span>
          </h2>
          {keyword && (
            <span className="text-xs text-outline dark:text-[#8c82a5] bg-surface-container-low dark:bg-[#1a1630] px-3 py-1 rounded-full">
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
                ? `${t('emptySearchNotes')} "${keyword}"`
                : t('emptyActiveNotes')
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
