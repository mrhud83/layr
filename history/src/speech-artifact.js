// Narration in a Claude voice through the artifact's `tts` capability, with
// the phone's built-in voices as the fallback.
import { speaker as builtIn } from "./speech.js";

let tts = null;
const ttsP = (window.claude?.use?.("tts") ?? Promise.resolve(null)).then((t) => (tts = t)).catch(() => null);
let pending = 0;
let doneCb = null;
let gen = 0;

function finish() {
  if (!pending && doneCb) {
    const cb = doneCb;
    doneCb = null;
    cb();
  }
}

export const speaker = {
  get speaking() {
    return tts ? pending > 0 : builtIn.speaking;
  },
  unlock() {
    if (!tts) builtIn.unlock();
  },
  queue(text, onDone) {
    const t = text.trim();
    if (t) {
      const my = gen;
      pending++;
      ttsP.then(() => {
        if (my !== gen) return;
        if (!tts) {
          pending--;
          return builtIn.queue(t);
        }
        tts
          .add([{ text: t.slice(0, 2000) }])
          .catch(() => {})
          .finally(() => {
            if (my !== gen) return;
            pending = Math.max(0, pending - 1);
            finish();
          });
      });
    }
    if (onDone) this.onDone(onDone);
  },
  speakAll(text, onDone) {
    this.stop();
    // tts takes up to 2,000 characters a line: hand it paragraphs.
    text.split(/\n{2,}/).forEach((p) => this.queue(p));
    if (onDone) this.onDone(onDone);
  },
  onDone(cb) {
    if (!tts) return builtIn.onDone(cb);
    if (!pending) cb();
    else doneCb = cb;
  },
  stop() {
    gen++;
    pending = 0;
    doneCb = null;
    tts?.stop();
    builtIn.stop();
  },
};
