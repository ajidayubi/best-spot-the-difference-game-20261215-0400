// audio.js — soft synthesized chimes for Twins of Bramblewick (WebAudio, no files).

let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = "sine", gain = 0.12) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playFound(streak = 1) {
  const base = 660 + Math.min(streak, 8) * 40;
  tone(base, 0, 0.22, "sine", 0.14);
  tone(base * 1.5, 0.07, 0.3, "sine", 0.11);
}

export function playMiss() {
  tone(196, 0, 0.18, "triangle", 0.1);
  tone(147, 0.08, 0.24, "triangle", 0.09);
}

export function playHint() {
  tone(880, 0, 0.16, "sine", 0.09);
  tone(1175, 0.1, 0.22, "sine", 0.08);
}

export function playTick() { tone(1046, 0, 0.07, "square", 0.035); }

export function playWin() {
  [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.4, "sine", 0.12));
}

export function playLose() {
  [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.16, 0.34, "triangle", 0.1));
}

export function playClick() { tone(740, 0, 0.06, "sine", 0.05); }
