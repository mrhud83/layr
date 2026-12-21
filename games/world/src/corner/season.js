// The season from the date, for the trees (Alexandria, Virginia: northern temperate). Returns
// how much of a deciduous tree's foliage is out (leaf 0 bare .. 1 full), how young it is (bud,
// pale yellow-green), and how far into autumn colour (autumn 0 green .. 1 turned). A hidden
// ?date=YYYY-MM-DD override (and __corner.season("YYYY-MM-DD")) previews another time of year.
const ramp = (x, a, b) => Math.min(1, Math.max(0, (x - a) / (b - a)));
const ease = (t) => t * t * (3 - 2 * t);

/// Day of the year (0 = 1 January) of a Date, in its own local calendar.
function dayOfYear(d) { return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - Date.UTC(d.getFullYear(), 0, 1)) / 864e5); }

/// Parse "YYYY-MM-DD" (or anything Date takes) into a Date at local noon; null if it is not a date.
export function parseDate(s) {
  if (s == null || s === "") return null;
  const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s));
  const d = m ? new Date(+m[1], +m[2] - 1, +m[3], 12) : new Date(s);
  return isNaN(d.getTime()) ? null : d;
}

export function seasonAt(date = new Date()) {
  const n = dayOfYear(date);
  // budding from mid March, leaves full by mid May; colour turning from mid September,
  // fully turned by the start of November, all down by the start of December
  const leaf = ease(ramp(n, 74, 134)) * (1 - ease(ramp(n, 304, 334)));
  const bud = ease(ramp(n, 74, 96)) * (1 - ease(ramp(n, 110, 140)));
  const autumn = ease(ramp(n, 257, 304)) * (n > 200 ? 1 : 0);
  const name = leaf < 0.02 ? "bare" : autumn > 0.35 ? "autumn" : n < 140 && leaf < 0.95 ? "budding" : "full";
  const y = date.getFullYear(), mo = String(date.getMonth() + 1).padStart(2, "0"), da = String(date.getDate()).padStart(2, "0");
  return { name, leaf: +leaf.toFixed(3), bud: +bud.toFixed(3), autumn: +autumn.toFixed(3), date: `${y}-${mo}-${da}`, day: n };
}
