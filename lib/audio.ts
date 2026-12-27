"use client";

/**
 * Crisp Gaming-Grade Tactile Web Audio Synthesizer (Zero external files)
 * Default ON (respects user mute toggle and prefers-reduced-motion).
 * Automatically wakes AudioContext on first user interaction.
 */

const STORAGE_KEY = "soniya-sfx-v2";
const SOUND_EVENT = "soniya-sfx-v2-change";

const BOUNCE_NOTES = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

let audioCtx: AudioContext | null = null;
let lastTickAt = 0;
let userActivated = false;
let unlockBound = false;

function bindUserActivation() {
  if (typeof window === "undefined" || unlockBound) return;
  unlockBound = true;
  const markActive = () => {
    userActivated = true;
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    window.removeEventListener("pointerdown", markActive, true);
    window.removeEventListener("keydown", markActive, true);
    window.removeEventListener("touchstart", markActive, true);
  };
  window.addEventListener("pointerdown", markActive, { capture: true, passive: true });
  window.addEventListener("keydown", markActive, { capture: true, passive: true });
  window.addEventListener("touchstart", markActive, { capture: true, passive: true });
}

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  bindUserActivation();

  const hasBrowserActivation =
    userActivated ||
    (typeof navigator !== "undefined" &&
      Boolean(navigator.userActivation?.hasBeenActive));
  if (!hasBrowserActivation) {
    return null;
  }

  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

export function subscribeSound(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(SOUND_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(SOUND_EVENT, callback);
  };
}

export function setSoundEnabled(next: boolean) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, next ? "true" : "false");
  } catch {
    // Ignore storage blocks
  }
  window.dispatchEvent(new Event(SOUND_EVENT));
  if (next) {
    playSfx("chime", true);
  }
}

export function haptic(ms = 10) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(ms);
    } catch {
      // Ignore vibration blocks
    }
  }
}

export type SfxKind = "tick" | "pop" | "whoosh" | "lock" | "chime" | "bounce";

export function playSfx(kind: SfxKind, force = false) {
  if (!force && !isSoundEnabled()) return;
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const nowMs = performance.now();
  if (kind === "tick" && !force && nowMs - lastTickAt < 40) return;
  if (kind === "tick") lastTickAt = nowMs;

  const ctx = ensureContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (kind === "tick") {
    // Crisp mechanical UI micro-tick
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(1680, now + 0.028);
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.052);
    return;
  }

  if (kind === "pop") {
    // Snappy punchy click-pop
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.065);
    gain.gain.setValueAtTime(0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
    haptic(8);
    return;
  }

  if (kind === "lock") {
    // Satisfying targeting-reticle lock-on click
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    osc1.type = "square";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(520, now);
    osc1.frequency.setValueAtTime(780, now + 0.035);
    osc2.frequency.setValueAtTime(1040, now);
    gain.gain.setValueAtTime(0.032, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400, now);
    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.1);
    osc2.stop(now + 0.1);
    return;
  }

  if (kind === "whoosh") {
    // Fast futuristic swipe whoosh
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.13);
    gain.gain.setValueAtTime(0.065, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.17);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.18);
    return;
  }

  // Energetic crystalline chord chime
  const chord = [523.25, 659.25, 783.99, 1046.5];
  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    const start = now + idx * 0.04;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(0.062, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.45);
  });
  haptic(14);
}

/** Plays an ascending pitch-shifted spring bounce sound when clicking SONIYA J letters! */
export function playBounceNote(letterIndex: number) {
  if (!isSoundEnabled()) return;
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = ensureContext();
  if (!ctx) return;

  const freq = BOUNCE_NOTES[letterIndex % BOUNCE_NOTES.length];
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(freq * 0.82, now);
  osc.frequency.exponentialRampToValueAtTime(freq * 1.18, now + 0.055);
  osc.frequency.exponentialRampToValueAtTime(freq, now + 0.14);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.085, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.3);
  haptic(10);
}

/** Ultra-subtle soft pop for buddy clicks. Respects the existing sound toggle + reduced motion. */
export function playSoftPop() {
  if (!isSoundEnabled()) return;
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = ensureContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(520, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1800, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.026, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.18);
}
