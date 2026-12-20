// Live sky: the sun and moon where they really are for the place and the device's clock, and the
// weather as it really is there (Open-Meteo, when the page may reach it). Everything here is
// optional: with no place the longitude is guessed from the device's time zone, with no network
// the weather stays fair. Nothing here throws or blocks start-up.

const rad = Math.PI / 180, J1970 = 2440588, J2000 = 2451545, E = rad * 23.4397;
const toDays = (ms) => ms / 86400000 - 0.5 + J1970 - J2000;
const ra = (l, b) => Math.atan2(Math.sin(l) * Math.cos(E) - Math.tan(b) * Math.sin(E), Math.cos(l));
const dec = (l, b) => Math.asin(Math.sin(b) * Math.cos(E) + Math.cos(b) * Math.sin(E) * Math.sin(l));
const sidereal = (d, lw) => rad * (280.16 + 360.9856235 * d) - lw;
function sunCoords(d) {
  const M = rad * (357.5291 + 0.98560028 * d);
  const L = M + rad * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M)) + rad * 102.9372 + Math.PI;
  return { dec: dec(L, 0), ra: ra(L, 0) };
}
function moonCoords(d) {
  const L = rad * (218.316 + 13.176396 * d), M = rad * (134.963 + 13.064993 * d), F = rad * (93.272 + 13.22935 * d);
  const l = L + rad * 6.289 * Math.sin(M), b = rad * 5.128 * Math.sin(F);
  return { ra: ra(l, b), dec: dec(l, b) };
}
// elevation and compass bearing (from north, clockwise), in degrees
function horizontal(c, d, lat, lng) {
  const lw = rad * -lng, phi = rad * lat, H = sidereal(d, lw) - c.ra;
  const el = Math.asin(Math.sin(phi) * Math.sin(c.dec) + Math.cos(phi) * Math.cos(c.dec) * Math.cos(H));
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(c.dec) * Math.cos(phi));
  return { el: el / rad, az: ((az / rad + 180) % 360 + 360) % 360 };
}

/// Sun and moon for a moment and a place. moon.lit is the lit fraction of its disc.
export function sky(ms, lat, lng) {
  const d = toDays(ms), s = sunCoords(d), m = moonCoords(d);
  const elong = Math.acos(Math.max(-1, Math.min(1, Math.sin(s.dec) * Math.sin(m.dec) + Math.cos(s.dec) * Math.cos(m.dec) * Math.cos(s.ra - m.ra))));
  return { sun: horizontal(s, d, lat, lng), moon: { ...horizontal(m, d, lat, lng), lit: (1 - Math.cos(elong)) / 2 } };
}

/// A place when none is given: a middle latitude, the longitude the device's time zone implies.
export function guessPlace(date = new Date()) {
  return { lat: 45, lng: Math.max(-180, Math.min(180, -date.getTimezoneOffset() / 4)) };
}

// the weather states and what each means for the scene. cloud 0..1, fog 0..1, rain and snow are
// how hard it falls 0..1, thunder 0/1
export const STATES = {
  clear: { cloud: 0.05, fog: 0, rain: 0, snow: 0, thunder: 0 },
  partly: { cloud: 0.45, fog: 0, rain: 0, snow: 0, thunder: 0 },
  overcast: { cloud: 1, fog: 0.1, rain: 0, snow: 0, thunder: 0 },
  fog: { cloud: 0.9, fog: 1, rain: 0, snow: 0, thunder: 0 },
  drizzle: { cloud: 1, fog: 0.3, rain: 0.3, snow: 0, thunder: 0 },
  rain: { cloud: 1, fog: 0.25, rain: 0.65, snow: 0, thunder: 0 },
  storm: { cloud: 1, fog: 0.3, rain: 1, snow: 0, thunder: 1 },
  snow: { cloud: 1, fog: 0.3, rain: 0, snow: 0.7, thunder: 0 },
};

/// Open-Meteo's current conditions -> a scene state and its numbers.
export function fromOpenMeteo(cur) {
  const code = cur.weather_code ?? 0;
  let state = code === 0 || code === 1 ? "clear" : code === 2 ? "partly" : code === 3 ? "overcast"
    : code === 45 || code === 48 ? "fog" : code >= 51 && code <= 57 ? "drizzle"
    : (code >= 61 && code <= 67) || code === 80 || code === 81 ? "rain" : code === 82 ? "storm"
    : (code >= 71 && code <= 77) || code === 85 || code === 86 ? "snow" : code >= 95 ? "storm" : "partly";
  if (code === 65 || code === 82) state = "storm";
  const w = { ...STATES[state] };
  if (code === 65 || code === 82) w.thunder = 0;
  if (typeof cur.cloud_cover === "number") w.cloud = Math.max(w.rain || w.snow ? 0.85 : 0, cur.cloud_cover / 100);
  if (typeof cur.visibility === "number" && cur.visibility < 2000) w.fog = Math.max(w.fog, 1 - cur.visibility / 2000);
  if (typeof cur.rain === "number" && cur.rain > 0) w.rain = Math.max(w.rain, Math.min(1, 0.25 + cur.rain / 6));
  if (typeof cur.snowfall === "number" && cur.snowfall > 0) w.snow = Math.max(w.snow, Math.min(1, 0.3 + cur.snowfall / 2));
  w.wind = Math.min(2.5, Math.max(0.15, (cur.wind_speed_10m ?? 10) / 18));
  w.windDir = cur.wind_direction_10m ?? 240;
  w.temp = cur.temperature_2m ?? 10;
  return { state, w };
}

/// Ask Open-Meteo for the current conditions at a place (coordinates sent rounded to 0.1 degree).
export async function fetchWeather(lat, lng, { timeout = 8000 } = {}) {
  const r1 = (v) => Math.round(v * 10) / 10;
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${r1(lat)}&longitude=${r1(lng)}&current=temperature_2m,weather_code,cloud_cover,precipitation,rain,snowfall,wind_speed_10m,wind_direction_10m,visibility,is_day`;
  const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = setTimeout(() => ctl && ctl.abort(), timeout);
  try {
    const res = await fetch(url, { signal: ctl ? ctl.signal : undefined, credentials: "omit", referrerPolicy: "no-referrer" });
    if (!res.ok) return null;
    const j = await res.json();
    return j && j.current ? fromOpenMeteo(j.current) : null;
  } catch { return null; } finally { clearTimeout(timer); }
}
