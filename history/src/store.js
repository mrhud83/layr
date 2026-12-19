// Everything Layr History remembers lives in this phone's localStorage.
// Nothing is sent anywhere except this site's own /api (which forwards to
// Claude) and the public map and Wikipedia lookups in place.js.

const K = {
  welcomed: "layrh.welcomed",
  settings: "layrh.settings",
  cells: "layrh.cells",
  journal: "layrh.journal",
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
  localStorage.setItem(name, JSON.stringify(value));
}

// Earlier builds kept an API key here. Remove it if it's still around.
try { localStorage.removeItem("layrh.apiKey"); } catch {}

export const store = {
  get welcomed() {
    return localStorage.getItem(K.welcomed) === "1";
  },
  set welcomed(v) {
    localStorage.setItem(K.welcomed, v ? "1" : "0");
  },

  get settings() {
    return { voice: true, length: "standard", ...read(K.settings, {}) };
  },
  saveSettings(patch) {
    write(K.settings, { ...this.settings, ...patch });
  },

  // A "cell" is a ~200 m square around a point. Stories found for it are kept
  // so the next open is instant.
  cellId(lat, lon) {
    const q = 0.002;
    return `${(Math.round(lat / q) * q).toFixed(3)},${(Math.round(lon / q) * q).toFixed(3)}`;
  },
  getCell(id) {
    return read(K.cells, {})[id] || null;
  },
  putCell(id, cell) {
    const all = read(K.cells, {});
    all[id] = cell;
    write(K.cells, all);
  },

  // The journal: every story heard or read, in the order they were found.
  get journal() {
    return read(K.journal, []);
  },
  journalEntry(key) {
    return this.journal.find((e) => e.key === key) || null;
  },
  record(entry) {
    const all = this.journal.filter((e) => e.key !== entry.key);
    const prev = this.journal.find((e) => e.key === entry.key);
    all.unshift({ ...prev, ...entry, saved: entry.saved ?? prev?.saved ?? false });
    write(K.journal, all);
  },
  toggleSaved(key) {
    const all = this.journal;
    const e = all.find((x) => x.key === key);
    if (!e) return false;
    e.saved = !e.saved;
    write(K.journal, all);
    return e.saved;
  },
  isHeard(key) {
    return this.journal.some((e) => e.key === key && e.text);
  },
};

export function storyKey(story) {
  const slug = (story.title || story.id || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug.slice(0, 80);
}
