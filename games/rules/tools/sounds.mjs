// Makes the game's sound effects as small WAV files: struck bells, soft horns, low drums
// and rushes of air, with a little room echo. Run with: npm run sounds
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const RATE = 44100;
const out = join(dirname(fileURLToPath(import.meta.url)), "../../ios/LayrGames/Resources/Sounds");
mkdirSync(out, { recursive: true });

const N = (n) => 440 * 2 ** ((n - 69) / 12); // MIDI note number to Hz

// A sound is a list of layers: [voice, startSeconds, seconds, Hz (or [fromHz, toHz]), loudness].
// Voices: "bell" a struck chime, "horn" a soft brass note, "drum" a low thud,
// "air" a rush of noise that sweeps between two pitches, "tick" a short wooden click.
const SOUNDS = {
  tap: [["tick", 0, 0.05, 1500, 0.5]],
  ping: [["bell", 0, 0.5, N(88), 0.5], ["bell", 0.07, 0.6, N(93), 0.4]],
  go: [["horn", 0, 0.22, N(55), 0.5], ["horn", 0.2, 0.22, N(62), 0.5], ["horn", 0.4, 0.8, N(67), 0.6], ["horn", 0.4, 0.8, N(59), 0.35], ["drum", 0.4, 0.5, 70, 0.7]],
  good: [["bell", 0, 0.6, N(76), 0.45], ["bell", 0.09, 0.8, N(83), 0.45]],
  bad: [["horn", 0, 0.3, N(46), 0.5], ["horn", 0.22, 0.6, N(41), 0.55], ["drum", 0.22, 0.4, 55, 0.5]],
  deny: [["drum", 0, 0.12, 110, 0.6], ["drum", 0.11, 0.16, 95, 0.6]],
  pickup: [["air", 0, 0.18, [600, 3200], 0.25], ["bell", 0.04, 0.5, N(84), 0.4], ["bell", 0.12, 0.7, N(91), 0.4]],
  flag: [["drum", 0, 0.5, 65, 0.8], ["horn", 0, 0.3, N(55), 0.5], ["horn", 0.24, 0.3, N(60), 0.5], ["horn", 0.48, 0.9, N(67), 0.55], ["horn", 0.48, 0.9, N(64), 0.35], ["bell", 0.48, 1.0, N(79), 0.3]],
  score: [["drum", 0, 0.6, 60, 0.9], ["horn", 0, 0.28, N(60), 0.5], ["horn", 0.22, 0.28, N(64), 0.5], ["horn", 0.44, 0.28, N(67), 0.5], ["horn", 0.66, 1.2, N(72), 0.6], ["horn", 0.66, 1.2, N(64), 0.35], ["horn", 0.66, 1.2, N(55), 0.35], ["bell", 0.66, 1.4, N(84), 0.35], ["drum", 0.66, 0.7, 55, 0.8]],
  level: [["air", 0, 0.5, [300, 5000], 0.25], ["bell", 0.1, 1.0, N(72), 0.4], ["bell", 0.22, 1.0, N(79), 0.4], ["bell", 0.34, 1.0, N(84), 0.4], ["bell", 0.46, 1.6, N(91), 0.45], ["horn", 0.46, 1.3, N(60), 0.4], ["horn", 0.46, 1.3, N(67), 0.35]],
  lose: [["horn", 0, 0.5, N(55), 0.5], ["horn", 0.4, 0.5, N(51), 0.5], ["horn", 0.8, 1.4, N(48), 0.55], ["horn", 0.8, 1.4, N(43), 0.4], ["drum", 0.8, 0.9, 45, 0.8]],
  caught: [["drum", 0, 0.5, 60, 0.9], ["air", 0, 0.3, [2500, 300], 0.3], ["horn", 0.05, 0.8, [N(50), N(44)], 0.5]],
  freed: [["air", 0, 0.3, [400, 3000], 0.25], ["bell", 0.08, 0.7, N(72), 0.4], ["bell", 0.2, 0.9, N(79), 0.45]],
  alarm: [["horn", 0, 0.24, N(69), 0.55], ["horn", 0.26, 0.24, N(63), 0.55], ["horn", 0.52, 0.24, N(69), 0.55], ["horn", 0.78, 0.4, N(63), 0.55]],
  hit: [["drum", 0, 0.22, 140, 0.9], ["air", 0, 0.1, [3500, 900], 0.5]],
  hurt: [["drum", 0, 0.3, 90, 0.9], ["air", 0, 0.16, [1800, 400], 0.45]],
  bite: [["air", 0, 0.12, [4000, 700], 0.6], ["drum", 0.03, 0.4, 75, 0.9], ["horn", 0.05, 0.5, [N(40), N(34)], 0.4]],
  throw: [["air", 0, 0.34, [500, 4200], 0.55]],
  boom: [["drum", 0, 1.1, 48, 1.0], ["drum", 0.02, 0.5, 90, 0.7], ["air", 0, 0.9, [2200, 150], 0.8]],
  zap: [["air", 0, 0.3, [6000, 1500], 0.5], ["bell", 0, 0.25, [2400, 700], 0.3], ["bell", 0.1, 0.25, [1900, 500], 0.3]],
};

let seed = 12345;
const noise = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x3fffffff - 1; };

function layer(buf, [voice, at, dur, hz, vol]) {
  const [f0, f1] = Array.isArray(hz) ? hz : [hz, hz];
  const start = Math.round(at * RATE), n = Math.round(dur * RATE);
  const phases = [0, 0, 0, 0, 0, 0];
  let low = 0, band = 0;                       // state of the filter used for noise
  for (let i = 0; i < n; i++) {
    const t = i / n, sec = i / RATE;
    const f = f0 * (f1 / f0) ** t;
    let s = 0;
    if (voice === "bell") {
      // A chime: a few out-of-tune overtones, the high ones dying first.
      const parts = [[1, 1, 4], [2.01, 0.5, 6], [2.76, 0.35, 8], [5.4, 0.18, 12], [8.9, 0.08, 18]];
      parts.forEach(([mult, amp, decay], k) => { phases[k] += f * mult / RATE; s += amp * Math.sin(2 * Math.PI * phases[k]) * Math.exp(-decay * sec / Math.max(0.25, dur)); });
      s *= Math.min(1, i / 60) * 0.55;
    } else if (voice === "horn") {
      // Brass: a stack of harmonics that opens up as the note swells, with a slow waver.
      const swell = Math.min(1, sec / 0.06) * Math.min(1, (dur - sec) / 0.18);
      const waver = 1 + 0.004 * Math.sin(2 * Math.PI * 5.2 * sec);
      for (let k = 0; k < 6; k++) { phases[k] += f * (k + 1) * waver / RATE; s += Math.sin(2 * Math.PI * phases[k]) * swell ** (1 + k * 0.7) / (k + 1) ** 1.1; }
      s *= swell * 0.5;
    } else if (voice === "drum") {
      // A thud: a low note that drops quickly, with a soft knock at the front.
      phases[0] += f * (1 + 1.6 * Math.exp(-sec * 38)) / RATE;
      s = Math.sin(2 * Math.PI * phases[0]) * Math.exp(-sec * 5 / dur) + noise() * 0.25 * Math.exp(-sec * 90);
      s *= Math.min(1, i / 30);
    } else if (voice === "air") {
      // Noise through a filter whose pitch slides from one end to the other.
      const k = 2 * Math.sin(Math.PI * Math.min(f, RATE / 6) / RATE);
      low += k * band; const high = noise() - low - 0.6 * band; band += k * high;
      s = band * Math.sin(Math.PI * t) ** 1.2 * 0.9;
    } else if (voice === "tick") {
      phases[0] += f / RATE;
      s = (Math.sin(2 * Math.PI * phases[0]) + noise() * 0.3) * Math.exp(-sec * 110) * Math.min(1, i / 8);
    }
    buf[start + i] += s * vol * Math.min(1, (n - i) / 200);
  }
}

/// A short room echo: a handful of overlapping repeats, each one duller and quieter.
function room(dry, amount) {
  const tail = Math.round(0.45 * RATE), wet = new Float64Array(dry.length + tail);
  for (const [ms, gain] of [[23, 0.5], [37, 0.42], [53, 0.36], [79, 0.3], [113, 0.24], [167, 0.18], [229, 0.12], [311, 0.08]]) {
    const d = Math.round(ms / 1000 * RATE);
    let smooth = 0;
    for (let i = 0; i < dry.length; i++) { smooth += (dry[i] - smooth) * 0.35; wet[i + d] += smooth * gain; }
  }
  const mix = new Float64Array(wet.length);
  for (let i = 0; i < mix.length; i++) mix[i] = (i < dry.length ? dry[i] : 0) + wet[i] * amount;
  return mix;
}

function render(layers, name) {
  const len = Math.max(...layers.map(([, at, dur]) => at + dur));
  const dry = new Float64Array(Math.round(len * RATE) + 1);
  layers.forEach((l) => layer(dry, l));
  const mix = name === "tap" ? dry : room(dry, 0.5);
  // Bring every sound to the same peak, and fade the very end so nothing clicks.
  let peak = 0;
  for (const s of mix) peak = Math.max(peak, Math.abs(s));
  const gain = (name === "tap" ? 0.35 : 0.8) / Math.max(peak, 1e-6);
  return Array.from(mix, (s, i) => s * gain * Math.min(1, (mix.length - i) / 800));
}

function wav(samples) {
  const data = Buffer.alloc(samples.length * 2);
  samples.forEach((s, i) => data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s)) * 32767), i * 2));
  const head = Buffer.alloc(44);
  head.write("RIFF", 0); head.writeUInt32LE(36 + data.length, 4); head.write("WAVEfmt ", 8);
  head.writeUInt32LE(16, 16); head.writeUInt16LE(1, 20); head.writeUInt16LE(1, 22);
  head.writeUInt32LE(RATE, 24); head.writeUInt32LE(RATE * 2, 28); head.writeUInt16LE(2, 32); head.writeUInt16LE(16, 34);
  head.write("data", 36); head.writeUInt32LE(data.length, 40);
  return Buffer.concat([head, data]);
}

for (const [name, layers] of Object.entries(SOUNDS)) writeFileSync(join(out, name + ".wav"), wav(render(layers, name)));
console.log(`${Object.keys(SOUNDS).length} sounds -> ${out}`);
