"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { playBounceNote, playSfx } from "@/lib/audio";
import { emitSoniBotSignal } from "@/lib/sonibot";
import { fireClassyConfetti } from "@/lib/confetti";
import { profileConfig } from "@/data/portfolio";

const ROLES = [
  "AI & ML Engineer",
  "WebXR Builder",
  "Audio DSP Creator",
  "Full-Stack Developer",
] as const;

const DISPLAY_CHARS = "SONIYA J".split("");

interface BouncingLetterProps {
  char: string;
  index: number;
  prefersReduced: boolean | null;
}

function BouncingLetter({ char, index, prefersReduced }: BouncingLetterProps) {
  const [bounceCount, setBounceCount] = useState(0);
  const [hovered, setHovered] = useState(false);

  if (char === " ") {
    return <span className="inline-block w-[0.26em]">&nbsp;</span>;
  }

  const triggerBounce = () => {
    setBounceCount((c) => c + 1);
    playBounceNote(index);
  };

  return (
    <motion.span
      data-bounce-letter="true"
      role="button"
      tabIndex={0}
      aria-label={char}
      onMouseEnter={() => {
        setHovered(true);
        playBounceNote(index);
      }}
      onMouseLeave={() => setHovered(false)}
      onClick={triggerBounce}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          triggerBounce();
        }
      }}
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, y: 42, rotateX: -75, scale: 0.86 }
      }
      animate={
        prefersReduced
          ? { opacity: 1 }
          : bounceCount > 0
          ? {
              opacity: 1,
              y: [0, -34, 8, -14, 0],
              scale: [1, 1.24, 0.92, 1.06, 1],
              rotate: [0, index % 2 === 0 ? -9 : 9, index % 2 === 0 ? 5 : -5, 0],
              rotateX: 0,
            }
          : hovered
          ? { opacity: 1, y: -12, scale: 1.1, rotateX: 0 }
          : { opacity: 1, y: 0, scale: 1, rotate: 0, rotateX: 0 }
      }
      key={bounceCount}
      transition={
        bounceCount > 0
          ? { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
          : hovered
          ? { type: "spring", stiffness: 560, damping: 14 }
          : {
              duration: 0.58,
              delay: 0.05 + index * 0.045,
              ease: [0.16, 1, 0.3, 1],
            }
      }
      style={{
        color: hovered || bounceCount > 0 ? "var(--accent-ink)" : "var(--ink)",
        textShadow: hovered
          ? "0 0 26px var(--accent-soft)"
          : "none",
      }}
      className="inline-block origin-bottom cursor-pointer select-none outline-none transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-accent rounded-md"
    >
      {char}
    </motion.span>
  );
}

export function Hero() {
  const { scrollToSection, theme } = usePortfolio();
  const isWarmTheme = theme === "warm-editorial" || theme === "velvet-rose";
  const sectionRef = useRef<HTMLElement | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  useEffect(() => {
    if (prefersReduced) return;
    const id = window.setInterval(() => {
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [prefersReduced]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[84vh] items-center py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-5xl px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left: Clean Bold Stylish Syne Typography */}
          <motion.div
            style={prefersReduced ? undefined : { y: copyY }}
            className="min-w-0 lg:col-span-6 xl:col-span-7 space-y-6"
          >
            {/* Status Tag */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-muted"
            >
              <span
                className="h-2 w-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--accent)" }}
              />
              <span>Open · 2027 AI &amp; Software Roles</span>
            </motion.div>

            {/* Interactive Up-and-Down Bouncing SONIYA J */}
            <div className="space-y-2.5">
              <h1
                aria-label="SONIYA J"
                style={{ perspective: 900 }}
                className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.98] whitespace-nowrap text-[clamp(2.25rem,9.2vw,4.15rem)] sm:text-[clamp(3.25rem,7.2vw,4.6rem)] lg:text-[clamp(3.05rem,4.7vw,4.85rem)]"
              >
                {DISPLAY_CHARS.map((ch, idx) => (
                  <BouncingLetter
                    key={idx}
                    char={ch}
                    index={idx}
                    prefersReduced={prefersReduced}
                  />
                ))}
              </h1>

              {/* Quiet Playful Interaction Prompt */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                <div
                  className="flex items-center gap-2 font-display text-lg sm:text-xl font-bold text-accent-ink h-7 overflow-hidden"
                  aria-live="polite"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLES[roleIndex]}
                      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -14 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                    >
                      {ROLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                  [ Hover / click letters to bounce ]
                </span>
              </div>
            </div>

            {/* Crisp Modern Pitch */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: EDITORIAL_EASE }}
              className="max-w-lg font-sans text-base sm:text-lg leading-[1.65] text-ink-soft"
            >
              I build intelligent systems across WebXR, Carnatic audio DSP,
              computer vision, and Raspberry Pi edge hardware.
            </motion.p>

            {/* Magnetic Gaming-Tactile CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.32, ease: EDITORIAL_EASE }}
              className="flex flex-wrap items-center gap-5 pt-2"
            >
              <Magnetic>
                <button
                  type="button"
                  onMouseEnter={() => playSfx("tick")}
                  onClick={() => {
                    playSfx("whoosh");
                    scrollToSection("#work");
                  }}
                  className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-ink px-7 py-3.5 font-display text-sm font-bold tracking-tight text-paper shadow-[0_14px_34px_-10px_rgba(0,0,0,0.4)] transition-transform active:scale-95 cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-300/35 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative z-10">Explore work</span>
                  <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </Magnetic>

              <Magnetic>
                <a
                  href={profileConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => {
                    playSfx("tick");
                    emitSoniBotSignal({ type: "heart", active: true });
                  }}
                  onMouseLeave={() => {
                    emitSoniBotSignal({ type: "heart", active: false });
                  }}
                  onClick={(e) => {
                    playSfx("chime");
                    fireClassyConfetti(e.currentTarget);
                  }}
                  className="group inline-flex items-center gap-1.5 border-b border-hairline-strong pb-1 font-display text-sm font-bold tracking-tight text-ink transition-all hover:border-accent hover:text-accent-ink active:scale-95"
                >
                  <span>Resume</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right: Compact Unrotated Portrait Frame with Theme-Adaptive Outer L-Brackets */}
          <motion.div
            style={prefersReduced ? undefined : { y: portraitY }}
            className="lg:col-span-6 xl:col-span-5 flex flex-col items-center lg:items-end"
          >
            <div className="flex flex-col items-center">
              <div className="group relative w-[290px] sm:w-[320px]">
                {/* Minimalist Outer Corner L-Bracket Ticks (10px outside frame, shift outward 3px on hover) */}
                <span
                  aria-hidden="true"
                  style={{
                    borderColor: "var(--accent)",
                    boxShadow: "0 0 10px var(--accent-soft)",
                  }}
                  className="pointer-events-none absolute -top-[10px] -left-[10px] h-[15px] w-[15px] rounded-tl-[2px] border-t-[1.5px] border-l-[1.5px] opacity-70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[3px] group-hover:-translate-y-[3px] group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  style={{
                    borderColor: "var(--accent)",
                    boxShadow: "0 0 10px var(--accent-soft)",
                  }}
                  className="pointer-events-none absolute -top-[10px] -right-[10px] h-[15px] w-[15px] rounded-tr-[2px] border-t-[1.5px] border-r-[1.5px] opacity-70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px] group-hover:-translate-y-[3px] group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  style={{
                    borderColor: "var(--accent)",
                    boxShadow: "0 0 10px var(--accent-soft)",
                  }}
                  className="pointer-events-none absolute -bottom-[10px] -left-[10px] h-[15px] w-[15px] rounded-bl-[2px] border-b-[1.5px] border-l-[1.5px] opacity-70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-[3px] group-hover:translate-y-[3px] group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  style={{
                    borderColor: "var(--accent)",
                    boxShadow: "0 0 10px var(--accent-soft)",
                  }}
                  className="pointer-events-none absolute -bottom-[10px] -right-[10px] h-[15px] w-[15px] rounded-br-[2px] border-b-[1.5px] border-r-[1.5px] opacity-70 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px] group-hover:translate-y-[3px] group-hover:opacity-100"
                />

                <motion.div
                  initial={{ opacity: 0, scale: 0.96, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  whileHover={prefersReduced ? undefined : { scale: 1.015, y: -3 }}
                  transition={{
                    opacity: { duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
                    y: { type: "spring", stiffness: 280, damping: 24 },
                    scale: { type: "spring", stiffness: 280, damping: 24 },
                  }}
                  className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.8rem] bg-paper-2 shadow-[0_24px_60px_-18px_rgba(24,20,18,0.18)]"
                >
                  {!portraitFailed ? (
                    <Image
                      src={profileConfig.portraitUrl}
                      alt="Portrait of Soniya J"
                      fill
                      priority
                      sizes="(max-width: 640px) 290px, 320px"
                      onError={() => setPortraitFailed(true)}
                      style={
                        isWarmTheme
                          ? {
                              filter:
                                "sepia(0.07) saturate(1.03) brightness(1.02) contrast(0.99)",
                            }
                          : undefined
                      }
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-4xl font-extrabold text-ink">
                      SJ
                    </div>
                  )}

                  {/* Very subtle warm veil on light themes so grey backdrop blends gently with cream */}
                  {isWarmTheme && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 mix-blend-multiply"
                      style={{ backgroundColor: "rgba(248, 240, 228, 0.14)" }}
                    />
                  )}
                </motion.div>
              </div>

              <p className="mt-6 text-center font-mono text-[10.5px] sm:text-[11px] uppercase tracking-[0.12em] text-muted whitespace-nowrap">
                B.E. ECE · MIT Mysore · 2027
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
