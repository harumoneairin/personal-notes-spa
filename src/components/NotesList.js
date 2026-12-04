import React from 'react';
import NoteItem from './NoteItem';
import { useLocale } from '../contexts/LocaleContext';

export default function NotesList({ notes, emptyMessage, onToggleArchive, onDelete }) {
  const { t } = useLocale();
  const effectiveEmptyMessage = emptyMessage || t('emptyActiveNotes');

  if (!notes || notes.length === 0) {
    return (
      <section className="notes-list-empty w-full py-16 px-4 flex flex-col items-center justify-center text-center rounded-2xl bg-surface-container-lowest/70 dark:bg-[#141126]/80 backdrop-blur-md border border-dashed border-outline-variant/60 dark:border-white/10 shadow-sm my-6">
        <div className="w-20 h-20 rounded-full bg-secondary-fixed/50 dark:bg-secondary/20 flex items-center justify-center text-secondary dark:text-secondary-fixed mb-4 shadow-inner">
          <span className="material-symbols-outlined text-[36px]">auto_stories</span>
        </div>
        <p className="notes-list__empty-message text-xl font-bold text-on-surface dark:text-[#f5f2fd] mb-2 tracking-tight">
          {effectiveEmptyMessage}
        </p>
        <p className="text-sm text-on-surface-variant dark:text-[#c0b8d4] max-w-md leading-relaxed">
          {t('emptyNotesSub')}
        </p>
      </section>
    );
  }

  return (
    <section className="notes-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onToggleArchive={onToggleArchive}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
