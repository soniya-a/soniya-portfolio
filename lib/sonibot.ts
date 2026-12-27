"use client";

export type SoniBotSignal =
  | { type: "heart"; active: boolean }
  | { type: "wink" };

const SONIBOT_EVENT = "soniya-sonibot-signal";

export function emitSoniBotSignal(signal: SoniBotSignal) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<SoniBotSignal>(SONIBOT_EVENT, { detail: signal })
  );
}

export function subscribeSoniBotSignals(
  handler: (signal: SoniBotSignal) => void
) {
  const listener = (e: Event) => {
    const custom = e as CustomEvent<SoniBotSignal>;
    if (custom.detail) handler(custom.detail);
  };
  window.addEventListener(SONIBOT_EVENT, listener);
  return () => window.removeEventListener(SONIBOT_EVENT, listener);
}
