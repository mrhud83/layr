// Everything Deep Time remembers lives in this browser's localStorage.

const K = {
  place: "deeptime.place",
  settings: "deeptime.settings",
  cells: "deeptime.v3.cells",
  journal: "deeptime.v3.journal",
};

function read(name, fallback) {
  try {
    const raw = localStorage.getItem(name);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function write(name, value) {
  try {
    localStorage.setItem(name, JSON.stringify(value));
  } catch {
    /* storage full or unavailable: carry on without saving */
  }
}

// Drop data from earlier builds (an old API key field; stories written in the
// earlier, more ornate voice).
try {
  for (const k of ["layrh.apiKey", "deeptime.cells", "deeptime.journal", "deeptime.v2.cells", "deeptime.v2.journal"]) localStorage.removeItem(k);
} catch {}

export const store = {
  get place() {
    return read(K.place, null);
  },
  set place(p) {
    write(K.place, p);
  },

  get settings() {
    return { voice: true, length: "standard", ...read(K.settings, {}) };
  },
  saveSettings(patch) {
    write(K.settings, { ...this.settings, ...patch });
  },

  // A cell is a ~200 m square. Its stories, thumbnails and map sketch are kept
  // so the next open is instant.
  cellId(lat, lon) {
    const q = 0.002;
    return `${(Math.round(lat / q) * q).toFixed(3)},${(Math.round(lon / q) * q).toFixed(3)}`;
  },
  allCells() {
    return read(K.cells, {});
  },
  getCell(id) {
    return read(K.cells, {})[id] || null;
  },
  putCell(id, cell) {
    const all = read(K.cells, {});
    all[id] = cell;
    write(K.cells, all);
  },

  // Stories opened, written, saved.
  get journal() {
    return read(K.journal, []);
  },
  entry(key) {
    return this.journal.find((e) => e.key === key) || null;
  },
  record(entry) {
    const all = this.journal;
    const prev = all.find((e) => e.key === entry.key);
    const rest = all.filter((e) => e.key !== entry.key);
    rest.unshift({ ...prev, ...entry, saved: entry.saved ?? prev?.saved ?? false });
    write(K.journal, rest.slice(0, 300));
  },
  toggleSaved(story) {
    const prev = this.entry(story.key);
    const saved = !prev?.saved;
    this.record({ ...story, saved, savedAt: saved ? Date.now() : null });
    return saved;
  },
  isSaved(key) {
    return !!this.entry(key)?.saved;
  },
  isRead(key) {
    return !!this.entry(key)?.text;
  },
};

export function storyKey(story) {
  return (story.title || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
}
