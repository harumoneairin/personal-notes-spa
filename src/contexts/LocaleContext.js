import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const DICTIONARY = {
  id: {
    appTitle: 'Catatan Pastel',
    appTagline: 'Ruang Tenang Catatan Pribadi',
    madeBy: 'Made by Farida Nur Aini',
    // Navbar
    activeNotes: 'Catatan Aktif',
    archivedNotes: 'Arsip',
    searchPlaceholder: 'Cari catatan berdasarkan judul...',
    clearSearch: 'Hapus pencarian',
    logout: 'Keluar',
    logoutTooltip: 'Keluar dari sesi akun',
    login: 'Masuk',
    register: 'Daftar',
    toggleThemeDark: 'Ganti ke Mode Gelap',
    toggleThemeLight: 'Ganti ke Mode Terang',
    toggleLocale: 'Ganti Bahasa (ID/EN)',
    // Auth
    loginTitle: 'Selamat Datang Kembali',
    loginSubtitle: 'Masuk untuk mengakses dan mengelola catatan pribadimu dengan aman.',
    registerTitle: 'Buat Akun Baru',
    registerSubtitle: 'Daftar sekarang dan nikmati pengalaman mencatat yang tenang dan indah.',
    nameLabel: 'Nama Lengkap',
    namePlaceholder: 'Masukkan nama lengkap kamu...',
    emailLabel: 'Email',
    emailPlaceholder: 'nama@contoh.com',
    passwordLabel: 'Kata Sandi',
    passwordPlaceholder: 'Minimal 6 karakter...',
    confirmPasswordLabel: 'Konfirmasi Kata Sandi',
    confirmPasswordPlaceholder: 'Ketik ulang kata sandi kamu...',
    loginButton: 'Masuk ke Akun',
    registerButton: 'Daftar Sekarang',
    loggingIn: 'Memproses Masuk...',
    registering: 'Mendaftarkan Akun...',
    noAccountPrompt: 'Belum punya akun?',
    registerHere: 'Daftar di sini',
    hasAccountPrompt: 'Sudah memiliki akun?',
    loginHere: 'Masuk di sini',
    passwordMismatch: 'Kata sandi dan konfirmasi kata sandi tidak cocok!',
    registerSuccess: 'Akun berhasil dibuat! Silakan masuk dengan akun baru kamu.',
    loginSuccessToast: 'Berhasil masuk! Selamat datang kembali ✨',
    logoutSuccessToast: 'Kamu telah keluar dari sesi.',
    // Home Page
    dailyNotesBadge: 'Catatan Harian',
    homeSubtitle: 'Kelola ide, rencana, dan hal penting yang sedang kamu kerjakan.',
    homeWelcome: 'Selamat Datang di Catatan Pastel',
    activeNotesSection: 'Daftar Catatan Aktif',
    allNotesTab: 'Semua Catatan',
    emptyActiveNotes: 'Tidak ada catatan',
    emptySearchNotes: 'Tidak ada catatan dengan judul',
    emptyNotesSub: 'Belum ada catatan di bagian ini. Mulailah menulis ide, perasaan, atau rencana barumu sekarang!',
    addNoteAction: 'Tambah Catatan',
    openDetail: 'Buka Detail',
    archiveTooltip: 'Arsipkan',
    unarchiveTooltip: 'Batal Arsip',
    deleteTooltip: 'Hapus',
    // Archive Page
    archiveBadge: 'Arsip Catatan Pribadi',
    archiveTitle: 'Daftar Catatan Terarsip 🗃️',
    archiveSubtitle: 'Ruang penyimpanan untuk catatan yang sudah selesai atau disimpan sementara. Kamu dapat memulihkannya kapan saja ke catatan aktif.',
    archivedNotesSection: 'Catatan Tersimpan di Arsip',
    emptyArchive: 'Arsip kosong',
    emptySearchArchive: 'Tidak ada catatan arsip dengan judul',
    emptyArchiveSub: 'Belum ada catatan yang tersimpan di arsip.',
    archivedTag: 'Tersimpan dengan rapi',
    // Detail Page
    backToHome: 'Kembali ke Beranda',
    backToArchive: 'Kembali ke Arsip',
    unarchiveAction: 'Batal Arsip',
    archiveAction: 'Arsipkan',
    deleteAction: 'Hapus',
    notFoundTitle: 'Catatan Tidak Ditemukan',
    notFoundDesc: 'tidak ditemukan atau mungkin sudah dihapus.',
    backToHomeButton: 'Kembali ke Halaman Utama',
    archivedStatus: 'Diarsipkan',
    // New Note Page
    cancelAndBack: 'Batal & Kembali',
    writeNewTitle: 'Tulis Catatan Baru',
    noteTitleLabel: 'Judul Catatan',
    noteTitlePlaceholder: 'Catatan rahasia...',
    remainingChars: 'Sisa karakter',
    noteBodyLabel: 'Isi Catatan',
    noteBodyPlaceholder: 'Sebenarnya saya adalah ... Tuliskan isi catatan, ide, atau rencanamu di sini...',
    saveNoteButton: 'Simpan Catatan',
    savingNote: 'Menyimpan...',
    cancel: 'Batal',
    noteCategoryLabel: 'Kategori',
    customCategoryPrompt: '+ Kategori Kustom',
    chooseExistingCategory: 'Pilih yang Ada',
    customCategoryPlaceholder: 'Ketik kategori baru (contoh: Belajar)...',
    pastelColorLabel: 'Warna Pastel Tema',
    autoColorHint: 'Otomatis sesuai kategori',
    // Modal & Toast & Loading
    deleteModalTitle: 'Hapus Catatan Ini?',
    deleteModalDesc: 'Apakah kamu yakin ingin menghapus catatan',
    deleteModalWarning: 'Tindakan ini tidak dapat dibatalkan.',
    cancelModal: 'Batal',
    confirmDelete: 'Ya, Hapus',
    loadingData: 'Memuat data...',
    loadingApp: 'Menyiapkan Catatan Pastel...',
    processing: 'Memproses...',
    noteAddedToast: 'Catatan baru berhasil ditambahkan! 🌸',
    noteDeletedToast: 'Catatan berhasil dihapus! 🗑️',
    noteArchivedToast: 'Catatan dipindahkan ke arsip 📦',
    noteUnarchivedToast: 'Catatan dipulihkan ke aktif ✨',
  },
  en: {
    appTitle: 'Pastel Notes',
    appTagline: 'A Calming Space for Personal Notes',
    madeBy: 'Made by Farida Nur Aini',
    // Navbar
    activeNotes: 'Active Notes',
    archivedNotes: 'Archive',
    searchPlaceholder: 'Search notes by title...',
    clearSearch: 'Clear search',
    logout: 'Logout',
    logoutTooltip: 'Sign out of your account',
    login: 'Login',
    register: 'Register',
    toggleThemeDark: 'Switch to Dark Mode',
    toggleThemeLight: 'Switch to Light Mode',
    toggleLocale: 'Switch Language (ID/EN)',
    // Auth
    loginTitle: 'Welcome Back',
    loginSubtitle: 'Sign in to access and manage your personal notes securely.',
    registerTitle: 'Create New Account',
    registerSubtitle: 'Sign up now and enjoy a calm and delightful note-taking experience.',
    nameLabel: 'Full Name',
    namePlaceholder: 'Enter your full name...',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@example.com',
    passwordLabel: 'Password',
    passwordPlaceholder: 'At least 6 characters...',
    confirmPasswordLabel: 'Confirm Password',
    confirmPasswordPlaceholder: 'Re-enter your password...',
    loginButton: 'Sign In',
    registerButton: 'Register Now',
    loggingIn: 'Signing in...',
    registering: 'Registering...',
    noAccountPrompt: "Don't have an account?",
    registerHere: 'Register here',
    hasAccountPrompt: 'Already have an account?',
    loginHere: 'Sign in here',
    passwordMismatch: 'Password and confirmation password do not match!',
    registerSuccess: 'Account created successfully! Please sign in with your new credentials.',
    loginSuccessToast: 'Signed in successfully! Welcome back ✨',
    logoutSuccessToast: 'You have been signed out.',
    // Home Page
    dailyNotesBadge: 'Daily Notes',
    homeSubtitle: 'Manage ideas, plans, and important tasks you are working on.',
    homeWelcome: 'Welcome to Pastel Notes',
    activeNotesSection: 'Active Notes List',
    allNotesTab: 'All Notes',
    emptyActiveNotes: 'No notes found',
    emptySearchNotes: 'No notes found matching',
    emptyNotesSub: 'No notes in this section yet. Start writing your ideas, feelings, or new plans now!',
    addNoteAction: 'Add Note',
    openDetail: 'Open Details',
    archiveTooltip: 'Archive',
    unarchiveTooltip: 'Unarchive',
    deleteTooltip: 'Delete',
    // Archive Page
    archiveBadge: 'Personal Notes Archive',
    archiveTitle: 'Archived Notes List 🗃️',
    archiveSubtitle: 'Storage space for completed or temporarily saved notes. You can restore them to active notes anytime.',
    archivedNotesSection: 'Notes Stored in Archive',
    emptyArchive: 'Archive is empty',
    emptySearchArchive: 'No archived notes found matching',
    emptyArchiveSub: 'There are no notes stored in the archive yet.',
    archivedTag: 'Neatly stored',
    // Detail Page
    backToHome: 'Back to Home',
    backToArchive: 'Back to Archive',
    unarchiveAction: 'Unarchive',
    archiveAction: 'Archive',
    deleteAction: 'Delete',
    notFoundTitle: 'Note Not Found',
    notFoundDesc: 'was not found or may have been deleted.',
    backToHomeButton: 'Back to Main Page',
    archivedStatus: 'Archived',
    // New Note Page
    cancelAndBack: 'Cancel & Back',
    writeNewTitle: 'Write a New Note',
    noteTitleLabel: 'Note Title',
    noteTitlePlaceholder: 'Secret note...',
    remainingChars: 'Characters remaining',
    noteBodyLabel: 'Note Content',
    noteBodyPlaceholder: 'Actually I am ... Write your thoughts, ideas, or plans here...',
    saveNoteButton: 'Save Note',
    savingNote: 'Saving...',
    cancel: 'Cancel',
    noteCategoryLabel: 'Category',
    customCategoryPrompt: '+ Custom Category',
    chooseExistingCategory: 'Choose Existing',
    customCategoryPlaceholder: 'Type new category (e.g. Study)...',
    pastelColorLabel: 'Pastel Theme Color',
    autoColorHint: 'Auto-matched to category',
    // Modal & Toast & Loading
    deleteModalTitle: 'Delete This Note?',
    deleteModalDesc: 'Are you sure you want to delete note',
    deleteModalWarning: 'This action cannot be undone.',
    cancelModal: 'Cancel',
    confirmDelete: 'Yes, Delete',
    loadingData: 'Loading data...',
    loadingApp: 'Preparing Pastel Notes...',
    processing: 'Processing...',
    noteAddedToast: 'New note successfully added! 🌸',
    noteDeletedToast: 'Note successfully deleted! 🗑️',
    noteArchivedToast: 'Note moved to archive 📦',
    noteUnarchivedToast: 'Note restored to active ✨',
  },
};

const LocaleContext = createContext();

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    return localStorage.getItem('locale') || 'id';
  });

  useEffect(() => {
    localStorage.setItem('locale', locale);
    document.documentElement.setAttribute('lang', locale);
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'id' ? 'en' : 'id'));
  };

  const selectLocale = (newLocale) => {
    if (DICTIONARY[newLocale]) {
      setLocale(newLocale);
    }
  };

  const t = useMemo(() => {
    return (key) => {
      const currentDict = DICTIONARY[locale] || DICTIONARY.id;
      return currentDict[key] !== undefined ? currentDict[key] : (DICTIONARY.id[key] || key);
    };
  }, [locale]);

  const contextValue = useMemo(() => ({
    locale,
    toggleLocale,
    selectLocale,
    t,
    dictionary: DICTIONARY[locale] || DICTIONARY.id,
  }), [locale, t]);

  return (
    <LocaleContext.Provider value={contextValue}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
}

export default LocaleContext;
