// Flat-earth helpers. Everything in the game is in metres east (x) and north (y)
// of the field's origin; only the phone's sensor code and the map tiles see lat/lng.
const R = 6371000;
const D2R = Math.PI / 180;

export function toLocal(o, lat, lng) {
  return { x: (lng - o.lng) * D2R * R * Math.cos(o.lat * D2R), y: (lat - o.lat) * D2R * R };
}
export function toLatLng(o, x, y) {
  return { lat: o.lat + y / R / D2R, lng: o.lng + x / (R * Math.cos(o.lat * D2R)) / D2R };
}
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
// Compass bearing from a to b: degrees clockwise from north.
export function bearing(a, b) {
  return (Math.atan2(b.x - a.x, b.y - a.y) / D2R + 360) % 360;
}
export function move(p, brg, d) {
  const r = brg * D2R;
  return { x: p.x + Math.sin(r) * d, y: p.y + Math.cos(r) * d };
}
// Signed smallest turn from heading a to heading b, in -180..180.
export function angDiff(a, b) {
  return ((b - a + 540) % 360) - 180;
}
export function inPoly(p, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.y > p.y) !== (b.y > p.y) && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}
export function distToSeg(p, a, b) {
  const dx = b.x - a.x, dy = b.y - a.y;
  const l2 = dx * dx + dy * dy;
  let t = l2 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / l2 : 0;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}
export function distToPoly(p, poly) {
  let m = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) m = Math.min(m, distToSeg(p, poly[i], poly[j]));
  return m;
}
const cross = (o, a, b) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
// Do segments ab and cd cross?
export function segHit(a, b, c, d) {
  const d1 = cross(c, d, a), d2 = cross(c, d, b), d3 = cross(a, b, c), d4 = cross(a, b, d);
  return ((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0));
}
export function polyArea(poly) {
  let s = 0;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) s += (poly[j].x + poly[i].x) * (poly[j].y - poly[i].y);
  return Math.abs(s / 2);
}
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
