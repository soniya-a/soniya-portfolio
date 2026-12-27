"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, ChevronDown, Compass, Menu, Pause, Volume2, VolumeX, X } from "lucide-react";
import {
  THEME_PRESETS,
  usePortfolio,
} from "@/components/providers/PortfolioProvider";
import { setGuidesEnabled, useGuidesEnabled } from "@/components/SectionGuides";
import { resumeTracks } from "@/data/portfolio";
import {
  isSoundEnabled,
  playSfx,
  setSoundEnabled,
  subscribeSound,
} from "@/lib/audio";
import { emitSoniBotSignal } from "@/lib/sonibot";
import { fireClassyConfetti } from "@/lib/confetti";

const NAV_ITEMS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "architecture", label: "Systems", href: "#architecture" },
  { id: "skills", label: "Toolkit", href: "#skills" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "achievements", label: "Credentials", href: "#achievements" },
  { id: "contact", label: "Contact", href: "#contact" },
] as const;

type NavId = "home" | (typeof NAV_ITEMS)[number]["id"];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme, scrollToSection } = usePortfolio();

  const isHome = pathname === "/";
  const [scrollActiveId, setScrollActiveId] = useState<NavId>("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const lockSpyUntilRef = useRef<number>(0);
  const resumeMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!resumeOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setResumeOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (target && resumeMenuRef.current && !resumeMenuRef.current.contains(target)) {
        setResumeOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [resumeOpen]);

  const activeId: NavId = isHome ? scrollActiveId : "work";
  const soundOn = useSyncExternalStore(subscribeSound, isSoundEnabled, () => true);
  const guidesOn = useGuidesEnabled();

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!isHome) return;

    const sectionIds: NavId[] = [
      "work",
      "architecture",
      "skills",
      "experience",
      "achievements",
      "contact",
    ];

    const handleScroll = () => {
      if (Date.now() < lockSpyUntilRef.current) return;

      const scrollY = window.scrollY;
      if (scrollY < 280) {
        setScrollActiveId("home");
        return;
      }

      const viewportMid = window.innerHeight * 0.38;
      let matched: NavId = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportMid) {
          matched = id;
        }
      }

      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        matched = "contact";
      }

      setScrollActiveId(matched);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome]);

  const handleNavClick = (id: NavId, href: string) => {
    setMobileOpen(false);
    playSfx("whoosh");

    if (!isHome) {
      const targetUrl = id === "home" ? "/" : `/${href}`;
      router.push(targetUrl);
      return;
    }

    setScrollActiveId(id);
    lockSpyUntilRef.current = Date.now() + 900;
    scrollToSection(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full pointer-events-none">
      <div className="mx-auto flex max-w-7xl justify-center px-3 pt-4 sm:px-6">
        <div className="pointer-events-auto relative flex w-full max-w-[96vw] items-center justify-between gap-3 rounded-full border border-hairline-strong bg-nav-surface px-4 py-2 backdrop-blur-2xl shadow-[0_10px_36px_-12px_rgba(0,0,0,0.34)] theme-transition md:w-fit md:gap-4 md:px-5 lg:gap-5 lg:px-6">
          {/* Brand */}
          <Link
            href="/"
            onMouseEnter={() => playSfx("tick")}
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                handleNavClick("home", "#top");
              }
            }}
            className="shrink-0 font-display text-sm font-extrabold tracking-tight text-ink whitespace-nowrap transition-opacity hover:opacity-75"
          >
            SONIYA J
          </Link>

          {/* Center Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex shrink-0 items-center gap-0.5 lg:gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => {
                    playSfx("tick");
                    if (item.id === "contact") {
                      emitSoniBotSignal({ type: "heart", active: true });
                    }
                  }}
                  onMouseLeave={() => {
                    if (item.id === "contact") {
                      emitSoniBotSignal({ type: "heart", active: false });
                    }
                  }}
                  onClick={() => handleNavClick(item.id, item.href)}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-1 font-sans text-[13px] font-medium transition-all duration-200 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 460, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-hairline-strong"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-2 lg:gap-2.5">
            <div
              role="group"
              aria-label="Color Theme"
              className="flex items-center gap-1.5"
            >
              {THEME_PRESETS.map((preset) => {
                const selected = theme === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setTheme(preset.id);
                      playSfx("lock");
                    }}
                    title={preset.name}
                    aria-label={`Switch theme to ${preset.name}`}
                    aria-pressed={selected}
                    className={`relative flex h-4 w-4 items-center justify-center rounded-full transition-transform cursor-pointer hover:scale-115 active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      selected ? "ring-1 ring-ink ring-offset-2 ring-offset-paper" : "opacity-65 hover:opacity-100"
                    }`}
                    style={{
                      backgroundColor:
                        preset.id === "midnight-gallery"
                          ? "#18181B"
                          : preset.id === "velvet-rose"
                          ? "#D6A999"
                          : "#F1ECE4",
                      border: `1px solid ${preset.swatchRing}`,
                    }}
                  />
                );
              })}
            </div>

            <span className="h-3.5 w-px bg-hairline-strong" />

            {/* Crisp SFX Toggle */}
            <button
              type="button"
              onClick={() => setSoundEnabled(!soundOn)}
              title={soundOn ? "Mute click sounds" : "Enable click sounds"}
              aria-label={soundOn ? "Mute click sounds" : "Enable click sounds"}
              aria-pressed={soundOn}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                soundOn
                  ? "text-accent-ink bg-accent-soft"
                  : "text-muted hover:text-ink"
              }`}
            >
              {soundOn ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
            </button>

            {/* 1-Click Pause / Hide Guides Toggle */}
            <button
              type="button"
              onClick={() => {
                const next = !guidesOn;
                setGuidesEnabled(next);
                playSfx(next ? "lock" : "tick");
              }}
              title={guidesOn ? "Hide & pause guides" : "Show roaming guides"}
              aria-label={guidesOn ? "Hide and pause guides" : "Show roaming guides"}
              aria-pressed={guidesOn}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-all cursor-pointer active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                guidesOn
                  ? "text-accent-ink bg-accent-soft"
                  : "text-muted hover:text-ink"
              }`}
            >
              {guidesOn ? (
                <Compass className="h-3.5 w-3.5" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>

            {/* Dual-Track Resume Picker Popover */}
            <div ref={resumeMenuRef} className="relative hidden sm:block shrink-0">
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={resumeOpen}
                onMouseEnter={() => {
                  playSfx("tick");
                  emitSoniBotSignal({ type: "heart", active: true });
                }}
                onMouseLeave={() => {
                  emitSoniBotSignal({ type: "heart", active: false });
                }}
                onClick={() => {
                  playSfx("tick");
                  setResumeOpen((prev) => !prev);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink px-3 py-1 font-sans text-[13px] font-semibold text-paper transition-opacity hover:opacity-90 active:scale-95 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <span>Resume</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    resumeOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {resumeOpen && (
                  <motion.div
                    role="menu"
                    aria-label="Choose resume track"
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute right-0 top-full z-[90] mt-2.5 w-64 overflow-hidden rounded-2xl border border-hairline-strong bg-nav-surface p-1.5 backdrop-blur-2xl shadow-[0_18px_48px_-14px_rgba(0,0,0,0.45)]"
                  >
                    {resumeTracks.map((track) => (
                      <a
                        key={track.id}
                        role="menuitem"
                        href={track.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          playSfx("chime");
                          fireClassyConfetti(e.currentTarget);
                          setResumeOpen(false);
                        }}
                        className="group flex items-start justify-between gap-2 rounded-xl px-3 py-2.5 transition-colors hover:bg-hairline"
                      >
                        <div className="min-w-0">
                          <div className="font-sans text-xs font-semibold text-ink group-hover:text-accent-ink transition-colors">
                            {track.label}
                          </div>
                          <div className="mt-0.5 font-mono text-[9.5px] leading-snug text-muted">
                            {track.subtitle}
                          </div>
                        </div>
                        <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-ink" />
                      </a>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden shrink-0 h-7 w-7 items-center justify-center rounded-full text-ink cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Razor-thin glowing scroll progress laser (clipped cleanly inside its own wrapper) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
          >
            <motion.div
              style={{
                scaleX: progressScale,
                transformOrigin: "0% 50%",
                backgroundColor: "var(--accent)",
                boxShadow: "0 0 10px var(--accent)",
              }}
              className="absolute bottom-0 left-0 right-0 h-[1.5px]"
            />
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto mx-4 mt-2 rounded-2xl border border-hairline-strong bg-nav-surface p-3 backdrop-blur-2xl shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id, item.href)}
                  className={`rounded-xl px-4 py-2.5 text-left font-sans text-sm font-medium cursor-pointer ${
                    activeId === item.id
                      ? "bg-hairline text-ink font-semibold"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-1 grid grid-cols-1 gap-1.5 border-t border-hairline pt-2">
                {resumeTracks.map((track) => (
                  <a
                    key={track.id}
                    href={track.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      playSfx("chime");
                      fireClassyConfetti(e.currentTarget);
                      setMobileOpen(false);
                    }}
                    className="flex items-center justify-between rounded-xl bg-ink px-4 py-2.5 font-sans text-xs font-semibold text-paper"
                  >
                    <span>{track.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
