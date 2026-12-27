"use client";

import confetti from "canvas-confetti";

function getThemeColors(): string[] {
  if (typeof document === "undefined") {
    return ["#06B6D4", "#8B5CF6", "#F472B6", "#38BDF8"];
  }

  const theme = document.documentElement.getAttribute("data-theme");
  if (theme === "velvet-rose") {
    return ["#E06041", "#F472B6", "#C026D3", "#FBBF24", "#FAF4F0"];
  }
  if (theme === "midnight-gallery") {
    return ["#22D3EE", "#A78BFA", "#818CF8", "#38BDF8", "#F5F4F0"];
  }
  return ["#06B6D4", "#8B5CF6", "#38BDF8", "#FDA4AF", "#FBBF24"];
}

export function fireClassyConfetti(originEl?: HTMLElement | null) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let origin = { x: 0.5, y: 0.6 };
  if (originEl) {
    const rect = originEl.getBoundingClientRect();
    origin = {
      x: (rect.left + rect.width / 2) / window.innerWidth,
      y: (rect.top + rect.height / 2) / window.innerHeight,
    };
  }

  const colors = getThemeColors();

  confetti({
    particleCount: 44,
    spread: 62,
    startVelocity: 28,
    gravity: 0.9,
    decay: 0.92,
    scalar: 0.85,
    ticks: 160,
    origin,
    colors,
    disableForReducedMotion: true,
    zIndex: 9999,
  });
}
