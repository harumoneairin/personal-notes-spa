const DEFAULT_NOTES = [
  {
    id: 'notes-1',
    title: 'Babel',
    body: 'Babel merupakan tools open-source yang digunakan untuk mengubah sintaks ECMAScript 2015+ menjadi sintaks yang didukung oleh JavaScript engine versi lama. Babel sering dipakai ketika kita menggunakan sintaks terbaru termasuk sintaks JSX.',
    createdAt: '2022-04-14T04:27:34.572Z',
    archived: false,
    category: 'Konsep Web',
  },
  {
    id: 'notes-2',
    title: 'Functional Component',
    body: 'Functional component merupakan React component yang dibuat menggunakan fungsi JavaScript. Agar fungsi JavaScript dapat disebut component ia harus mengembalikan React element dan dipanggil layaknya React component.',
    createdAt: '2022-04-14T04:27:34.572Z',
    archived: false,
    category: 'React',
  },
  {
    id: 'notes-3',
    title: 'Modularization',
    body: 'Dalam konteks pemrograman JavaScript, modularization merupakan teknik dalam memecah atau menggunakan kode dalam berkas JavaScript secara terpisah berdasarkan tanggung jawabnya masing-masing.',
    createdAt: '2022-04-14T04:27:34.572Z',
    archived: false,
    category: 'JavaScript',
  },
  {
    id: 'notes-4',
    title: 'Lifecycle',
    body: 'Dalam konteks React component, lifecycle merupakan kumpulan method yang menjadi siklus hidup mulai dari component dibuat (constructor), dicetak (render), pasca-cetak (componentDidMount), dan sebagainya.',
    createdAt: '2022-04-14T04:27:34.572Z',
    archived: false,
    category: 'React',
  },
  {
    id: 'notes-5',
    title: 'ESM',
    body: 'ESM (ECMAScript Module) merupakan format modularisasi standar JavaScript.',
    createdAt: '2022-04-14T04:27:34.572Z',
    archived: false,
    category: 'JavaScript',
  },
  {
    id: 'notes-6',
    title: 'Module Bundler',
    body: 'Dalam konteks pemrograman JavaScript, module bundler merupakan tools yang digunakan untuk menggabungkan seluruh modul JavaScript yang digunakan oleh aplikasi menjadi satu berkas.',
    createdAt: '2022-04-14T04:27:34.572Z',
    archived: false,
    category: 'Tools',
  },
];

// Data catatan disimpan cukup pada memori saja (akan hilang jika browser di-refresh)
let notes = [...DEFAULT_NOTES];

function getAllNotes() {
  return notes;
}

function getNote(id) {
  const foundedNote = notes.find((note) => String(note.id) === String(id));
  return foundedNote;
}

function getActiveNotes() {
  const activeNotes = notes.filter((note) => !note.archived);
  return activeNotes;
}

function getArchivedNotes() {
  const archivedNotes = notes.filter((note) => note.archived);
  return archivedNotes;
}

function addNote({ title, body, category = 'Pribadi' }) {
  const resolvedCategory = (category && category.trim()) || 'Pribadi';
  const newNote = {
    id: `notes-${+new Date()}`,
    title: (title && title.trim()) ? title.trim() : '(untitled)',
    body: body || '',
    archived: false,
    createdAt: new Date().toISOString(),
    category: resolvedCategory,
  };
  notes = [newNote, ...notes];
  return newNote;
}

function deleteNote(id) {
  notes = notes.filter((note) => String(note.id) !== String(id));
}

function archiveNote(id) {
  notes = notes.map((note) => {
    if (String(note.id) === String(id)) {
      return { ...note, archived: true };
    }
    return note;
  });
}

function unarchiveNote(id) {
  notes = notes.map((note) => {
    if (String(note.id) === String(id)) {
      return { ...note, archived: false };
    }
    return note;
  });
}

function editNote({ id, title, body }) {
  notes = notes.map((note) => {
    if (String(note.id) === String(id)) {
      return { ...note, title, body };
    }
    return note;
  });
}

function showFormattedDate(date, locale = 'id') {
  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  try {
    return new Date(date).toLocaleDateString(locale === 'id' ? 'id-ID' : 'en-US', options);
  } catch {
    return String(date);
  }
}

function formatShortDate(isoString) {
  if (!isoString) return '';
  try {
    const d = new Date(isoString);
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
      'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'
    ];
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  } catch {
    return '';
  }
}

export {
  getAllNotes,
  getActiveNotes,
  getArchivedNotes,
  deleteNote,
  editNote,
  getNote,
  archiveNote,
  unarchiveNote,
  addNote,
  showFormattedDate,
  formatShortDate,
};
