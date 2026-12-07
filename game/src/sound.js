// sound.js — tiny generated sounds via WebAudio. No audio files, no network.
// Sounds only ever start from a user click, so browsers allow them.

let ctx = null;
let enabled = true;

export function setSoundEnabled(on) {
  enabled = on;
}

function audio() {
  if (!enabled) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

function tone(ac, freq, at, dur, type = 'sine', vol = 0.08) {
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(vol, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

export function playClick() {
  const ac = audio();
  if (!ac) return;
  tone(ac, 660, ac.currentTime, 0.09, 'triangle', 0.05);
}

export function playPickup() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  tone(ac, 523, t, 0.14, 'sine', 0.08);
  tone(ac, 784, t + 0.09, 0.2, 'sine', 0.08);
}

export function playTalk() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  tone(ac, 392, t, 0.12, 'triangle', 0.05);
  tone(ac, 494, t + 0.1, 0.16, 'triangle', 0.05);
}

export function playWin() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  [523, 659, 784, 1047].forEach((f, i) => tone(ac, f, t + i * 0.13, 0.35, 'sine', 0.09));
}
