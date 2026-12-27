"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from "lucide-react";
import type { ProjectScreenshot } from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";

interface ProjectGalleryProps {
  title: string;
  screenshots: ProjectScreenshot[];
}

export function ProjectGallery({ title, screenshots }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = screenshots.length;
  const current = screenshots[activeIndex] ?? screenshots[0];

  const goTo = useCallback(
    (nextIndex: number) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(nextIndex >= activeIndex ? 1 : -1);
      setActiveIndex(wrapped);
    },
    [activeIndex, total]
  );

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, handlePrev, handleNext]);

  if (!screenshots.length || !current) return null;

  return (
    <section className="space-y-4">
      {/* Gallery Frame */}
      <div className="rounded-3xl border border-hairline-strong bg-card-surface p-4 sm:p-6 backdrop-blur-xl shadow-[0_14px_40px_-18px_rgba(17,17,20,0.16)] theme-transition">
        {/* Top Bar: Step Counter + Lightbox Trigger */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
          <div className="flex items-center gap-2 text-xs text-ink">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: "var(--accent)" }}
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider">
              {title} Walkthrough
            </span>
            <span className="font-mono text-[11px] text-muted">
              ({String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")})
            </span>
          </div>

          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-full border border-hairline-strong bg-paper px-3 py-1 font-sans text-xs font-medium text-ink transition-colors hover:bg-paper-2 cursor-pointer"
          >
            <Maximize2 className="h-3 w-3 text-accent-ink" />
            <span>Zoom View</span>
          </button>
        </div>

        {/* Main Screenshot Stage (crisp border frame so light screenshots stand out sharply) */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline-strong bg-paper-2/90 shadow-[inset_0_1px_2px_rgba(17,17,16,0.06),0_4px_20px_-6px_rgba(17,17,16,0.1)] theme-transition">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={current.src}
              custom={direction}
              initial={{ opacity: 0, x: direction * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -24 }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
              onClick={() => setLightboxOpen(true)}
              className="relative h-full w-full cursor-zoom-in"
            >
              <Image
                src={current.src}
                alt={current.caption}
                fill
                sizes="(max-width: 1024px) 100vw, 960px"
                priority={activeIndex === 0}
                className="object-contain p-2.5 sm:p-4 drop-shadow-[0_6px_18px_rgba(17,17,16,0.14)]"
              />
            </motion.div>
          </AnimatePresence>

          {/* Prev / Next Overlay Arrows */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous screenshot"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong bg-paper/90 text-ink shadow-md backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next screenshot"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-hairline-strong bg-paper/90 text-ink shadow-md backdrop-blur-md transition-transform hover:scale-105 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Clickable Step Pills */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[15px] leading-relaxed text-ink-soft">
            {current.caption}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {screenshots.map((shot, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative whitespace-nowrap rounded-full px-3 py-1 font-sans text-xs font-medium transition-colors cursor-pointer ${
                    isActive
                      ? "text-paper font-semibold"
                      : "border border-hairline bg-paper text-ink-soft hover:border-hairline-strong hover:text-ink"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId={`gallery-pill-${title}`}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-ink theme-transition"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span className="font-mono text-[10px] opacity-75">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{shot.stepLabel}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Click-to-Zoom Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} screenshot lightbox`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-6xl flex-col gap-3"
            >
              {/* Lightbox Header */}
              <div className="flex items-center justify-between text-white">
                <div className="font-sans text-sm">
                  <span className="font-semibold">{title}</span>{" "}
                  <span className="font-mono text-xs text-white/75">
                    — {String(activeIndex + 1).padStart(2, "0")}/
                    {String(total).padStart(2, "0")}
                  </span>{" "}
                  <span className="text-white/85">• {current.caption}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Zoomed Image Container */}
              <div className="relative h-[72vh] w-full overflow-hidden rounded-2xl border border-white/15 bg-zinc-950">
                <Image
                  src={current.src}
                  alt={current.caption}
                  fill
                  sizes="100vw"
                  className="object-contain p-2 sm:p-4"
                />

                {total > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white hover:bg-black/80 cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
