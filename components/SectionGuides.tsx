"use client";

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { usePortfolio, type ThemeId } from "@/components/providers/PortfolioProvider";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { playSfx } from "@/lib/audio";
import { fireClassyConfetti } from "@/lib/confetti";
import { emitSoniBotSignal } from "@/lib/sonibot";
import { resumeTracks } from "@/data/portfolio";

export type GuideKind = "dragon" | "penguin" | "dolphin";
export type ZoneId =
  | "home"
  | "work"
  | "architecture"
  | "skills"
  | "experience"
  | "achievements"
  | "contact";

/* ------------------------------------------------------------------ */
/* Guides Visibility Store (SSR-safe, persisted in localStorage)      */
/* ------------------------------------------------------------------ */

const GUIDES_STORAGE_KEY = "soniya-guides-enabled";
const GUIDES_EVENT = "soniya-guides-toggle";
const ZONE_EVENT = "soniya-zone-change";

function subscribeGuides(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(GUIDES_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(GUIDES_EVENT, callback);
  };
}

function getGuidesSnapshot(): boolean {
  try {
    return window.localStorage.getItem(GUIDES_STORAGE_KEY) !== "false";
  } catch {
    return true;
  }
}

function getGuidesServerSnapshot(): boolean {
  return true;
}

export function useGuidesEnabled(): boolean {
  return useSyncExternalStore(
    subscribeGuides,
    getGuidesSnapshot,
    getGuidesServerSnapshot
  );
}

export function setGuidesEnabled(next: boolean) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(GUIDES_STORAGE_KEY, next ? "true" : "false");
  } catch {
    // Ignore storage failures in restricted contexts
  }
  window.dispatchEvent(new Event(GUIDES_EVENT));
}

function dispatchActiveZone(zone: ZoneId) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<{ zone: ZoneId }>(ZONE_EVENT, { detail: { zone } })
  );
}

function openSoniBotDrawer() {
  if (typeof window === "undefined") return;
  const trigger = document.querySelector<HTMLButtonElement>(
    'button[aria-label="Open SoniBot assistant"]'
  );
  if (trigger) {
    trigger.click();
  } else {
    emitSoniBotSignal({ type: "wink" });
  }
}

/* ------------------------------------------------------------------ */
/* Zone Registry & Theme-Adaptive Visual Tokens                       */
/* ------------------------------------------------------------------ */

interface ZoneMeta {
  id: ZoneId;
  code: string;
  label: string;
  navLabel: string;
  href: string;
  guide: GuideKind;
  toast?: string;
  actionLabel: string;
  actionTarget?: string;
  isResume?: boolean;
  selectDsp?: boolean;
  rareTag?: string;
  ariaLabel: string;
}

const WAYPOINT_ZONES: ZoneMeta[] = [
  {
    id: "work",
    code: "01",
    label: "WORK",
    navLabel: "Selected Work",
    href: "#work",
    guide: "dragon",
    toast: "ZONE UNLOCKED · SELECTED WORK",
    actionLabel: "Explore Systems →",
    actionTarget: "#architecture",
    ariaLabel: "Dragon guide for Selected Work — click for spin-dash boost and guide menu",
  },
  {
    id: "architecture",
    code: "02",
    label: "SYSTEMS",
    navLabel: "System Design",
    href: "#architecture",
    guide: "dragon",
    toast: "ZONE UNLOCKED · SYSTEMS ARCHITECTURE",
    actionLabel: "See Tech Stack →",
    actionTarget: "#skills",
    ariaLabel: "Dragon guide for System Architecture — click for spin-dash boost and guide menu",
  },
  {
    id: "skills",
    code: "03",
    label: "TOOLKIT",
    navLabel: "Toolkit & DSP",
    href: "#skills",
    guide: "penguin",
    toast: "GUIDE SWITCH · PENGUIN ONLINE",
    actionLabel: "See Tech Stack →",
    actionTarget: "#toolkit-matrix",
    selectDsp: true,
    ariaLabel: "Penguin guide for Toolkit and Audio DSP — click for spin-dash boost and guide menu",
  },
  {
    id: "experience",
    code: "04",
    label: "EXPERIENCE",
    navLabel: "Experience",
    href: "#experience",
    guide: "dolphin",
    toast: "RARE GUIDE · DOLPHIN ONLINE",
    actionLabel: "View Resume →",
    isResume: true,
    rareTag: "Rare",
    ariaLabel: "Rare Dolphin guide for Experience — click for spin-dash boost and resume shortcut",
  },
  {
    id: "achievements",
    code: "05",
    label: "CREDENTIALS",
    navLabel: "Credentials",
    href: "#achievements",
    guide: "dolphin",
    toast: "ZONE UNLOCKED · CREDENTIALS",
    actionLabel: "View Resume →",
    isResume: true,
    rareTag: "Rare",
    ariaLabel: "Rare Dolphin guide for Credentials — click for spin-dash boost and resume shortcut",
  },
  {
    id: "contact",
    code: "06",
    label: "CONTACT",
    navLabel: "Say Hi",
    href: "#contact",
    guide: "dolphin",
    toast: "FINAL ZONE · OPEN TO CONNECT",
    actionLabel: "View Resume →",
    isResume: true,
    rareTag: "Rare",
    ariaLabel: "Rare Dolphin guide for Contact — click for spin-dash boost and resume shortcut",
  },
];

const HOME_ZONE: ZoneMeta = {
  id: "home",
  code: "00",
  label: "HOME",
  navLabel: "Intro",
  href: "#top",
  guide: "dragon",
  actionLabel: "Explore Systems →",
  actionTarget: "#architecture",
  ariaLabel: "Dragon guide — click for spin-dash boost and quick navigation",
};

const ALL_ZONES: Record<ZoneId, ZoneMeta> = {
  home: HOME_ZONE,
  work: WAYPOINT_ZONES[0],
  architecture: WAYPOINT_ZONES[1],
  skills: WAYPOINT_ZONES[2],
  experience: WAYPOINT_ZONES[3],
  achievements: WAYPOINT_ZONES[4],
  contact: WAYPOINT_ZONES[5],
};

const GUIDE_GLOW_DARK: Record<GuideKind, string> = {
  dragon:
    "radial-gradient(circle, rgba(139, 92, 246, 0.56) 0%, rgba(34, 211, 238, 0.36) 52%, transparent 74%)",
  penguin:
    "radial-gradient(circle, rgba(59, 130, 246, 0.54) 0%, rgba(168, 85, 247, 0.38) 52%, transparent 74%)",
  dolphin:
    "radial-gradient(circle, rgba(34, 211, 238, 0.58) 0%, rgba(99, 102, 241, 0.40) 54%, transparent 76%)",
};

const GUIDE_GLOW_LIGHT: Record<GuideKind, string> = {
  dragon:
    "radial-gradient(circle, rgba(196, 181, 253, 0.34) 0%, rgba(186, 230, 253, 0.28) 52%, transparent 74%)",
  penguin:
    "radial-gradient(circle, rgba(191, 219, 254, 0.34) 0%, rgba(221, 214, 254, 0.28) 52%, transparent 74%)",
  dolphin:
    "radial-gradient(circle, rgba(165, 243, 252, 0.38) 0%, rgba(199, 210, 254, 0.28) 54%, transparent 76%)",
};

const GUIDE_GLOW_ROSE: Record<GuideKind, string> = {
  dragon:
    "radial-gradient(circle, rgba(253, 186, 152, 0.34) 0%, rgba(216, 180, 254, 0.26) 54%, transparent 74%)",
  penguin:
    "radial-gradient(circle, rgba(216, 180, 254, 0.32) 0%, rgba(251, 207, 232, 0.28) 54%, transparent 74%)",
  dolphin:
    "radial-gradient(circle, rgba(186, 230, 253, 0.34) 0%, rgba(253, 186, 152, 0.24) 56%, transparent 76%)",
};

interface ThemeVisuals {
  isLight: boolean;
  pillBg: string;
  pillBorder: string;
  pillShadow: string;
  toastBg: string;
  toastBorder: string;
  toastShadow: string;
  bracketColor: string;
  bracketGlow: string;
  trailPrimary: string;
  trailSecondary: string;
  sparkPalette: string[];
  ringAccent: string;
  rareBadgeClass: string;
  dropShadowIdle: string;
  dropShadowActive: string;
}

function getThemeVisuals(theme: ThemeId, guide: GuideKind): ThemeVisuals {
  if (theme === "warm-editorial") {
    return {
      isLight: true,
      pillBg: "rgba(255, 252, 248, 0.90)",
      pillBorder:
        guide === "dolphin"
          ? "rgba(14, 116, 144, 0.26)"
          : "rgba(124, 58, 237, 0.20)",
      pillShadow:
        "0 8px 24px -10px rgba(90, 78, 66, 0.16), 0 0 0 1px rgba(255, 255, 255, 0.72) inset",
      toastBg: "rgba(255, 252, 248, 0.92)",
      toastBorder: "rgba(14, 116, 144, 0.24)",
      toastShadow:
        "0 10px 26px -12px rgba(90, 78, 66, 0.18), 0 0 0 1px rgba(255,255,255,0.85) inset",
      bracketColor: "rgba(14, 116, 144, 0.62)",
      bracketGlow: "0 0 8px rgba(186, 230, 253, 0.65)",
      trailPrimary: "rgba(125, 211, 252, 0.42)",
      trailSecondary: "rgba(196, 181, 253, 0.36)",
      sparkPalette: ["#0E7490", "#7C3AED", "#38BDF8", "#F472B6"],
      ringAccent: "rgba(14, 116, 144, 0.38)",
      rareBadgeClass:
        "bg-sky-500/12 text-cyan-800 border border-sky-600/20",
      dropShadowIdle: "drop-shadow(0 4px 10px rgba(84, 72, 62, 0.14))",
      dropShadowActive:
        "drop-shadow(0 6px 14px rgba(14, 116, 144, 0.22)) drop-shadow(0 0 8px rgba(196, 181, 253, 0.34))",
    };
  }

  if (theme === "velvet-rose") {
    return {
      isLight: true,
      pillBg: "rgba(255, 250, 246, 0.90)",
      pillBorder: "rgba(192, 86, 62, 0.24)",
      pillShadow:
        "0 8px 24px -10px rgba(102, 72, 66, 0.16), 0 0 0 1px rgba(255, 255, 255, 0.72) inset",
      toastBg: "rgba(255, 250, 246, 0.92)",
      toastBorder: "rgba(192, 86, 62, 0.24)",
      toastShadow:
        "0 10px 26px -12px rgba(102, 72, 66, 0.18), 0 0 0 1px rgba(255,255,255,0.85) inset",
      bracketColor: "rgba(192, 86, 62, 0.62)",
      bracketGlow: "0 0 8px rgba(253, 186, 152, 0.55)",
      trailPrimary: "rgba(253, 186, 152, 0.44)",
      trailSecondary: "rgba(216, 180, 254, 0.36)",
      sparkPalette: ["#C0563E", "#A855F7", "#FB923C", "#F472B6"],
      ringAccent: "rgba(192, 86, 62, 0.38)",
      rareBadgeClass:
        "bg-rose-500/12 text-rose-900 border border-rose-700/20",
      dropShadowIdle: "drop-shadow(0 4px 10px rgba(92, 66, 60, 0.14))",
      dropShadowActive:
        "drop-shadow(0 6px 14px rgba(192, 86, 62, 0.22)) drop-shadow(0 0 8px rgba(216, 180, 254, 0.32))",
    };
  }

  // midnight-gallery: vivid electric cyan / violet neon
  return {
    isLight: false,
    pillBg: "rgba(9, 9, 16, 0.86)",
    pillBorder:
      guide === "dolphin"
        ? "rgba(34, 211, 238, 0.45)"
        : "rgba(139, 92, 246, 0.42)",
    pillShadow:
      guide === "dolphin"
        ? "0 12px 30px -10px rgba(34, 211, 238, 0.38), 0 0 18px -6px rgba(99, 102, 241, 0.42)"
        : "0 12px 30px -10px rgba(139, 92, 246, 0.38), 0 0 18px -6px rgba(34, 211, 238, 0.32)",
    toastBg: "rgba(8, 10, 18, 0.90)",
    toastBorder: "rgba(34, 211, 238, 0.48)",
    toastShadow:
      "0 14px 38px -10px rgba(34, 211, 238, 0.36), 0 0 22px -6px rgba(139, 92, 246, 0.45)",
    bracketColor: "rgba(34, 211, 238, 0.88)",
    bracketGlow: "0 0 10px rgba(34, 211, 238, 0.72)",
    trailPrimary:
      guide === "penguin"
        ? "rgba(59, 130, 246, 0.62)"
        : "rgba(34, 211, 238, 0.65)",
    trailSecondary: "rgba(168, 85, 247, 0.52)",
    sparkPalette: ["#22D3EE", "#A855F7", "#67E8F9", "#C4B5FD"],
    ringAccent:
      guide === "dolphin"
        ? "rgba(56, 189, 248, 0.72)"
        : "rgba(167, 139, 250, 0.68)",
    rareBadgeClass:
      "bg-gradient-to-r from-cyan-400/25 to-violet-500/25 text-cyan-300 border border-cyan-400/30",
    dropShadowIdle: "drop-shadow(0 6px 14px rgba(10, 12, 32, 0.48))",
    dropShadowActive:
      "drop-shadow(0 8px 20px rgba(139, 92, 246, 0.52)) drop-shadow(0 0 12px rgba(34, 211, 238, 0.48))",
  };
}

function getGuideGlow(theme: ThemeId, guide: GuideKind): string {
  if (theme === "warm-editorial") return GUIDE_GLOW_LIGHT[guide];
  if (theme === "velvet-rose") return GUIDE_GLOW_ROSE[guide];
  return GUIDE_GLOW_DARK[guide];
}

/* ------------------------------------------------------------------ */
/* Companion 1: Cyber Dragon (Flapping Wings, Laptop, Code Sparks)    */
/* ------------------------------------------------------------------ */

function DragonGuideArt({
  blinking,
  energized,
  reduced,
  idleFilter,
  activeFilter,
}: {
  blinking: boolean;
  energized: boolean;
  reduced: boolean;
  idleFilter: string;
  activeFilter: string;
}) {
  const uid = useId().replace(/:/g, "");
  const flapDur = energized ? 0.52 : 1.35;
  const tapDur = energized ? 0.19 : 0.36;

  return (
    <svg
      viewBox="0 0 112 94"
      fill="none"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
      style={{
        filter: energized ? activeFilter : idleFilter,
        transition: "filter 0.25s ease",
      }}
    >
      <defs>
        <radialGradient id={`${uid}-base`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.44" />
          <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#09090F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-wingL`} x1="38" y1="54" x2="6" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#4F46E5" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${uid}-wingR`} x1="74" y1="54" x2="106" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.92" />
          <stop offset="60%" stopColor="#4F46E5" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${uid}-body`} x1="30" y1="16" x2="82" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A855F7" />
          <stop offset="50%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#3B0764" />
        </linearGradient>
        <linearGradient id={`${uid}-horn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5F3FF" />
          <stop offset="55%" stopColor="#DDD6FE" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
        <linearGradient id={`${uid}-belly`} x1="56" y1="50" x2="56" y2="74" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5F3FC" />
          <stop offset="55%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0E7490" />
        </linearGradient>
        <linearGradient id={`${uid}-glasses`} x1="31" y1="26" x2="81" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFEFF" />
          <stop offset="50%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#C4B5FD" />
        </linearGradient>
        <linearGradient id={`${uid}-laptop`} x1="38" y1="58" x2="74" y2="83" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E2E8F0" />
          <stop offset="60%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <radialGradient id={`${uid}-screenGlow`} cx="50%" cy="65%" r="55%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ambient underglow */}
      <ellipse cx="56" cy="85.5" rx="35" ry="5.5" fill={`url(#${uid}-base)`} />

      {/* Articulated Left Cyber Dragon Wing (Flap Hover) */}
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "39px 53px" }}
        animate={
          reduced
            ? undefined
            : { rotate: energized ? [-24, 16, -24] : [-14, 10, -14] }
        }
        transition={
          reduced
            ? undefined
            : { duration: flapDur, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <path
          d="M 39 54 C 26 42, 16 28, 7 25 C 9 34, 10 41, 14 48 C 19 46, 22 49, 24 54 C 28 52, 33 54, 39 58 Z"
          fill={`url(#${uid}-wingL)`}
          stroke="#67E8F9"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M 37 54 L 15 35" stroke="#A5F3FC" strokeWidth="0.9" strokeOpacity="0.65" strokeLinecap="round" />
        <path d="M 34 55 L 18 46" stroke="#C4B5FD" strokeWidth="0.8" strokeOpacity="0.6" strokeLinecap="round" />
      </motion.g>

      {/* Articulated Right Cyber Dragon Wing (Flap Hover) */}
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "73px 53px" }}
        animate={
          reduced
            ? undefined
            : { rotate: energized ? [24, -16, 24] : [14, -10, 14] }
        }
        transition={
          reduced
            ? undefined
            : { duration: flapDur, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <path
          d="M 73 54 C 86 42, 96 28, 105 25 C 103 34, 102 41, 98 48 C 93 46, 90 49, 88 54 C 84 52, 79 54, 73 58 Z"
          fill={`url(#${uid}-wingR)`}
          stroke="#67E8F9"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path d="M 75 54 L 97 35" stroke="#A5F3FC" strokeWidth="0.9" strokeOpacity="0.65" strokeLinecap="round" />
        <path d="M 78 55 L 94 46" stroke="#C4B5FD" strokeWidth="0.8" strokeOpacity="0.6" strokeLinecap="round" />
      </motion.g>

      {/* Rising Tiny Cyan / Violet Code Sparks from Laptop */}
      {!reduced &&
        [
          { x: 43, y: 60, color: "#22D3EE", drift: -6, delay: 0, dur: 1.5 },
          { x: 52, y: 58, color: "#C084FC", drift: 2, delay: 0.45, dur: 1.7 },
          { x: 63, y: 59, color: "#67E8F9", drift: 7, delay: 0.9, dur: 1.45 },
          { x: 57, y: 60, color: "#A78BFA", drift: -3, delay: 1.25, dur: 1.6 },
        ].map((sp, i) => (
          <motion.circle
            key={i}
            cx={sp.x}
            cy={sp.y}
            r={energized ? 1.8 : 1.35}
            fill={sp.color}
            animate={{
              y: [0, energized ? -22 : -14],
              x: [0, sp.drift],
              opacity: [0, 1, 0],
              scale: [0.5, 1.2, 0.3],
            }}
            transition={{
              duration: energized ? sp.dur * 0.65 : sp.dur,
              repeat: Infinity,
              delay: sp.delay,
              ease: "easeOut",
            }}
          />
        ))}

      {/* Twinkling cyber star sparkles */}
      <motion.path
        d="M 20 18 L 21.3 21 L 24.3 22.3 L 21.3 23.6 L 20 26.6 L 18.7 23.6 L 15.7 22.3 L 18.7 21 Z"
        fill="#22D3EE"
        animate={reduced ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.9, 1.18, 0.9] }}
        transition={reduced ? undefined : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
      <motion.path
        d="M 92 22 L 93 24.2 L 95.2 25.2 L 93 26.2 L 92 28.4 L 91 26.2 L 88.8 25.2 L 91 24.2 Z"
        fill="#A78BFA"
        animate={reduced ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.85, 1.16, 0.85] }}
        transition={reduced ? undefined : { duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />

      {/* Segmented Curved Horns */}
      <path
        d="M 39 23 C 34 16, 29 10, 30 5 C 35 8, 40 13, 45 19 Z"
        fill={`url(#${uid}-horn)`}
        stroke="#4C1D95"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path d="M 32.5 11.5 Q 35.5 10.5 38 12" stroke="#7C3AED" strokeWidth="0.85" strokeOpacity="0.45" strokeLinecap="round" />
      <path d="M 35.5 16 Q 39 14.5 41.5 16.5" stroke="#7C3AED" strokeWidth="0.85" strokeOpacity="0.45" strokeLinecap="round" />

      <path
        d="M 73 23 C 78 16, 83 10, 82 5 C 77 8, 72 13, 67 19 Z"
        fill={`url(#${uid}-horn)`}
        stroke="#4C1D95"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path d="M 79.5 11.5 Q 76.5 10.5 74 12" stroke="#7C3AED" strokeWidth="0.85" strokeOpacity="0.45" strokeLinecap="round" />
      <path d="M 76.5 16 Q 73 14.5 70.5 16.5" stroke="#7C3AED" strokeWidth="0.85" strokeOpacity="0.45" strokeLinecap="round" />

      {/* Center Crown Spikes */}
      <path d="M 52.5 18 L 56 9.5 L 59.5 18 Z" fill={`url(#${uid}-horn)`} stroke="#4C1D95" strokeWidth="0.7" strokeLinejoin="round" />
      <path d="M 53.5 21.5 L 56 15.5 L 58.5 21.5 Z" fill="#67E8F9" opacity="0.85" />

      {/* Ear Fins */}
      <path d="M 31 32 L 21 28 L 26 39 Z" fill={`url(#${uid}-body)`} stroke="#2E1065" strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M 29 33 L 23.8 30.8 L 26.8 37 Z" fill="#22D3EE" opacity="0.58" />
      <path d="M 81 32 L 91 28 L 86 39 Z" fill={`url(#${uid}-body)`} stroke="#2E1065" strokeWidth="0.8" strokeLinejoin="round" />
      <path d="M 83 33 L 88.2 30.8 L 85.2 37 Z" fill="#22D3EE" opacity="0.58" />

      {/* Seated Torso & Cyan Belly Plate */}
      <ellipse cx="56" cy="61" rx="18" ry="15" fill={`url(#${uid}-body)`} stroke="#2E1065" strokeWidth="0.9" />
      <ellipse cx="56" cy="62" rx="10.5" ry="11.5" fill={`url(#${uid}-belly)`} />
      <path d="M 48 58 Q 56 60 64 58" stroke="#0E7490" strokeWidth="0.9" strokeOpacity="0.45" strokeLinecap="round" />
      <path d="M 47.5 63 Q 56 65 64.5 63" stroke="#0E7490" strokeWidth="0.9" strokeOpacity="0.45" strokeLinecap="round" />

      {/* Laptop Screen Glow Reflection */}
      <ellipse cx="56" cy="56" rx="19" ry="11" fill={`url(#${uid}-screenGlow)`} />

      {/* Dragon Head */}
      <path
        d="M 30 37 C 30 23, 41 17, 56 17 C 71 17, 82 23, 82 37 C 82 49, 72 55, 56 55 C 40 55, 30 49, 30 37 Z"
        fill={`url(#${uid}-body)`}
        stroke="#2E1065"
        strokeWidth="0.95"
      />
      <path d="M 36 23.5 Q 56 17.5 76 23.5" stroke="#DDD6FE" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />

      {/* Cheeks */}
      <ellipse cx="37.5" cy="43.5" rx="3.8" ry="2.2" fill="#22D3EE" opacity="0.28" />
      <ellipse cx="74.5" cy="43.5" rx="3.8" ry="2.2" fill="#22D3EE" opacity="0.28" />

      {/* Expressive Eyes with Blink */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={{ scaleY: blinking ? 0.12 : 1 }}
        transition={{ duration: 0.09 }}
      >
        <circle cx="44.5" cy="34.8" r="5" fill="#090D1E" />
        <path d="M 41 36.2 A 4.1 4.1 0 0 0 48 36.2" stroke="#22D3EE" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="42.8" cy="32.8" r="1.75" fill="#ECFEFF" />
        <circle cx="46.4" cy="36.4" r="0.85" fill="#67E8F9" />

        <circle cx="67.5" cy="34.8" r="5" fill="#090D1E" />
        <path d="M 64 36.2 A 4.1 4.1 0 0 0 71 36.2" stroke="#22D3EE" strokeWidth="1.4" strokeLinecap="round" />
        <circle cx="65.8" cy="32.8" r="1.75" fill="#ECFEFF" />
        <circle cx="69.4" cy="36.4" r="0.85" fill="#67E8F9" />
      </motion.g>

      {/* Snout & Smile */}
      <ellipse cx="52.6" cy="42.6" rx="1.15" ry="0.9" fill="#2E1065" />
      <ellipse cx="59.4" cy="42.6" rx="1.15" ry="0.9" fill="#2E1065" />
      <path d="M 49.5 47.4 Q 56 52.2 62.5 47.4" stroke="#0F0726" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 52.2 49.4 Q 56 51.6 59.8 49.4" stroke="#67E8F9" strokeWidth="1.1" strokeOpacity="0.6" strokeLinecap="round" />

      {/* Cyber Glasses */}
      <g>
        <rect x="32" y="26.5" width="21" height="15.5" rx="4.6" fill="rgba(34, 211, 238, 0.1)" stroke={`url(#${uid}-glasses)`} strokeWidth="2.2" />
        <rect x="59" y="26.5" width="21" height="15.5" rx="4.6" fill="rgba(34, 211, 238, 0.1)" stroke={`url(#${uid}-glasses)`} strokeWidth="2.2" />
        <path d="M 53 33.5 Q 56 31.4 59 33.5" stroke={`url(#${uid}-glasses)`} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 35 38 L 40.5 29" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
        <path d="M 62 38 L 67.5 29" stroke="#FFFFFF" strokeWidth="1.1" strokeOpacity="0.45" strokeLinecap="round" />
      </g>

      {/* Mini Cyber Laptop */}
      <g>
        <motion.path
          d="M 42 61.5 L 70 61.5"
          stroke="#22D3EE"
          strokeWidth={energized ? 3.2 : 2.4}
          strokeLinecap="round"
          animate={reduced ? undefined : { opacity: energized ? [0.75, 1, 0.75] : [0.45, 0.95, 0.45] }}
          transition={reduced ? undefined : { duration: energized ? 0.55 : 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <rect x="33" y="79" width="46" height="3.8" rx="1.9" fill="#64748B" stroke="#1E293B" strokeWidth="0.7" />
        <rect x="40" y="80.3" width="32" height="1.1" rx="0.55" fill="#22D3EE" opacity="0.72" />
        <rect x="37.5" y="62" width="37" height="17.5" rx="3" fill={`url(#${uid}-laptop)`} stroke="#334155" strokeWidth="0.9" />
        <rect x="39" y="63.3" width="34" height="1.4" rx="0.7" fill="#FFFFFF" opacity="0.45" />
        <polygon points="56,67.5 59,69.3 59,72.7 56,74.5 53,72.7 53,69.3" fill="#0F172A" stroke="#22D3EE" strokeWidth="1.1" />
        <circle cx="56" cy="71" r="1.2" fill="#A855F7" />
      </g>

      {/* Paw-Typing Animation */}
      <motion.g
        animate={reduced ? undefined : { y: energized ? [0, -3.4, 0] : [0, -2.3, 0] }}
        transition={reduced ? undefined : { duration: tapDur, repeat: Infinity, ease: "easeInOut" }}
      >
        <ellipse cx="41.5" cy="65.5" rx="5.2" ry="3.6" fill="#9333EA" stroke="#2E1065" strokeWidth="0.8" />
        <circle cx="38.8" cy="67.5" r="1.05" fill="#A5F3FC" />
        <circle cx="41.5" cy="68.1" r="1.05" fill="#A5F3FC" />
        <circle cx="44.2" cy="67.5" r="1.05" fill="#A5F3FC" />
      </motion.g>

      <motion.g
        animate={reduced ? undefined : { y: energized ? [0, -3.4, 0] : [0, -2.3, 0] }}
        transition={reduced ? undefined : { duration: tapDur, repeat: Infinity, ease: "easeInOut", delay: tapDur / 2 }}
      >
        <ellipse cx="70.5" cy="65.5" rx="5.2" ry="3.6" fill="#9333EA" stroke="#2E1065" strokeWidth="0.8" />
        <circle cx="67.8" cy="67.5" r="1.05" fill="#A5F3FC" />
        <circle cx="70.5" cy="68.1" r="1.05" fill="#A5F3FC" />
        <circle cx="73.2" cy="67.5" r="1.05" fill="#A5F3FC" />
      </motion.g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Companion 2: Cyber Penguin (Beat-Drop Headphones, EQ, Phone Pulse) */
/* ------------------------------------------------------------------ */

function PenguinGuideArt({
  blinking,
  energized,
  reduced,
  idleFilter,
  activeFilter,
}: {
  blinking: boolean;
  energized: boolean;
  reduced: boolean;
  idleFilter: string;
  activeFilter: string;
}) {
  const uid = useId().replace(/:/g, "");
  const beatDur = energized ? 0.58 : 1.3;

  return (
    <svg
      viewBox="0 0 112 94"
      fill="none"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
      style={{
        filter: energized ? activeFilter : idleFilter,
        transition: "filter 0.25s ease",
      }}
    >
      <defs>
        <radialGradient id={`${uid}-base`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.44" />
          <stop offset="55%" stopColor="#3B82F6" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#09090F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-plumage`} x1="32" y1="16" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="45%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#0B1228" />
        </linearGradient>
        <linearGradient id={`${uid}-face`} x1="56" y1="24" x2="56" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="65%" stopColor="#E0E7FF" />
          <stop offset="100%" stopColor="#C7D2FE" />
        </linearGradient>
        <linearGradient id={`${uid}-band`} x1="28" y1="12" x2="84" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4B5FD" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id={`${uid}-beak`} x1="56" y1="38" x2="56" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-screen`} x1="40" y1="64" x2="72" y2="78" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#082F49" />
          <stop offset="50%" stopColor="#1E1B4B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <radialGradient id={`${uid}-phoneGlow`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#8B5CF6" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#09090F" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="56" cy="85.5" rx="33" ry="5.5" fill={`url(#${uid}-base)`} />

      {/* Left Floating Audio Equalizer Bar */}
      <g aria-hidden="true">
        {[
          { x: 10, h: 9, baseY: 32, color: "#38BDF8", dur: 0.62, delay: 0.1 },
          { x: 13.8, h: 14, baseY: 32, color: "#A855F7", dur: 0.54, delay: 0 },
          { x: 17.6, h: 10, baseY: 32, color: "#22D3EE", dur: 0.68, delay: 0.22 },
        ].map((bar, idx) => (
          <motion.rect
            key={idx}
            x={bar.x}
            y={bar.baseY - bar.h}
            width="2.4"
            height={bar.h}
            rx="1.2"
            fill={bar.color}
            style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
            animate={
              reduced
                ? { opacity: 0.85 }
                : { scaleY: energized ? [0.28, 1.35, 0.4, 1.2, 0.28] : [0.35, 1.05, 0.5, 0.95, 0.35] }
            }
            transition={
              reduced
                ? undefined
                : { duration: energized ? bar.dur * 0.65 : bar.dur, repeat: Infinity, ease: "easeInOut", delay: bar.delay }
            }
          />
        ))}
      </g>

      {/* Right Floating Soundwave Equalizer Bar */}
      <g aria-hidden="true">
        {[
          { x: 90, h: 9, baseY: 28, color: "#22D3EE", dur: 0.72, delay: 0 },
          { x: 93.8, h: 14, baseY: 28, color: "#38BDF8", dur: 0.58, delay: 0.14 },
          { x: 97.6, h: 11, baseY: 28, color: "#A855F7", dur: 0.74, delay: 0.28 },
          { x: 101.4, h: 7.5, baseY: 28, color: "#C084FC", dur: 0.64, delay: 0.1 },
        ].map((bar, idx) => (
          <motion.rect
            key={idx}
            x={bar.x}
            y={bar.baseY - bar.h}
            width="2.4"
            height={bar.h}
            rx="1.2"
            fill={bar.color}
            style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
            animate={
              reduced
                ? { opacity: 0.85 }
                : { scaleY: energized ? [0.25, 1.35, 0.38, 1.15, 0.25] : [0.35, 1.05, 0.5, 0.95, 0.35], opacity: [0.7, 1, 0.75, 1, 0.7] }
            }
            transition={
              reduced
                ? undefined
                : { duration: energized ? bar.dur * 0.65 : bar.dur, repeat: Infinity, ease: "easeInOut", delay: bar.delay }
            }
          />
        ))}
      </g>

      {/* Torso & Belly */}
      <ellipse cx="56" cy="63" rx="22" ry="18.5" fill={`url(#${uid}-plumage)`} stroke="#0F172A" strokeWidth="0.9" />
      <ellipse cx="56" cy="65" rx="13.5" ry="13.5" fill={`url(#${uid}-face)`} />

      {/* Beat-Drop Head Bob + Over-Ear Headphones */}
      <motion.g
        style={{ transformBox: "view-box", transformOrigin: "56px 45px" }}
        animate={
          reduced
            ? undefined
            : {
                y: energized ? [0, 2.2, -3.4, 0.6, 0] : [0, -2.4, 0.5, -1.6, 0],
                rotate: energized ? [-4, 4, -4] : [-2, 2, -2],
              }
        }
        transition={
          reduced
            ? undefined
            : {
                y: { duration: beatDur, repeat: Infinity, ease: "easeInOut" },
                rotate: { duration: beatDur * 2, repeat: Infinity, ease: "easeInOut" },
              }
        }
      >
        <path d="M 29.5 38 C 29.5 16, 40.5 9.5, 56 9.5 C 71.5 9.5, 82.5 16, 82.5 38" stroke={`url(#${uid}-band)`} strokeWidth="4.8" strokeLinecap="round" />
        <path d="M 39 14.5 Q 56 8.5 73 14.5" stroke="#E9D5FF" strokeWidth="1.2" strokeOpacity="0.65" strokeLinecap="round" />
        <path d="M 52.5 17.5 C 52 13, 54.5 12, 56 16 C 58 11.5, 60.5 13, 59.5 18 Z" fill="#1E3A8A" stroke="#60A5FA" strokeWidth="0.6" />

        <ellipse cx="56" cy="36" rx="22.5" ry="19.5" fill={`url(#${uid}-plumage)`} stroke="#0F172A" strokeWidth="0.9" />
        <path d="M 39 21.5 Q 56 15.5 73 21.5" stroke="#93C5FD" strokeWidth="1.2" strokeOpacity="0.55" strokeLinecap="round" />
        <path d="M 37.5 35.5 C 37.5 25.5, 48 23.5, 56 29 C 64 23.5, 74.5 25.5, 74.5 35.5 C 74.5 45.5, 66 51.5, 56 51.5 C 46 51.5, 37.5 45.5, 37.5 35.5 Z" fill={`url(#${uid}-face)`} />

        <ellipse cx="41.5" cy="41.5" rx="3.2" ry="1.9" fill="#C084FC" opacity="0.38" />
        <ellipse cx="70.5" cy="41.5" rx="3.2" ry="1.9" fill="#C084FC" opacity="0.38" />

        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={{ scaleY: blinking ? 0.12 : 1 }}
          transition={{ duration: 0.09 }}
        >
          <circle cx="46.5" cy="36" r="4.3" fill="#0B1120" />
          <path d="M 43.5 37.3 A 3.4 3.4 0 0 0 49.5 37.3" stroke="#38BDF8" strokeWidth="1.25" strokeLinecap="round" />
          <circle cx="45" cy="34.2" r="1.5" fill="#FFFFFF" />
          <circle cx="48" cy="37.4" r="0.7" fill="#A5F3FC" />

          <circle cx="65.5" cy="36" r="4.3" fill="#0B1120" />
          <path d="M 62.5 37.3 A 3.4 3.4 0 0 0 68.5 37.3" stroke="#38BDF8" strokeWidth="1.25" strokeLinecap="round" />
          <circle cx="64" cy="34.2" r="1.5" fill="#FFFFFF" />
          <circle cx="67" cy="37.4" r="0.7" fill="#A5F3FC" />
        </motion.g>

        <path d="M 51.2 41.2 Q 56 38.6 60.8 41.2 Q 56 46.8 51.2 41.2 Z" fill={`url(#${uid}-beak)`} stroke="#B45309" strokeWidth="0.7" strokeLinejoin="round" />
        <path d="M 53 42.2 Q 56 45.2 59 42.2" stroke="#9A3412" strokeWidth="1.1" strokeLinecap="round" />

        {/* Glowing Over-Ear Cups */}
        <g>
          <rect x="30" y="29" width="4.5" height="17" rx="2.25" fill="#1E1B4B" />
          <rect x="23.5" y="28" width="8.5" height="19" rx="4.25" fill="#2E1065" stroke="#8B5CF6" strokeWidth="1.2" />
          <motion.ellipse
            cx="27.2"
            cy="37.5"
            rx="2.3"
            ry="6"
            stroke="#22D3EE"
            strokeWidth="1.6"
            animate={reduced ? undefined : { opacity: energized ? [0.65, 1, 0.65] : [0.55, 1, 0.55] }}
            transition={reduced ? undefined : { duration: beatDur, repeat: Infinity, ease: "easeInOut" }}
          />
          <rect x="77.5" y="29" width="4.5" height="17" rx="2.25" fill="#1E1B4B" />
          <rect x="80" y="28" width="8.5" height="19" rx="4.25" fill="#2E1065" stroke="#8B5CF6" strokeWidth="1.2" />
          <motion.ellipse
            cx="84.8"
            cy="37.5"
            rx="2.3"
            ry="6"
            stroke="#22D3EE"
            strokeWidth="1.6"
            animate={reduced ? undefined : { opacity: energized ? [0.65, 1, 0.65] : [0.55, 1, 0.55] }}
            transition={reduced ? undefined : { duration: beatDur, repeat: Infinity, ease: "easeInOut", delay: 0.16 }}
          />
        </g>
      </motion.g>

      {/* Flippers Holding Glowing Pulsing Mini Smartphone */}
      <g>
        <path d="M 34 57 C 28 62, 28 72, 37 74 C 40 74.5, 41 70, 39 67 Z" fill={`url(#${uid}-plumage)`} stroke="#0F172A" strokeWidth="0.8" />
        <path d="M 78 57 C 84 62, 84 72, 75 74 C 72 74.5, 71 70, 73 67 Z" fill={`url(#${uid}-plumage)`} stroke="#0F172A" strokeWidth="0.8" />

        {/* Pulsing Phone Halo */}
        <motion.ellipse
          cx="56"
          cy="72.5"
          rx="23"
          ry="11"
          fill={`url(#${uid}-phoneGlow)`}
          animate={reduced ? undefined : { opacity: energized ? [0.55, 1, 0.55] : [0.25, 0.72, 0.25], scale: [0.95, 1.08, 0.95] }}
          transition={reduced ? undefined : { duration: beatDur * 1.1, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />

        <rect x="37.5" y="63" width="37" height="19" rx="4.2" fill="#0F172A" stroke="#818CF8" strokeWidth="1.2" />
        <rect x="40.8" y="65.3" width="30.4" height="14.4" rx="2.4" fill={`url(#${uid}-screen)`} />
        <motion.path
          d="M 43.5 73 Q 47 67.5, 50.5 73 T 57.5 72 T 64.5 73 L 68.5 70.5"
          stroke="#22D3EE"
          strokeWidth="1.5"
          strokeLinecap="round"
          animate={reduced ? undefined : { opacity: [0.55, 1, 0.55] }}
          transition={reduced ? undefined : { duration: beatDur, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.circle
          cx="46.5"
          cy="69"
          r="1.35"
          fill="#A855F7"
          animate={reduced ? undefined : { scale: [0.8, 1.35, 0.8] }}
          transition={reduced ? undefined : { duration: beatDur, repeat: Infinity }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />
        <motion.circle
          cx="66"
          cy="76"
          r="1.2"
          fill="#38BDF8"
          animate={reduced ? undefined : { scale: [0.8, 1.35, 0.8] }}
          transition={reduced ? undefined : { duration: beatDur, repeat: Infinity, delay: 0.25 }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        />

        <ellipse cx="37.5" cy="72" rx="3.4" ry="2.4" fill="#2563EB" stroke="#0F172A" strokeWidth="0.7" />
        <ellipse cx="74.5" cy="72" rx="3.4" ry="2.4" fill="#2563EB" stroke="#0F172A" strokeWidth="0.7" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Companion 3: Cyber Dolphin [Rare] (Curved Glide + Holo Scanner)    */
/* ------------------------------------------------------------------ */

function DolphinGuideArt({
  blinking,
  energized,
  reduced,
  idleFilter,
  activeFilter,
}: {
  blinking: boolean;
  energized: boolean;
  reduced: boolean;
  idleFilter: string;
  activeFilter: string;
}) {
  const uid = useId().replace(/:/g, "");
  const scanDur = energized ? 1.25 : 2.35;

  return (
    <svg
      viewBox="0 0 112 94"
      fill="none"
      aria-hidden="true"
      className="h-full w-full overflow-visible"
      style={{
        filter: energized ? activeFilter : idleFilter,
        transition: "filter 0.25s ease",
      }}
    >
      <defs>
        <radialGradient id={`${uid}-base`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.48" />
          <stop offset="55%" stopColor="#6366F1" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#09090F" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-skin`} x1="30" y1="14" x2="90" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A5F3FC" />
          <stop offset="40%" stopColor="#22D3EE" />
          <stop offset="78%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
        <linearGradient id={`${uid}-belly`} x1="40" y1="36" x2="70" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ECFEFF" />
          <stop offset="65%" stopColor="#BAE6FD" />
          <stop offset="100%" stopColor="#A5B4FC" />
        </linearGradient>
        <linearGradient id={`${uid}-glasses`} x1="36" y1="24" x2="68" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#DDD6FE" />
          <stop offset="50%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`${uid}-holo`} x1="18" y1="56" x2="76" y2="83" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(8, 100, 128, 0.80)" />
          <stop offset="100%" stopColor="rgba(49, 46, 129, 0.88)" />
        </linearGradient>
        <linearGradient id={`${uid}-scan`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0" />
          <stop offset="48%" stopColor="#67E8F9" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ECFEFF" stopOpacity="1" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${uid}-holoClip`}>
          <rect x="20" y="56.5" width="54" height="25.5" rx="3.8" />
        </clipPath>
      </defs>

      <ellipse cx="52" cy="85.5" rx="35" ry="5.5" fill={`url(#${uid}-base)`} />

      {/* Iridescent Bubbles & Glints */}
      <motion.circle
        cx="25"
        cy="20"
        r="2.3"
        fill="rgba(165, 243, 252, 0.35)"
        stroke="#67E8F9"
        strokeWidth="0.9"
        animate={reduced ? undefined : { y: [0, -5, 0], opacity: [0.55, 1, 0.55] }}
        transition={reduced ? undefined : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="21" cy="27" r="1.3" fill="#A5B4FC" opacity="0.72" />
      <motion.path
        d="M 89 19 L 90.2 21.8 L 93 23 L 90.2 24.2 L 89 27 L 87.8 24.2 L 85 23 L 87.8 21.8 Z"
        fill="#67E8F9"
        animate={reduced ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.88, 1.18, 0.88] }}
        transition={reduced ? undefined : { duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />
      <motion.path
        d="M 83 41 L 83.9 43 L 85.9 43.9 L 83.9 44.8 L 83 46.8 L 82.1 44.8 L 80.1 43.9 L 82.1 43 Z"
        fill="#C084FC"
        animate={reduced ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.85, 1.16, 0.85] }}
        transition={reduced ? undefined : { duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      />

      {/* Sleek Curved Glide on Dolphin Body */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        animate={
          reduced
            ? undefined
            : {
                rotate: energized ? [-5, 4, -5] : [-3, 2.5, -3],
                y: energized ? [0, -4, 0.8, 0] : [0, -2.8, 0.4, 0],
                x: [0, 1.5, 0, -1.5, 0],
              }
        }
        transition={
          reduced
            ? undefined
            : { duration: energized ? 2.1 : 3.4, repeat: Infinity, ease: "easeInOut" }
        }
      >
        <path d="M 59 18 C 64 11, 73 9.5, 74 15.5 C 74.5 18.5, 72 22, 69 24 Z" fill="#0891B2" stroke="#1E3A8A" strokeWidth="0.8" strokeLinejoin="round" />

        {/* Articulated Tail Fluke Swim */}
        <motion.path
          d="M 73 44 C 82 46, 87 51, 88 57 C 93 55, 99 57, 98 61 C 93 62, 89 62, 86 60 C 85 64, 81 67, 77 65 C 78 61, 79 56, 72 51 Z"
          fill={`url(#${uid}-skin)`}
          stroke="#1E3A8A"
          strokeWidth="0.85"
          strokeLinejoin="round"
          style={{ transformBox: "view-box", transformOrigin: "74px 48px" }}
          animate={reduced ? undefined : { rotate: energized ? [-10, 10, -10] : [-5.5, 5.5, -5.5] }}
          transition={reduced ? undefined : { duration: energized ? 0.65 : 1.5, repeat: Infinity, ease: "easeInOut" }}
        />

        <path d="M 35 35 C 35 20, 48 15, 62 18 C 74 21, 79 34, 76 47 C 72 56, 60 57, 49 55 C 38 53, 33 45, 35 35 Z" fill={`url(#${uid}-skin)`} stroke="#1E3A8A" strokeWidth="0.9" />
        <path d="M 38 40 C 41 49, 53 54, 66 50 C 70 48, 71 42, 66 40 C 56 44, 45 44, 38 40 Z" fill={`url(#${uid}-belly)`} />
        <path d="M 41 22 Q 57 15.5 71 23" stroke="#ECFEFF" strokeWidth="1.4" strokeOpacity="0.65" strokeLinecap="round" />

        <path d="M 37 44 C 30 47, 29 53, 35 54 C 38 54.5, 40 51, 40 47 Z" fill="#22D3EE" stroke="#1E3A8A" strokeWidth="0.8" />
        <path d="M 40.5 41.5 Q 50.5 46.5 59.5 40.5" stroke="#1E1B4B" strokeWidth="1.65" strokeLinecap="round" />
        <ellipse cx="40.2" cy="39.5" rx="2.8" ry="1.6" fill="#A78BFA" opacity="0.4" />

        <motion.g
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          animate={{ scaleY: blinking ? 0.12 : 1 }}
          transition={{ duration: 0.09 }}
        >
          <circle cx="44.5" cy="31.5" r="4.1" fill="#0B1120" />
          <circle cx="43" cy="29.8" r="1.45" fill="#FFFFFF" />
          <circle cx="46" cy="32.7" r="0.7" fill="#67E8F9" />
          <circle cx="60.5" cy="31.5" r="4.1" fill="#0B1120" />
          <circle cx="59" cy="29.8" r="1.45" fill="#FFFFFF" />
          <circle cx="62" cy="32.7" r="0.7" fill="#67E8F9" />
        </motion.g>

        <g>
          <rect x="36" y="24.5" width="16.5" height="13" rx="3.8" fill="rgba(167, 139, 250, 0.12)" stroke={`url(#${uid}-glasses)`} strokeWidth="2.1" />
          <rect x="54.5" y="24.5" width="16.5" height="13" rx="3.8" fill="rgba(167, 139, 250, 0.12)" stroke={`url(#${uid}-glasses)`} strokeWidth="2.1" />
          <path d="M 52.5 30.2 Q 53.5 28.8 54.5 30.2" stroke={`url(#${uid}-glasses)`} strokeWidth="2.1" strokeLinecap="round" />
          <path d="M 38.5 34.5 L 43 27" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.45" strokeLinecap="round" />
          <path d="M 57 34.5 L 61.5 27" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.45" strokeLinecap="round" />
        </g>

        <g>
          <path d="M 69 44 C 75 48, 76 55, 69 56 C 66 56, 65 52, 66 48 Z" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="0.8" />
          <line x1="73" y1="47" x2="61" y2="61" stroke="#E0E7FF" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="72" y1="48" x2="66" y2="55" stroke="#6366F1" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="60.5" cy="61.5" r="1.8" fill="#22D3EE" />
        </g>
      </motion.g>

      {/* Holographic Notes Dashboard with Animated Cyan Scanner Sweep */}
      <g>
        <rect x="20" y="56.5" width="54" height="25.5" rx="3.8" fill={`url(#${uid}-holo)`} stroke="#22D3EE" strokeWidth="1.25" />
        <path d="M 20 61 L 20 56.5 L 24.5 56.5" stroke="#A5F3FC" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M 69.5 82 L 74 82 L 74 77.5" stroke="#A5F3FC" strokeWidth="1.6" strokeLinecap="round" />

        <g clipPath={`url(#${uid}-holoClip)`}>
          <line x1="24.5" y1="62" x2="39" y2="62" stroke="#A5F3FC" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="24.5" y1="66" x2="35" y2="66" stroke="#818CF8" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="24.5" y1="70" x2="37" y2="70" stroke="#67E8F9" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
          <polyline points="24.5,77.5 30,74 35,76.8 41,71 47,73.5 52,68" stroke="#22D3EE" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="63.5" cy="68.5" r="5" stroke="rgba(165, 243, 252, 0.25)" strokeWidth="1.8" />
          <path d="M 63.5 63.5 A 5 5 0 1 1 59.2 71" stroke="#A855F7" strokeWidth="1.8" strokeLinecap="round" />

          {!reduced && (
            <>
              <motion.rect
                x="20"
                y="55"
                width="54"
                height="6.5"
                fill={`url(#${uid}-scan)`}
                animate={{ y: [0, 24, 0] }}
                transition={{ duration: scanDur, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.line
                x1="20"
                x2="74"
                y1="58"
                y2="58"
                stroke="#ECFEFF"
                strokeWidth="0.9"
                animate={{ y: [0, 24, 0], opacity: [0.4, 0.95, 0.4] }}
                transition={{ duration: scanDur, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.circle
                cx="41"
                cy="71"
                r="1.5"
                fill="#ECFEFF"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.4, repeat: Infinity }}
              />
              <motion.circle
                cx="52"
                cy="68"
                r="1.5"
                fill="#C084FC"
                animate={{ opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.4, repeat: Infinity, delay: 0.45 }}
              />
            </>
          )}
        </g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Corner Target Brackets (Flash briefly on section title arrival)    */
/* ------------------------------------------------------------------ */

interface ZoneTitleBracketsProps {
  zoneId: Exclude<ZoneId, "home">;
  children: ReactNode;
  className?: string;
  onDarkSurface?: boolean;
}

export function ZoneTitleBrackets({
  zoneId,
  children,
  className = "",
  onDarkSurface = false,
}: ZoneTitleBracketsProps) {
  const { theme } = usePortfolio();
  const guidesEnabled = useGuidesEnabled();
  const prefersReduced = useReducedMotion() ?? false;
  const [flashKey, setFlashKey] = useState(0);
  const [flashing, setFlashing] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const effectiveTheme: ThemeId = onDarkSurface ? "midnight-gallery" : theme;
  const visuals = useMemo(
    () => getThemeVisuals(effectiveTheme, ALL_ZONES[zoneId].guide),
    [effectiveTheme, zoneId]
  );

  const triggerFlash = useCallback(() => {
    setFlashKey((k) => k + 1);
    setFlashing(true);
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setFlashing(false);
    }, 1250);
  }, []);

  useEffect(() => {
    const listener = (e: Event) => {
      const custom = e as CustomEvent<{ zone: ZoneId }>;
      if (custom.detail?.zone === zoneId) {
        triggerFlash();
      }
    };
    window.addEventListener(ZONE_EVENT, listener);
    return () => {
      window.removeEventListener(ZONE_EVENT, listener);
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    };
  }, [zoneId, triggerFlash]);

  const cornerClass = "pointer-events-none absolute h-3.5 w-3.5";

  return (
    <div className={`relative inline-block ${className}`}>
      {children}
      <AnimatePresence>
        {guidesEnabled && flashing && (
          <motion.span
            key={flashKey}
            aria-hidden="true"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
            animate={
              prefersReduced
                ? { opacity: [0, 0.85, 0] }
                : { opacity: [0, 1, 0.85, 0], scale: [1.06, 1, 1, 0.99] }
            }
            exit={{ opacity: 0 }}
            transition={
              prefersReduced
                ? { duration: 0.9, times: [0, 0.4, 1], ease: "easeOut" }
                : { duration: 1.15, times: [0, 0.16, 0.68, 1], ease: EDITORIAL_EASE }
            }
            className="pointer-events-none absolute -inset-x-3 -inset-y-1.5"
          >
            <span
              className={`${cornerClass} top-0 left-0 rounded-tl-[3px] border-t-[1.5px] border-l-[1.5px]`}
              style={{ borderColor: visuals.bracketColor, boxShadow: visuals.bracketGlow }}
            />
            <span
              className={`${cornerClass} top-0 right-0 rounded-tr-[3px] border-t-[1.5px] border-r-[1.5px]`}
              style={{ borderColor: visuals.bracketColor, boxShadow: visuals.bracketGlow }}
            />
            <span
              className={`${cornerClass} bottom-0 left-0 rounded-bl-[3px] border-b-[1.5px] border-l-[1.5px]`}
              style={{ borderColor: visuals.bracketColor, boxShadow: visuals.bracketGlow }}
            />
            <span
              className={`${cornerClass} bottom-0 right-0 rounded-br-[3px] border-b-[1.5px] border-r-[1.5px]`}
              style={{ borderColor: visuals.bracketColor, boxShadow: visuals.bracketGlow }}
            />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Parking Coordinate Solver (Balanced Left <-> Right, >= 28px pad)   */
/* ------------------------------------------------------------------ */

const VIEWPORT_PAD_X = 36;

function clampX(x: number, sizeW: number, vw: number) {
  return Math.max(VIEWPORT_PAD_X, Math.min(vw - sizeW - VIEWPORT_PAD_X, x));
}

function computeParkingSpot(zone: ZoneId, vw: number, vh: number) {
  // Mobile (< 640px): compact, balanced left/right alternation in open strip below navbar
  if (vw < 640) {
    const sizeW = 50;
    const sizeH = 44;
    const rightX = clampX(vw - sizeW - VIEWPORT_PAD_X, sizeW, vw);
    const leftX = VIEWPORT_PAD_X;
    const mobileSides: Record<ZoneId, "left" | "right"> = {
      home: "right",
      work: "right",
      architecture: "left",
      skills: "right",
      experience: "left",
      achievements: "right",
      contact: "right",
    };
    const side = mobileSides[zone];
    return {
      x: side === "left" ? leftX : rightX,
      y: 78,
      sizeW,
      sizeH,
      side,
      isMobile: true,
    };
  }

  // Wide desktop (>= 1400px): full open left & right gutters outside max-w-6xl (1152px)
  if (vw >= 1400) {
    const sizeW = vw >= 1520 ? 92 : 84;
    const sizeH = vw >= 1520 ? 78 : 72;
    const gutter = (vw - 1152) / 2;
    const leftX = clampX((gutter - sizeW) / 2, sizeW, vw);
    const rightX = clampX(vw - gutter + (gutter - sizeW) / 2, sizeW, vw);

    const spots: Record<ZoneId, { x: number; y: number; side: "left" | "right" }> = {
      home: { x: rightX, y: Math.max(96, Math.min(vh * 0.24, 210)), side: "right" },
      work: { x: leftX, y: Math.max(116, Math.min(vh * 0.30, 260)), side: "left" },
      architecture: { x: rightX, y: Math.max(148, Math.min(vh * 0.44, vh - 210)), side: "right" },
      skills: { x: leftX, y: Math.max(128, Math.min(vh * 0.36, vh - 220)), side: "left" },
      experience: { x: rightX, y: Math.max(124, Math.min(vh * 0.34, vh - 230)), side: "right" },
      achievements: { x: leftX, y: Math.max(148, Math.min(vh * 0.48, vh - 220)), side: "left" },
      contact: { x: rightX, y: Math.max(108, Math.min(vh * 0.24, vh - 240)), side: "right" },
    };

    return { ...spots[zone], sizeW, sizeH, isMobile: false };
  }

  // Standard laptop & tablet (640px - 1399px): balanced alternating left/right breathing margins
  const isSideGutterLaptop = vw >= 1200;
  const sizeW = isSideGutterLaptop ? 62 : 58;
  const sizeH = isSideGutterLaptop ? 54 : 50;
  const leftX = VIEWPORT_PAD_X;
  const rightX = clampX(vw - sizeW - VIEWPORT_PAD_X, sizeW, vw);

  const spots: Record<ZoneId, { x: number; y: number; side: "left" | "right" }> = isSideGutterLaptop
    ? {
        home: { x: rightX, y: Math.max(96, Math.min(vh * 0.24, 200)), side: "right" },
        work: { x: leftX, y: Math.max(118, Math.min(vh * 0.30, 240)), side: "left" },
        architecture: { x: rightX, y: Math.max(142, Math.min(vh * 0.42, vh - 200)), side: "right" },
        skills: { x: leftX, y: Math.max(126, Math.min(vh * 0.36, vh - 200)), side: "left" },
        experience: { x: rightX, y: Math.max(122, Math.min(vh * 0.32, vh - 210)), side: "right" },
        achievements: { x: leftX, y: Math.max(146, Math.min(vh * 0.46, vh - 200)), side: "left" },
        contact: { x: rightX, y: Math.max(102, Math.min(vh * 0.24, vh - 215)), side: "right" },
      }
    : {
        home: { x: rightX, y: 84, side: "right" },
        work: { x: leftX, y: 84, side: "left" },
        architecture: { x: rightX, y: 84, side: "right" },
        skills: { x: leftX, y: 84, side: "left" },
        experience: { x: rightX, y: 84, side: "right" },
        achievements: { x: leftX, y: 84, side: "left" },
        contact: { x: rightX, y: 84, side: "right" },
      };

  return { ...spots[zone], sizeW, sizeH, isMobile: false };
}

/* ------------------------------------------------------------------ */
/* Main Roaming 3-Character Squad (Pure Emotions + Balanced Flight)   */
/* ------------------------------------------------------------------ */

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

const GUIDE_NAMES: Record<GuideKind, string> = {
  dragon: "Dragon",
  penguin: "Penguin",
  dolphin: "Dolphin",
};

export function RoamingGuideSquad() {
  const { theme, scrollToSection } = usePortfolio();
  const guidesEnabled = useGuidesEnabled();
  const prefersReduced = useReducedMotion() ?? false;

  const [mounted, setMounted] = useState(false);
  const [activeZone, setActiveZone] = useState<ZoneId>("home");
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: 1440,
    h: 900,
  });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [bursting, setBursting] = useState(false);
  const [sparkKey, setSparkKey] = useState(0);
  const [blinking, setBlinking] = useState(false);
  const [waypointOpen, setWaypointOpen] = useState(false);

  const [spinScope, animateSpin] = useAnimate();
  const activeZoneRef = useRef<ZoneId>("home");
  const timersRef = useRef<number[]>([]);
  const waypointRef = useRef<HTMLDivElement | null>(null);
  const mascotCardRef = useRef<HTMLDivElement | null>(null);
  const prevSpotRef = useRef<{ x: number; y: number } | null>(null);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    timersRef.current.push(id);
    return id;
  }, []);

  useEffect(() => {
    const list = timersRef.current;
    return () => {
      list.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  // Scroll progress bar (GPU scaleX)
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  // Track viewport dimensions cleanly after hydration
  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setMounted(true);
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    });
    const update = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.cancelAnimationFrame(id);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Scroll-spy for the 6 portfolio zones
  useEffect(() => {
    const sectionOrder: Exclude<ZoneId, "home">[] = [
      "work",
      "architecture",
      "skills",
      "experience",
      "achievements",
      "contact",
    ];

    const handleScroll = () => {
      const y = window.scrollY;
      let next: ZoneId = "home";

      if (y >= 260) {
        const triggerLine = window.innerHeight * 0.4;
        for (const id of sectionOrder) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            next = id;
          }
        }
        if (window.innerHeight + y >= document.documentElement.scrollHeight - 48) {
          next = "contact";
        }
      }

      if (next !== activeZoneRef.current) {
        activeZoneRef.current = next;
        setActiveZone(next);
        setPinned(false);
        dispatchActiveZone(next);

        if (next !== "home") {
          setBursting(true);
          schedule(() => setBursting(false), 1100);
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [schedule]);

  // Periodic natural eye blink
  useEffect(() => {
    if (prefersReduced || !guidesEnabled) return;
    let t1 = 0;
    let t2 = 0;
    const loop = () => {
      t1 = window.setTimeout(() => {
        setBlinking(true);
        t2 = window.setTimeout(() => {
          setBlinking(false);
          loop();
        }, 135);
      }, 3000 + Math.random() * 2800);
    };
    loop();
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [prefersReduced, guidesEnabled]);

  // Close pinned pill & waypoint popover on Escape / outside click
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPinned(false);
        setWaypointOpen(false);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && waypointRef.current && !waypointRef.current.contains(target)) {
        setWaypointOpen(false);
      }
      if (target && mascotCardRef.current && !mascotCardRef.current.contains(target)) {
        setPinned(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, []);

  // Compute current parking spot
  const spot = useMemo(
    () => computeParkingSpot(activeZone, viewport.w, viewport.h),
    [activeZone, viewport.w, viewport.h]
  );

  // GPU-only curved arc flight physics (crosses left <-> right smoothly)
  const targetX = useMotionValue(spot.x);
  const targetY = useMotionValue(spot.y);

  const bodyX = useSpring(targetX, { stiffness: 108, damping: 18, mass: 0.92 });
  const bodyY = useSpring(targetY, { stiffness: 108, damping: 18, mass: 0.92 });

  // Staggered aurora slipstream trail followers (GPU only, zero re-renders)
  const trail1X = useSpring(targetX, { stiffness: 80, damping: 19, mass: 1.0 });
  const trail1Y = useSpring(targetY, { stiffness: 80, damping: 19, mass: 1.0 });
  const trail2X = useSpring(targetX, { stiffness: 58, damping: 20, mass: 1.1 });
  const trail2Y = useSpring(targetY, { stiffness: 58, damping: 20, mass: 1.1 });
  const trail3X = useSpring(targetX, { stiffness: 42, damping: 21, mass: 1.2 });
  const trail3Y = useSpring(targetY, { stiffness: 42, damping: 21, mass: 1.2 });
  const trail4X = useSpring(targetX, { stiffness: 30, damping: 22, mass: 1.3 });
  const trail4Y = useSpring(targetY, { stiffness: 30, damping: 22, mass: 1.3 });

  const vx = useVelocity(bodyX);
  const vy = useVelocity(bodyY);

  const rawBank = useTransform(vx, [-900, 0, 900], [-18, 0, 18]);
  const bankRotate = useSpring(rawBank, { stiffness: 180, damping: 20 });

  const speedOpacity = useTransform([vx, vy], (latest: number[]) => {
    const x = latest[0] ?? 0;
    const y = latest[1] ?? 0;
    const spd = Math.hypot(x, y);
    return Math.min(0.85, Math.max(0, (spd - 16) / 320));
  });
  const trail1Opacity = useTransform(speedOpacity, (v) => v * 0.72);
  const trail2Opacity = useTransform(speedOpacity, (v) => v * 0.56);
  const trail3Opacity = useTransform(speedOpacity, (v) => v * 0.42);
  const trail4Opacity = useTransform(speedOpacity, (v) => v * 0.28);

  // Curved quadratic flight arc when gliding between left <-> right margins
  useEffect(() => {
    const prev = prevSpotRef.current;
    prevSpotRef.current = { x: spot.x, y: spot.y };

    if (!prev || prefersReduced) {
      targetX.set(spot.x);
      targetY.set(spot.y);
      return;
    }

    const dx = Math.abs(spot.x - prev.x);
    if (dx > 220 && !spot.isMobile) {
      // Graceful curved swoop upward or gently dipped across the breathing zone
      const arcMidY = Math.max(
        82,
        Math.min(viewport.h - 180, (prev.y + spot.y) / 2 - (prev.y > spot.y ? 36 : 58))
      );
      const ax = animate(targetX, spot.x, {
        duration: 0.78,
        ease: [0.22, 1, 0.36, 1],
      });
      const ay = animate(targetY, [prev.y, arcMidY, spot.y], {
        duration: 0.78,
        times: [0, 0.45, 1],
        ease: [0.22, 1, 0.36, 1],
      });
      return () => {
        ax.stop();
        ay.stop();
      };
    }

    targetX.set(spot.x);
    targetY.set(spot.y);
  }, [spot.x, spot.y, spot.isMobile, viewport.h, prefersReduced, targetX, targetY]);

  const meta = ALL_ZONES[activeZone];
  const guide = meta.guide;
  const visuals = useMemo(() => getThemeVisuals(theme, guide), [theme, guide]);
  const glowGradient = getGuideGlow(theme, guide);
  const energized = hovered || bursting || pinned;
  // Pure "emotions only": show tooltip/action strictly on hover, focus, or click!
  const showInteractivePill = hovered || focused || pinned;

  // GTA-style click boost: silky spin-dash via useAnimate (no remount!) + micro-spark burst
  const handleMascotClick = () => {
    playSfx(guide === "dolphin" ? "chime" : "whoosh");
    if (!prefersReduced && spinScope.current) {
      setSparkKey((k) => k + 1);
      setBursting(true);
      schedule(() => setBursting(false), 900);
      animateSpin(
        spinScope.current,
        { rotate: [0, 360], scale: [1, 1.18, 0.94, 1], y: [0, -12, 2, 0] },
        { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
      );
    }
    setPinned((p) => !p);
  };

  const handlePrimaryAction = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    if (meta.isResume) {
      playSfx("chime");
      fireClassyConfetti(e.currentTarget);
      setPinned(false);
      return;
    }
    playSfx("pop");
    if (meta.selectDsp) {
      window.dispatchEvent(new Event("soniya-select-dsp"));
    }
    if (meta.actionTarget) {
      scrollToSection(meta.actionTarget);
    }
    setPinned(false);
  };

  const handleAskSoniBot = () => {
    playSfx("pop");
    setPinned(false);
    openSoniBotDrawer();
  };

  const handleWaypointJump = (zone: ZoneMeta) => {
    playSfx("whoosh");
    setWaypointOpen(false);
    scrollToSection(zone.href);
  };

  // Smart horizontal anchor so hover/click pill NEVER clips off either edge
  const pillPositionClass = spot.side === "right" ? "right-0" : "left-0";

  const trailDots = [
    { x: trail1X, y: trail1Y, size: spot.isMobile ? 20 : 34, opacity: trail1Opacity, color: visuals.trailPrimary },
    { x: trail2X, y: trail2Y, size: spot.isMobile ? 14 : 26, opacity: trail2Opacity, color: visuals.trailSecondary },
    { x: trail3X, y: trail3Y, size: spot.isMobile ? 10 : 18, opacity: trail3Opacity, color: visuals.trailPrimary },
    { x: trail4X, y: trail4Y, size: spot.isMobile ? 7 : 12, opacity: trail4Opacity, color: visuals.trailSecondary },
  ];

  const artProps = {
    blinking,
    energized,
    reduced: prefersReduced,
    idleFilter: visuals.dropShadowIdle,
    activeFilter: visuals.dropShadowActive,
  };

  // Wait until client mount so initial parking coords match actual viewport cleanly
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {guidesEnabled && (
        <motion.div
          key="roaming-squad-layer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
        >
          {/* Fading Aurora Slipstream Trail (GPU only) */}
          {!prefersReduced && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[58] overflow-hidden"
            >
              {trailDots.map((dot, idx) => (
                <motion.span
                  key={idx}
                  style={{
                    x: dot.x,
                    y: dot.y,
                    opacity: dot.opacity,
                    width: dot.size,
                    height: dot.size,
                    marginLeft: (spot.sizeW - dot.size) / 2,
                    marginTop: (spot.sizeH - dot.size) / 2,
                    background: `radial-gradient(circle, ${dot.color} 0%, transparent 72%)`,
                  }}
                  className="fixed top-0 left-0 rounded-full blur-[5px]"
                />
              ))}
            </div>
          )}

          {/* Roaming Active Mascot (Pure Emotions Only — zero permanent text) */}
          <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
            <motion.div
              ref={mascotCardRef}
              style={{
                x: prefersReduced ? spot.x : bodyX,
                y: prefersReduced ? spot.y : bodyY,
                width: spot.sizeW,
                height: spot.sizeH,
              }}
              className="pointer-events-auto fixed top-0 left-0"
            >
              {/* Dynamic Banking Tilt Wrapper (mascots & sparks tilt; popover stays crisp & level) */}
              <motion.div
                style={prefersReduced ? undefined : { rotate: bankRotate }}
                className="relative h-full w-full"
              >
                {/* Micro-Spark Burst on GTA Click Boost */}
                {!prefersReduced && sparkKey > 0 && (
                  <div
                    key={sparkKey}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    {SPARK_ANGLES.map((deg, idx) => {
                      const rad = (deg * Math.PI) / 180;
                      const dist = spot.isMobile ? 26 : 40;
                      return (
                        <motion.span
                          key={deg}
                          initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
                          animate={{
                            x: Math.cos(rad) * dist,
                            y: Math.sin(rad) * dist,
                            scale: 0.2,
                            opacity: 0,
                          }}
                          transition={{ duration: 0.5, ease: "easeOut" }}
                          className="absolute h-1.5 w-1.5 rounded-full"
                          style={{
                            backgroundColor:
                              visuals.sparkPalette[idx % visuals.sparkPalette.length],
                            boxShadow: visuals.isLight
                              ? "none"
                              : `0 0 8px ${visuals.sparkPalette[idx % visuals.sparkPalette.length]}`,
                          }}
                        />
                      );
                    })}
                    <motion.span
                      initial={{ scale: 0.72, opacity: 0.85 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 0.52, ease: "easeOut" }}
                      className="absolute inset-0 rounded-full border"
                      style={{ borderColor: visuals.ringAccent }}
                    />
                  </div>
                )}

                {/* Ambient Theme-Adaptive Halo */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 rounded-full blur-md transition-opacity duration-300 ${
                    energized ? "opacity-95" : "opacity-55"
                  }`}
                  style={{ background: glowGradient }}
                />

                {/* Interactive Mascot Trigger (No remount on click) */}
                <div ref={spinScope} className="relative z-10 h-full w-full">
                  <motion.button
                    type="button"
                    aria-label={meta.ariaLabel}
                    aria-expanded={pinned}
                    onPointerEnter={() => {
                      setHovered(true);
                      playSfx("tick");
                      if (guide === "dolphin") {
                        emitSoniBotSignal({ type: "heart", active: true });
                      }
                    }}
                    onPointerLeave={() => {
                      setHovered(false);
                      if (guide === "dolphin") {
                        emitSoniBotSignal({ type: "heart", active: false });
                      }
                    }}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    onClick={handleMascotClick}
                    animate={
                      prefersReduced
                        ? undefined
                        : { y: [0, -3.5, 0] }
                    }
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: guide === "dolphin" ? 3.5 : 3.0,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                    }
                    whileHover={prefersReduced ? undefined : { scale: 1.08 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.92 }}
                    className="flex h-full w-full items-center justify-center rounded-2xl cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={guide}
                        initial={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.72, rotate: -14 }
                        }
                        animate={
                          prefersReduced
                            ? { opacity: 1 }
                            : { opacity: 1, scale: 1, rotate: 0 }
                        }
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.72, rotate: 14 }
                        }
                        transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                        className="h-full w-full"
                      >
                        {guide === "dragon" ? (
                          <DragonGuideArt {...artProps} />
                        ) : guide === "penguin" ? (
                          <PenguinGuideArt {...artProps} />
                        ) : (
                          <DolphinGuideArt {...artProps} />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </motion.button>
                </div>
              </motion.div>

              {/* Hover / Click-Only Compact Tooltip & Action Popover (Always level & inside viewport) */}
              <AnimatePresence>
                {showInteractivePill && (
                  <motion.div
                    initial={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: 4, scale: 0.94 }
                    }
                    animate={
                      prefersReduced
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, scale: 1 }
                    }
                    exit={
                      prefersReduced
                        ? { opacity: 0 }
                        : { opacity: 0, y: 4, scale: 0.95 }
                    }
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                    className={`absolute top-full ${pillPositionClass} z-40 mt-2 flex max-w-[calc(100vw-72px)] flex-col gap-1.5 rounded-2xl border px-2.5 py-2 backdrop-blur-xl ${
                      pinned ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                    style={{
                      backgroundColor: visuals.pillBg,
                      borderColor: visuals.pillBorder,
                      boxShadow: visuals.pillShadow,
                    }}
                  >
                    {!pinned ? (
                      <div className="flex items-center gap-1.5 whitespace-nowrap">
                        {meta.rareTag && (
                          <span
                            className={`rounded-full px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider ${visuals.rareBadgeClass}`}
                          >
                            {meta.rareTag}
                          </span>
                        )}
                        <span className="font-mono text-[10px] font-semibold tracking-tight text-ink">
                          {GUIDE_NAMES[guide]} · {meta.label}
                        </span>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center gap-1.5 whitespace-nowrap">
                          {meta.rareTag && (
                            <span
                              className={`rounded-full px-1.5 py-0.5 font-mono text-[8px] font-bold uppercase tracking-wider ${visuals.rareBadgeClass}`}
                            >
                              {meta.rareTag}
                            </span>
                          )}
                          {meta.isResume ? (
                            <div className="flex flex-col gap-1">
                              {resumeTracks.map((track) => (
                                <a
                                  key={track.id}
                                  href={track.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={handlePrimaryAction}
                                  className="font-mono text-[10px] font-semibold tracking-tight text-ink hover:text-accent-ink transition-colors"
                                >
                                  {track.shortLabel} PDF →
                                </a>
                              ))}
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={handlePrimaryAction}
                              className="font-mono text-[10px] font-semibold tracking-tight text-ink hover:text-accent-ink transition-colors cursor-pointer"
                            >
                              {meta.actionLabel}
                            </button>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={handleAskSoniBot}
                          className="inline-flex items-center justify-between gap-2 whitespace-nowrap rounded-xl border border-hairline px-2 py-1 font-mono text-[10px] font-medium text-ink-soft transition-colors hover:border-accent hover:text-ink cursor-pointer"
                        >
                          <span className="inline-flex items-center gap-1">
                            <Sparkles className="h-2.5 w-2.5 text-accent-ink" />
                            <span>Ask SoniBot</span>
                          </span>
                          <ArrowUpRight className="h-2.5 w-2.5 opacity-70" />
                        </button>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Minimal Center-Bottom Micro Waypoint Indicator (Clear of Next.js badge & SoniBot) */}
          <div
            ref={waypointRef}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[62] flex flex-col items-center gap-2"
          >
            <AnimatePresence>
              {waypointOpen && (
                <motion.nav
                  aria-label="Zone Waypoints"
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: 8, scale: 0.95 }
                  }
                  animate={
                    prefersReduced
                      ? { opacity: 1 }
                      : { opacity: 1, y: 0, scale: 1 }
                  }
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { opacity: 0, y: 6, scale: 0.96 }
                  }
                  transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                  className="w-44 overflow-hidden rounded-2xl border p-1.5 backdrop-blur-2xl"
                  style={{
                    backgroundColor: visuals.pillBg,
                    borderColor: visuals.pillBorder,
                    boxShadow: visuals.pillShadow,
                  }}
                >
                  {WAYPOINT_ZONES.map((z) => {
                    const isCurr = activeZone === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => handleWaypointJump(z)}
                        className={`flex w-full items-center justify-between rounded-xl px-2.5 py-1.5 text-left font-mono text-[10px] tracking-[0.1em] transition-colors cursor-pointer ${
                          isCurr
                            ? "bg-accent-soft text-accent-ink font-bold"
                            : "text-ink-soft hover:bg-hairline hover:text-ink"
                        }`}
                      >
                        <span>
                          {z.code} · {z.label}
                        </span>
                        {z.rareTag && (
                          <span className="text-[8px] uppercase opacity-80">
                            ★
                          </span>
                        )}
                      </button>
                    );
                  })}
                </motion.nav>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => {
                playSfx("tick");
                setWaypointOpen((o) => !o);
              }}
              aria-expanded={waypointOpen}
              aria-label={`Current zone ${meta.code} ${meta.label}. Click to jump to any section.`}
              className="group relative overflow-hidden rounded-full border px-3 py-1 backdrop-blur-2xl transition-transform active:scale-95 cursor-pointer"
              style={{
                backgroundColor: visuals.pillBg,
                borderColor: visuals.pillBorder,
                boxShadow: visuals.pillShadow,
              }}
            >
              <span className="relative z-10 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/90 whitespace-nowrap">
                <Compass className="h-2.5 w-2.5 text-accent-ink shrink-0" />
                <span className="tabular-nums">
                  {meta.code} · {meta.label}
                </span>
              </span>
              {/* Hairline scroll progress bar */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 right-0 h-[1.5px] bg-hairline"
              >
                <motion.span
                  style={{
                    scaleX: progressScale,
                    transformOrigin: "0% 50%",
                    backgroundColor: visuals.sparkPalette[0],
                    boxShadow: visuals.isLight
                      ? "none"
                      : `0 0 8px ${visuals.sparkPalette[0]}`,
                  }}
                  className="block h-full w-full"
                />
              </span>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */
/* Legacy Inline Export (kept for backwards safety; unused on home)   */
/* ------------------------------------------------------------------ */

export function SectionGuide({
  guide,
  className = "",
}: {
  guide: GuideKind;
  onSelect?: () => void;
  className?: string;
}) {
  const { theme } = usePortfolio();
  const prefersReduced = useReducedMotion() ?? false;
  const visuals = getThemeVisuals(theme, guide);
  const props = {
    blinking: false,
    energized: false,
    reduced: prefersReduced,
    idleFilter: visuals.dropShadowIdle,
    activeFilter: visuals.dropShadowActive,
  };

  return (
    <span className={`hidden sm:inline-flex h-[70px] w-[78px] ${className}`}>
      {guide === "dragon" ? (
        <DragonGuideArt {...props} />
      ) : guide === "penguin" ? (
        <PenguinGuideArt {...props} />
      ) : (
        <DolphinGuideArt {...props} />
      )}
    </span>
  );
}
