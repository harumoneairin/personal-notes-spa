import React from 'react';
import { Link } from 'react-router-dom';
import parser from 'html-react-parser';
import { showFormattedDate } from '../utils/local-data';
import { getThemeConfig } from '../utils/theme';
import { useLocale } from '../contexts/LocaleContext';

export default function NoteItem({ note, onToggleArchive, onDelete }) {
  const { locale, t } = useLocale();
  const theme = getThemeConfig(note.category || note.title);
  const formattedDate = showFormattedDate(note.createdAt, locale);
  const isPinned = !!note.pinned;
  const isFav = !!note.favorite;

  return (
    <article
      data-id={note.id}
      className={`note-item note-card group relative flex flex-col justify-between p-6 rounded-2xl ${theme.themeClass} backdrop-blur-md shadow-[0_8px_24px_-4px_rgba(167,139,250,0.12)] border transition-all duration-300 hover:-translate-y-1 overflow-hidden`}
    >
      <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-surface-container-low/70 flex items-center justify-center opacity-70 group-hover:scale-110 transition-transform">
        <span
          className={`material-symbols-outlined text-[18px] ${
            isPinned ? 'text-primary' : isFav ? 'text-secondary' : theme.accentIconColor
          }`}
        >
          {isPinned ? 'push_pin' : isFav ? 'favorite' : 'bookmark_heart'}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-semibold ${theme.badgeClass}`}>
            {note.category || 'Catatan'}
          </span>
          {isPinned && (
            <span className="px-2 py-0.5 rounded-full bg-primary-fixed text-primary text-xs font-semibold flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[12px]">push_pin</span>
              Pin
            </span>
          )}
        </div>
        <p className="note-item__createdAt text-xs text-outline font-medium tracking-wide">
          {formattedDate}
        </p>
      </div>

      <div className="flex-1 py-1">
        <Link
          to={`/notes/${note.id}`}
          className="block group-hover:text-primary transition-colors focus:outline-none"
        >
          <h3 className="note-item__title text-lg font-bold text-on-surface line-clamp-1 mb-2 group-hover:text-primary transition-colors">
            {note.title}
          </h3>
          <div className="note-item__body text-sm text-on-surface-variant line-clamp-3 leading-relaxed">
            {typeof note.body === 'string' ? parser(note.body || '') : note.body}
          </div>
        </Link>
      </div>

      <div className="note-item__action mt-5 pt-3 flex items-center justify-between border-t border-outline-variant/20 -mx-6 -mb-6 px-6 py-3 bg-surface-container-low/50 rounded-b-2xl">
        <Link
          to={`/notes/${note.id}`}
          className="text-xs text-primary hover:text-primary-container font-semibold inline-flex items-center gap-1 transition-colors"
        >
          <span>{t('openDetail')}</span>
          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
        </Link>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleArchive(note.id);
            }}
            className="note-item__archive-button action p-1.5 rounded-full hover:bg-surface-container-high/80 text-outline hover:text-primary transition-colors cursor-pointer"
            title={note.archived ? t('unarchiveTooltip') : t('archiveTooltip')}
            aria-label={note.archived ? t('unarchiveTooltip') : t('archiveTooltip')}
          >
            <span className="material-symbols-outlined text-[18px]">
              {note.archived ? 'unarchive' : 'archive'}
            </span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onDelete(note.id);
            }}
            className="note-item__delete-button action p-1.5 rounded-full hover:bg-error-container/60 text-outline hover:text-error transition-colors cursor-pointer"
            title={t('deleteTooltip')}
            aria-label={t('deleteTooltip')}
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </div>
    </article>
  );
}
