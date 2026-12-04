import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { addNote } from '../utils/network-data.js';
import { getThemeConfig, getThemeByCategory } from '../utils/theme.js';
import { useLocale } from '../contexts/LocaleContext.js';

export default function NewNotePage({ showToast }) {
  const navigate = useNavigate();
  const { t } = useLocale();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [category, setCategory] = useState('Pribadi');
  const [isCustomCategory, setIsCustomCategory] = useState(false);
  const [customCategory, setCustomCategory] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const existingCategories = [
    'Pribadi',
    'Tugas Kuliah',
    'Ide Kreatif',
    'Pekerjaan',
    'Wishlist',
    'Jurnal Pribadi',
  ];

  const TITLE_CHAR_LIMIT = 50;
  const remainingChars = TITLE_CHAR_LIMIT - title.length;

  const handleTitleChange = (e) => {
    const value = e.target.value;
    if (value.length <= TITLE_CHAR_LIMIT) {
      setTitle(value);
    }
  };

  const handleBodyChange = (e) => {
    setBody(e.target.value);
  };

  const handleSubmit = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (submitting) return;

    const effectiveTitle = title.trim() || '(untitled)';
    const effectiveBody = body || '';

    setSubmitting(true);
    const { error } = await addNote({
      title: effectiveTitle,
      body: effectiveBody,
    });
    setSubmitting(false);

    if (!error) {
      if (showToast) showToast(t('noteAddedToast'), 'add_task');
      navigate('/');
    }
  };

  const activeCategory = (isCustomCategory ? customCategory.trim() : category.trim()) || 'Pribadi';
  const activeTheme = getThemeByCategory(activeCategory);
  const themeConfig = getThemeConfig(activeTheme);

  const themeOptions = [
    { id: 'lavender', label: 'Lavender', bg: 'bg-[#E9DDFF]' },
    { id: 'blush', label: 'Blush Pink', bg: 'bg-[#FFD8E7]' },
    { id: 'mint', label: 'Soft Mint', bg: 'bg-[#D4F4E2]' },
    { id: 'peach', label: 'Peach Cream', bg: 'bg-[#FFE4D6]' },
    { id: 'sky', label: 'Sky Blue', bg: 'bg-[#DCEBFE]' },
    { id: 'rose', label: 'Rose Petal', bg: 'bg-[#FFDAD6]' },
  ];

  return (
    <div className="add-new-page w-full max-w-3xl mx-auto py-4 animate-in fade-in duration-300">
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-surface-container-low dark:bg-[#18142e] hover:bg-surface-container dark:hover:bg-[#251f42] text-on-surface dark:text-[#f5f2fd] text-sm font-semibold border border-outline-variant/30 dark:border-white/10 transition-all shadow-xs"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          <span>{t('cancelAndBack')}</span>
        </Link>

        <span className="text-xs font-medium text-outline dark:text-[#8c82a5]">
          Controlled Component Form
        </span>
      </div>

      <div
        className={`rounded-3xl ${themeConfig.themeClass} p-6 sm:p-10 shadow-[0_16px_40px_-10px_rgba(167,139,250,0.18)] border border-outline-variant/40 dark:border-white/10 backdrop-blur-xl`}
      >
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-outline-variant/20 dark:border-white/10">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[24px]">edit_note</span>
            <h1 className="text-2xl font-bold text-on-surface dark:text-[#f5f2fd] tracking-tight">
              {t('writeNewTitle')}
            </h1>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-surface-container-lowest dark:bg-[#18142e] text-primary dark:text-primary-fixed shadow-xs">
            {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        </div>

        <form onSubmit={handleSubmit} className="add-new-page__input space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="noteTitle" className="block text-sm font-bold text-on-surface">
                {t('noteTitleLabel')}
              </label>
              <span
                className={`text-xs font-medium ${
                  remainingChars <= 10 ? 'text-error font-bold' : 'text-outline'
                }`}
              >
                {t('remainingChars')}: {remainingChars}
              </span>
            </div>
            <input
              id="noteTitle"
              type="text"
              value={title}
              onChange={handleTitleChange}
              placeholder={t('noteTitlePlaceholder')}
              required
              className="add-new-page__input__title note-input__title w-full px-5 py-3.5 rounded-2xl bg-surface-container-lowest dark:bg-[#141126] text-on-surface dark:text-[#f5f2fd] placeholder:text-outline dark:placeholder:text-[#8c82a5] text-base font-semibold focus:outline-none focus:ring-2 focus:ring-primary shadow-xs border border-outline-variant/30 dark:border-white/10 transition-all"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="noteCategory" className="block text-sm font-bold text-on-surface dark:text-[#f5f2fd]">
                  {t('noteCategoryLabel')}
                </label>
                <button
                  type="button"
                  onClick={() => {
                    const nextMode = !isCustomCategory;
                    setIsCustomCategory(nextMode);
                    if (nextMode) {
                      setCustomCategory('');
                    }
                  }}
                  className="text-xs text-primary hover:text-primary-container font-semibold transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[15px]">
                    {isCustomCategory ? 'list' : 'add_circle'}
                  </span>
                  <span>{isCustomCategory ? t('chooseExistingCategory') : t('customCategoryPrompt')}</span>
                </button>
              </div>

              {!isCustomCategory ? (
                <div className="relative">
                  <select
                    id="noteCategory"
                    value={category}
                    onChange={(e) => {
                      if (e.target.value === '__NEW_CUSTOM__') {
                        setIsCustomCategory(true);
                        setCustomCategory('');
                      } else {
                        setCategory(e.target.value);
                      }
                    }}
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-lowest dark:bg-[#141126] text-on-surface dark:text-[#f5f2fd] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary shadow-xs border border-outline-variant/30 dark:border-white/10 transition-all appearance-none cursor-pointer pr-10"
                  >
                    {existingCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                    <option value="__NEW_CUSTOM__">{t('customCategoryPrompt')}...</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline dark:text-[#8c82a5] text-[20px]">
                    expand_more
                  </span>
                </div>
              ) : (
                <div className="relative">
                  <input
                    id="noteCategoryCustom"
                    type="text"
                    value={customCategory}
                    onChange={(e) => setCustomCategory(e.target.value)}
                    placeholder={t('customCategoryPlaceholder')}
                    autoFocus
                    className="w-full px-4 py-3 rounded-2xl bg-surface-container-lowest dark:bg-[#141126] text-on-surface dark:text-[#f5f2fd] placeholder:text-outline dark:placeholder:text-[#8c82a5] text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary shadow-xs border border-outline-variant/30 dark:border-white/10 transition-all pr-20"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] text-primary font-semibold bg-primary-fixed/60 px-2 py-0.5 rounded-full pointer-events-none">
                    Kustom
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-bold text-on-surface dark:text-[#f5f2fd] mb-2">
                {t('pastelColorLabel')}
              </label>
              <div className="flex items-center gap-2 pt-1">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-surface-container-lowest dark:bg-[#141126] border border-outline-variant/30 dark:border-white/10 text-xs font-semibold text-on-surface dark:text-[#f5f2fd] shadow-xs">
                  <span className={`w-4 h-4 rounded-full ${themeConfig.previewBg} border border-outline-variant/40 shadow-xs inline-block`} />
                  <span>{themeOptions.find((opt) => opt.id === activeTheme)?.label || 'Pastel'}</span>
                  <span className="text-[11px] text-outline dark:text-[#8c82a5] font-normal">• {t('autoColorHint')}</span>
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="noteBody" className="block text-sm font-bold text-on-surface dark:text-[#f5f2fd]">
                {t('noteBodyLabel')}
              </label>
              <span className="text-xs text-outline dark:text-[#8c82a5] font-medium">
                Controlled Textarea
              </span>
            </div>

            <textarea
              id="noteBody"
              value={body}
              onChange={handleBodyChange}
              placeholder={t('noteBodyPlaceholder')}
              rows={8}
              className="add-new-page__input__body note-input__body w-full px-5 py-4 rounded-2xl bg-surface-container-lowest dark:bg-[#141126] text-on-surface dark:text-[#f5f2fd] placeholder:text-outline dark:placeholder:text-[#8c82a5] text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-primary shadow-xs border border-outline-variant/30 dark:border-white/10 transition-all resize-y"
            />
          </div>

          <div className="add-new-page__action flex items-center justify-end gap-3 pt-4 border-t border-outline-variant/20 dark:border-white/10">
            <Link
              to="/"
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-on-surface dark:text-[#f5f2fd] hover:bg-surface-container-low dark:hover:bg-[#18142e] transition-colors"
            >
              {t('cancel')}
            </Link>
            <button
              type="button"
              title={t('saveNoteButton')}
              onClick={handleSubmit}
              disabled={submitting}
              className="action inline-flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-secondary-container via-primary-container to-primary text-white font-semibold text-sm shadow-[0_8px_20px_-4px_rgba(132,85,239,0.35)] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>{t('savingNote')}</span>
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-[18px]">check</span>
                  <span>{t('saveNoteButton')}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
