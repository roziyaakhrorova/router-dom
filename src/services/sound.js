// Sound effects via Web Audio API — no audio files needed.
// A single shared AudioContext is created lazily on first use.

let ctx = null;
let muted = false;

try {
  muted = localStorage.getItem('tarjimon-muted') === '1';
} catch {
  /* ignore */
}

function audioContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, duration, type = 'sine', volume = 0.12) {
  if (muted) return;
  const c = audioContext();
  if (!c) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  const t0 = c.currentTime + start;
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start(t0);
  osc.stop(t0 + duration + 0.05);
}

export function playClick() {
  tone(620, 0, 0.08, 'triangle', 0.07);
}

export function playFlip() {
  tone(440, 0, 0.07, 'sine', 0.06);
}

export function playCorrect() {
  tone(660, 0, 0.12, 'sine', 0.12);
  tone(880, 0.12, 0.2, 'sine', 0.12);
}

export function playWrong() {
  tone(220, 0, 0.22, 'sawtooth', 0.08);
  tone(155, 0.22, 0.25, 'sawtooth', 0.06);
}

export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.13, 0.24, 'triangle', 0.11));
}

export function playTick() {
  tone(900, 0, 0.05, 'square', 0.04);
}

export function isMuted() {
  return muted;
}

export function setMuted(value) {
  muted = value;
  try {
    localStorage.setItem('tarjimon-muted', value ? '1' : '0');
  } catch {
    /* ignore */
  }
}
