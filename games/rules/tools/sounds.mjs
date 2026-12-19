// Makes the game's sound effects as small WAV files, in the style of a 90s console:
// square waves, a triangle and noise. Run with: npm run sounds
import { writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const RATE = 22050;
const out = join(dirname(fileURLToPath(import.meta.url)), "../../ios/LayrGames/Resources/Sounds");
mkdirSync(out, { recursive: true });

// A sound is a list of steps: [wave, startHz, endHz, seconds, loudness].
// wave: "sq" square, "tri" triangle, "nz" noise, "-" silence.
const N = (n) => 440 * 2 ** ((n - 69) / 12); // MIDI note number to Hz
const SOUNDS = {
  tap: [["sq", 880, 880, 0.03, 0.35]],
  ping: [["tri", N(88), N(88), 0.05, 0.6], ["tri", N(93), N(93), 0.12, 0.5]],
  go: [["sq", N(72), N(72), 0.08, 0.5], ["sq", N(76), N(76), 0.08, 0.5], ["sq", N(79), N(79), 0.08, 0.5], ["sq", N(84), N(84), 0.3, 0.55]],
  good: [["sq", N(76), N(76), 0.07, 0.45], ["sq", N(83), N(83), 0.16, 0.45]],
  bad: [["sq", N(58), N(58), 0.1, 0.5], ["sq", N(52), N(52), 0.22, 0.5]],
  deny: [["sq", 150, 150, 0.06, 0.45], ["-", 0, 0, 0.03, 0], ["sq", 150, 150, 0.08, 0.45]],
  pickup: [["sq", N(79), N(79), 0.05, 0.45], ["sq", N(84), N(84), 0.05, 0.45], ["sq", N(91), N(91), 0.12, 0.45]],
  flag: [["sq", N(67), N(67), 0.09, 0.5], ["sq", N(72), N(72), 0.09, 0.5], ["sq", N(76), N(76), 0.09, 0.5], ["sq", N(79), N(79), 0.09, 0.5], ["sq", N(84), N(84), 0.28, 0.5]],
  score: [["sq", N(72), N(72), 0.1, 0.5], ["sq", N(76), N(76), 0.1, 0.5], ["sq", N(79), N(79), 0.1, 0.5], ["sq", N(84), N(84), 0.16, 0.5], ["sq", N(79), N(79), 0.08, 0.5], ["sq", N(84), N(84), 0.45, 0.55]],
  level: [["tri", N(72), N(72), 0.09, 0.7], ["tri", N(79), N(79), 0.09, 0.7], ["tri", N(84), N(84), 0.09, 0.7], ["tri", N(88), N(88), 0.09, 0.7], ["tri", N(91), N(91), 0.09, 0.7], ["tri", N(96), N(96), 0.4, 0.7]],
  lose: [["sq", N(67), N(67), 0.16, 0.5], ["sq", N(63), N(63), 0.16, 0.5], ["sq", N(60), N(60), 0.16, 0.5], ["sq", N(55), N(48), 0.6, 0.5]],
  caught: [["sq", N(72), N(60), 0.18, 0.55], ["sq", N(60), N(48), 0.3, 0.55]],
  freed: [["sq", N(60), N(72), 0.14, 0.5], ["sq", N(79), N(79), 0.2, 0.5]],
  alarm: [["sq", 880, 880, 0.12, 0.55], ["sq", 660, 660, 0.12, 0.55], ["sq", 880, 880, 0.12, 0.55], ["sq", 660, 660, 0.12, 0.55]],
  hit: [["nz", 0, 0, 0.05, 0.6], ["sq", 220, 110, 0.08, 0.5]],
  hurt: [["sq", 300, 120, 0.14, 0.55], ["nz", 0, 0, 0.06, 0.4]],
  bite: [["nz", 0, 0, 0.04, 0.7], ["sq", 180, 70, 0.25, 0.6]],
  throw: [["tri", 300, 900, 0.22, 0.6]],
  boom: [["nz", 0, 0, 0.5, 0.9], ["tri", 90, 40, 0.3, 0.8]],
  zap: [["sq", 1400, 200, 0.12, 0.5], ["nz", 0, 0, 0.08, 0.5], ["sq", 900, 150, 0.12, 0.45]],
};

function render(steps) {
  const samples = [];
  let seed = 12345;
  for (const [wave, f0, f1, dur, vol] of steps) {
    const n = Math.round(dur * RATE);
    let phase = 0, held = 0;
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const f = f0 + (f1 - f0) * t;
      phase += f / RATE;
      let s = 0;
      if (wave === "sq") s = phase % 1 < 0.5 ? 1 : -1;
      else if (wave === "tri") s = 4 * Math.abs((phase % 1) - 0.5) - 1;
      else if (wave === "nz") {
        // Hold each random value for a few samples: lower, grittier noise.
        if (i % 4 === 0) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; held = seed / 0x3fffffff - 1; }
        s = held;
      }
      // Quick attack, then fade out over the step, so notes do not click.
      const env = Math.min(1, i / 40) * (wave === "nz" ? (1 - t) ** 2 : 1 - t * 0.6) * Math.min(1, (n - i) / 60);
      samples.push(s * vol * env * 0.6);
    }
  }
  return samples;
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

for (const [name, steps] of Object.entries(SOUNDS)) writeFileSync(join(out, name + ".wav"), wav(render(steps)));
console.log(`${Object.keys(SOUNDS).length} sounds -> ${out}`);
