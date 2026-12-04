const CATEGORY_THEME_MAP = {
  'javascript': 'sky',
  'react': 'blush',
  'konsep web': 'lavender',
  'tools': 'peach',
  'tugas kuliah': 'mint',
  'pekerjaan': 'sky',
  'ide kreatif': 'rose',
  'wishlist': 'peach',
  'pribadi': 'mint',
  'jurnal pribadi': 'rose',
};

const THEME_PALETTE = ['sky', 'blush', 'lavender', 'peach', 'mint', 'rose'];

function getThemeByCategory(category) {
  if (!category) return 'lavender';
  const normalized = category.trim().toLowerCase();
  if (CATEGORY_THEME_MAP[normalized]) {
    return CATEGORY_THEME_MAP[normalized];
  }
  let hash = 0;
  for (let i = 0; i < normalized.length; i++) {
    hash = (hash << 5) - hash + normalized.charCodeAt(i);
    hash |= 0;
  }
  return THEME_PALETTE[Math.abs(hash) % THEME_PALETTE.length];
}

function getThemeConfig(categoryOrTheme) {
  const activeTheme = ['lavender', 'blush', 'mint', 'peach', 'sky', 'rose'].includes(categoryOrTheme)
    ? categoryOrTheme
    : getThemeByCategory(categoryOrTheme);
  switch (activeTheme) {
    case 'blush':
      return {
        themeClass: 'theme-blush',
        badgeClass: 'bg-secondary-fixed text-on-secondary-fixed',
        accentIconColor: 'text-secondary',
        borderAccent: 'rgba(252, 121, 189, 0.45)',
        previewBg: 'bg-[#FFD8E7]',
        editorBg: 'bg-[#FFF2F7]/90'
      };
    case 'mint':
      return {
        themeClass: 'theme-mint',
        badgeClass: 'bg-[#D4F4E2] text-[#0d5930]',
        accentIconColor: 'text-[#16a34a]',
        borderAccent: 'rgba(74, 222, 128, 0.45)',
        previewBg: 'bg-[#D4F4E2]',
        editorBg: 'bg-[#F2FAF5]/90'
      };
    case 'peach':
      return {
        themeClass: 'theme-peach',
        badgeClass: 'bg-[#FFE4D6] text-[#9a3412]',
        accentIconColor: 'text-[#ea580c]',
        borderAccent: 'rgba(251, 146, 60, 0.45)',
        previewBg: 'bg-[#FFE4D6]',
        editorBg: 'bg-[#FFF7F2]/90'
      };
    case 'sky':
      return {
        themeClass: 'theme-sky',
        badgeClass: 'bg-surface-container-high text-on-surface-variant',
        accentIconColor: 'text-primary',
        borderAccent: 'rgba(211, 228, 254, 0.65)',
        previewBg: 'bg-[#DCEBFE]',
        editorBg: 'bg-[#F2F7FF]/90'
      };
    case 'rose':
      return {
        themeClass: 'theme-rose',
        badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed-variant',
        accentIconColor: 'text-tertiary',
        borderAccent: 'rgba(255, 218, 220, 0.6)',
        previewBg: 'bg-[#FFDAD6]',
        editorBg: 'bg-[#FFF1F2]/90'
      };
    case 'lavender':
    default:
      return {
        themeClass: 'theme-lavender',
        badgeClass: 'bg-primary-fixed text-on-primary-fixed-variant',
        accentIconColor: 'text-primary-container',
        borderAccent: 'rgba(208, 188, 255, 0.5)',
        previewBg: 'bg-[#E9DDFF]',
        editorBg: 'bg-surface-container-lowest/85'
      };
  }
}

export {
  CATEGORY_THEME_MAP,
  THEME_PALETTE,
  getThemeByCategory,
  getThemeConfig,
};
