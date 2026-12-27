"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/Icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { ZoneTitleBrackets } from "@/components/SectionGuides";
import { fireClassyConfetti } from "@/lib/confetti";
import { playSfx } from "@/lib/audio";
import { emitSoniBotSignal } from "@/lib/sonibot";
import { profileConfig, resumeTracks } from "@/data/portfolio";

const COPY_SPARKS = [
  { angle: -155, dist: 38, color: "#67E8F9" },
  { angle: -120, dist: 44, color: "#C4B5FD" },
  { angle: -85, dist: 40, color: "#FBCFE8" },
  { angle: -45, dist: 46, color: "#22D3EE" },
  { angle: -15, dist: 38, color: "#A78BFA" },
  { angle: 25, dist: 36, color: "#67E8F9" },
  { angle: 145, dist: 38, color: "#C4B5FD" },
  { angle: 175, dist: 34, color: "#FBCFE8" },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [sparkKey, setSparkKey] = useState(0);
  const prefersReduced = useReducedMotion() ?? false;

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    const triggerEl = e.currentTarget;
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profileConfig.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    if (!prefersReduced) {
      setSparkKey((k) => k + 1);
    }
    fireClassyConfetti(triggerEl);
    playSfx("chime");

    window.setTimeout(() => {
      setCopied(false);
    }, 2400);
  };

  return (
    <section
      id="contact"
      className="relative border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.985 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReduced
              ? { duration: 0.35 }
              : { duration: 0.65, ease: EDITORIAL_EASE }
          }
          className="relative overflow-hidden rounded-[28px] border border-white/12 bg-contact-bg px-7 py-12 text-contact-ink sm:px-14 sm:py-16 lg:py-20 shadow-[0_32px_80px_-28px_rgba(0,0,0,0.45)]"
        >
          {/* Ambient slowly drifting cyan & violet soft bokeh glow */}
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : { x: [0, 32, -18, 0], y: [0, 22, -14, 0], scale: [1, 1.12, 0.96, 1] }
            }
            transition={
              prefersReduced
                ? undefined
                : { duration: 16, repeat: Infinity, ease: "easeInOut" }
            }
            className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full opacity-22 blur-3xl will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(34,211,238,0.85) 0%, transparent 70%)",
            }}
          />
          <motion.div
            aria-hidden="true"
            animate={
              prefersReduced
                ? undefined
                : { x: [0, -28, 20, 0], y: [0, -20, 18, 0], scale: [1, 1.1, 0.94, 1] }
            }
            transition={
              prefersReduced
                ? undefined
                : { duration: 20, repeat: Infinity, ease: "easeInOut" }
            }
            className="pointer-events-none absolute -bottom-28 -left-16 h-80 w-80 rounded-full opacity-20 blur-3xl will-change-transform"
            style={{
              background:
                "radial-gradient(circle, rgba(139,92,246,0.9) 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
            <div className="lg:col-span-7 lg:pr-6 space-y-6">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/65">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                <span>Say Hi</span>
              </div>

              <motion.div
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={
                  prefersReduced
                    ? { duration: 0.3 }
                    : { type: "spring", stiffness: 250, damping: 20, delay: 0.08 }
                }
              >
                <ZoneTitleBrackets zoneId="contact" onDarkSurface>
                  <h2 className="max-w-xl font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-[3.2rem] leading-[1.08]">
                    Let&apos;s build something unforgettable.
                  </h2>
                </ZoneTitleBrackets>
              </motion.div>

              <p className="max-w-lg font-sans text-base leading-relaxed text-white/80">
                Always open to conversations about AI, WebXR, signal processing,
                and 2027 engineering roles.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <div className="relative inline-flex">
                  {/* Micro-sparkles burst on Copy Email click */}
                  {!prefersReduced && sparkKey > 0 && (
                    <span
                      key={sparkKey}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 flex items-center justify-center"
                    >
                      {COPY_SPARKS.map((sp, i) => {
                        const rad = (sp.angle * Math.PI) / 180;
                        return (
                          <motion.span
                            key={i}
                            initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
                            animate={{
                              x: Math.cos(rad) * sp.dist,
                              y: Math.sin(rad) * sp.dist,
                              scale: 0.15,
                              opacity: 0,
                            }}
                            transition={{ duration: 0.58, ease: "easeOut" }}
                            className="absolute h-1.5 w-1.5 rounded-full"
                            style={{
                              backgroundColor: sp.color,
                              boxShadow: `0 0 8px ${sp.color}`,
                            }}
                          />
                        );
                      })}
                    </span>
                  )}

                  <motion.button
                    type="button"
                    whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                    whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    onMouseEnter={() => {
                      playSfx("tick");
                      emitSoniBotSignal({ type: "heart", active: true });
                    }}
                    onMouseLeave={() =>
                      emitSoniBotSignal({ type: "heart", active: false })
                    }
                    onClick={handleCopyEmail}
                    className="relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-zinc-950 transition-colors hover:bg-cyan-50 shadow-[0_10px_30px_-10px_rgba(34,211,238,0.35)] cursor-pointer"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="copied"
                          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.9 }}
                          transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                          className="inline-flex items-center gap-2"
                        >
                          <Check className="h-4 w-4 text-cyan-600" />
                          <span>Copied ✓</span>
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.95 }}
                          transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                          className="inline-flex items-center gap-2.5"
                        >
                          <Copy className="h-4 w-4 opacity-70" />
                          <span>Copy Email — {profileConfig.email}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>

                <motion.a
                  href={`mailto:${profileConfig.email}`}
                  whileHover={prefersReduced ? undefined : { y: -2, scale: 1.02 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                  transition={{ type: "spring", stiffness: 420, damping: 18 }}
                  onMouseEnter={() => {
                    playSfx("tick");
                    emitSoniBotSignal({ type: "heart", active: true });
                  }}
                  onMouseLeave={() =>
                    emitSoniBotSignal({ type: "heart", active: false })
                  }
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-sans text-sm font-medium text-white transition-colors hover:border-cyan-300/60 hover:bg-white/10"
                >
                  <Mail className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" />
                  <span>Open Mail</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-75 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                </motion.a>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 gap-3">
              <Magnetic strength={0.12} className="!block w-full">
                <motion.a
                  href={profileConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all hover:border-cyan-300/45 hover:bg-white/[0.08] hover:shadow-[0_0_24px_-8px_rgba(34,211,238,0.45)]"
                >
                  <div className="flex items-center gap-3.5">
                    <GithubIcon className="h-4 w-4 text-white/85" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                        GitHub
                      </div>
                      <div className="font-sans text-sm font-semibold text-white">
                        {profileConfig.githubHandle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </motion.a>
              </Magnetic>

              <Magnetic strength={0.12} className="!block w-full">
                <motion.a
                  href={profileConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={prefersReduced ? undefined : { y: -2 }}
                  whileTap={prefersReduced ? undefined : { scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all hover:border-cyan-300/45 hover:bg-white/[0.08] hover:shadow-[0_0_24px_-8px_rgba(34,211,238,0.45)]"
                >
                  <div className="flex items-center gap-3.5">
                    <LinkedinIcon className="h-4 w-4 text-white/85" />
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                        LinkedIn
                      </div>
                      <div className="font-sans text-sm font-semibold text-white">
                        in/soniyaj10
                      </div>
                      <div className="font-mono text-[10px] text-sky-300/90 mt-0.5">
                        {profileConfig.linkedinConnections}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                </motion.a>
              </Magnetic>

              {/* Paired Dual-Track Resume Tile */}
              <div
                onMouseEnter={() =>
                  emitSoniBotSignal({ type: "heart", active: true })
                }
                onMouseLeave={() =>
                  emitSoniBotSignal({ type: "heart", active: false })
                }
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 transition-all hover:border-violet-300/45 hover:bg-white/[0.07] hover:shadow-[0_0_24px_-8px_rgba(139,92,246,0.45)]"
              >
                <div className="mb-3 flex items-center gap-3.5">
                  <FileText className="h-4 w-4 text-white/85 shrink-0" />
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-white/55">
                      Resumes (PDF)
                    </div>
                    <div className="font-sans text-sm font-semibold text-white">
                      Choose Track
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {resumeTracks.map((track) => (
                    <motion.a
                      key={track.id}
                      href={track.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={prefersReduced ? undefined : { y: -2, scale: 1.015 }}
                      whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      onClick={(e) => {
                        playSfx("chime");
                        fireClassyConfetti(e.currentTarget);
                      }}
                      className="group inline-flex items-center justify-between gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-3 py-2 font-sans text-xs font-semibold text-white transition-colors hover:border-cyan-300/55 hover:bg-white/[0.12]"
                    >
                      <span className="truncate">{track.shortLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/65 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {copied && (
              <motion.div
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border border-hairline-strong bg-paper px-4 py-2 font-sans text-xs font-medium text-ink shadow-xl"
              >
                <Check className="h-3.5 w-3.5 text-accent-ink" />
                <span>Email copied</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
