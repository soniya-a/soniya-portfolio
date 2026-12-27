"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";

export type ThemeId = "warm-editorial" | "velvet-rose" | "midnight-gallery";

export interface ThemePreset {
  id: ThemeId;
  name: string;
  swatchBg: string;
  swatchRing: string;
  swatchAccent: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "midnight-gallery",
    name: "Obsidian",
    swatchBg: "#09090B",
    swatchRing: "rgba(245,245,247,0.35)",
    swatchAccent: "#38BDF8",
  },
  {
    id: "warm-editorial",
    name: "Alabaster",
    swatchBg: "#F8F7F4",
    swatchRing: "rgba(15,15,18,0.28)",
    swatchAccent: "#0E7490",
  },
  {
    id: "velvet-rose",
    name: "Warm Stone",
    swatchBg: "#F7F2EE",
    swatchRing: "rgba(24,20,20,0.28)",
    swatchAccent: "#B4533C",
  },
];

interface PortfolioContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  scrollToSection: (target: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue>({
  theme: "warm-editorial",
  setTheme: () => {},
  scrollToSection: () => {},
});

export function usePortfolio() {
  return useContext(PortfolioContext);
}

const STORAGE_KEY = "soniya-editorial-theme";
const THEME_EVENT = "soniya-theme-change";

function isValidTheme(value: string | null): value is ThemeId {
  return (
    value === "warm-editorial" ||
    value === "velvet-rose" ||
    value === "midnight-gallery"
  );
}

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot(): ThemeId {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return isValidTheme(saved) ? saved : "midnight-gallery";
  } catch {
    return "midnight-gallery";
  }
}

function getThemeServerSnapshot(): ThemeId {
  return "midnight-gallery";
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeId) => {
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((target: string) => {
    if (target === "#top" || target === "/") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const id = target.replace(/^#/, "");
    const el = document.getElementById(id);
    if (!el) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -84 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <PortfolioContext.Provider value={{ theme, setTheme, scrollToSection }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </PortfolioContext.Provider>
  );
}
