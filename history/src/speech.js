// Narration with the phone's built-in voices for now. Kokoro (open-source,
// more natural) is the plan for the native app.

const synth = typeof window !== "undefined" ? window.speechSynthesis : null;
let pending = 0;
let doneCb = null;

function bestVoice() {
  if (!synth) return null;
  const voices = synth.getVoices().filter((v) => v.lang?.startsWith("en"));
  const rank = (v) =>
    (/premium/i.test(v.name) ? 40 : 0) +
    (/enhanced/i.test(v.name) ? 30 : 0) +
    (/siri/i.test(v.name) ? 20 : 0) +
    (/(daniel|samantha|ava|evan|zoe|serena|arthur)/i.test(v.name) ? 10 : 0) +
    (v.lang === "en-US" || v.lang === "en-GB" ? 5 : 0) +
    (v.localService ? 2 : 0);
  return voices.sort((a, b) => rank(b) - rank(a))[0] || null;
}

function say(text) {
  const t = text.trim();
  if (!t || !synth) return;
  const u = new SpeechSynthesisUtterance(t);
  const v = bestVoice();
  if (v) u.voice = v;
  u.rate = 0.92;
  u.pitch = 1;
  pending++;
  u.onend = u.onerror = () => {
    pending = Math.max(0, pending - 1);
    if (!pending && doneCb) {
      const cb = doneCb;
      doneCb = null;
      cb();
    }
  };
  synth.speak(u);
}

// Split long text into sentence-sized pieces; long utterances can stall on iOS.
function pieces(text) {
  return text.match(/[^.!?]+[.!?]+["”’)]?\s*|[^.!?]+$/g) || [text];
}

export const speaker = {
  get speaking() {
    return pending > 0;
  },
  // iOS only allows speech that starts from a tap; an empty utterance in the
  // tap handler unlocks the rest.
  unlock() {
    if (!synth) return;
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    synth.speak(u);
  },
  queue(text, onDone) {
    pieces(text).forEach(say);
    if (onDone) this.onDone(onDone);
  },
  speakAll(text, onDone) {
    this.stop();
    this.queue(text, onDone);
  },
  onDone(cb) {
    if (!pending) cb();
    else doneCb = cb;
  },
  stop() {
    doneCb = null;
    pending = 0;
    synth?.cancel();
  },
};
