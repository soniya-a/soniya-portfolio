"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Maximize2,
  Sparkles,
  Trophy,
  X,
} from "lucide-react";
import {
  achievements,
  type AchievementCategory,
  type AchievementItem,
} from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { ZoneTitleBrackets } from "@/components/SectionGuides";
import { playSfx } from "@/lib/audio";

type TabId = "all" | AchievementCategory;

const TABS: Array<{ id: TabId; label: string }> = [
  { id: "all", label: "All" },
  { id: "hackathons", label: "Hackathons" },
  { id: "certifications", label: "Certifications & Courses" },
];

function AchievementCard({
  item,
  idx,
  onZoom,
}: {
  item: AchievementItem;
  idx: number;
  onZoom: (item: AchievementItem) => void;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rx = useSpring(0, { stiffness: 250, damping: 22 });
  const ry = useSpring(0, { stiffness: 250, damping: 22 });
  const sheenX = useMotionValue(50);
  const sheenY = useMotionValue(50);
  const holoSheen = useMotionTemplate`radial-gradient(260px circle at ${sheenX}% ${sheenY}%, rgba(103,232,249,0.28), rgba(196,181,253,0.18) 38%, rgba(251,207,232,0.12) 60%, transparent 78%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 7.5);
    rx.set(-(py - 0.5) * 6.5);
    sheenX.set(px * 100);
    sheenY.set(py * 100);
  };

  const handleLeave = () => {
    setHovered(false);
    rx.set(0);
    ry.set(0);
    sheenX.set(50);
    sheenY.set(50);
  };

  const isHackathon = item.category === "hackathons";
  const pillLabel = item.isBadgePowerpack
    ? "BADGES"
    : isHackathon
    ? "HACKATHON"
    : "CERTIFICATION";

  const frontImage = item.coverImage ?? item.previewImage;
  const zoomImage = item.previewImage ?? item.coverImage;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, delay: idx * 0.04, ease: EDITORIAL_EASE }}
      className="h-full"
    >
      <div
        ref={wrapRef}
        onMouseEnter={() => {
          setHovered(true);
          playSfx("tick");
        }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ perspective: 1200 }}
        className="h-full"
      >
        <motion.article
          style={
            prefersReduced
              ? undefined
              : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }
          }
          whileHover={prefersReduced ? undefined : { y: -5 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="group relative flex h-full flex-col rounded-[22px] border border-hairline bg-card-surface/75 p-4 backdrop-blur-xl transition-colors duration-300 hover:border-accent/75 hover:shadow-[0_0_0_1px_var(--accent-soft),0_22px_52px_-22px_var(--accent-soft)]"
        >
          {/* Outward-expanding HUD corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-0.5 -left-0.5 h-3.5 w-3.5 rounded-tl-[4px] border-t-[1.5px] border-l-[1.5px] border-transparent transition-all duration-300 group-hover:border-accent/80 group-hover:-translate-x-1 group-hover:-translate-y-1"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-tr-[4px] border-t-[1.5px] border-r-[1.5px] border-transparent transition-all duration-300 group-hover:border-accent/80 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -left-0.5 h-3.5 w-3.5 rounded-bl-[4px] border-b-[1.5px] border-l-[1.5px] border-transparent transition-all duration-300 group-hover:border-accent/80 group-hover:-translate-x-1 group-hover:translate-y-1"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-br-[4px] border-b-[1.5px] border-r-[1.5px] border-transparent transition-all duration-300 group-hover:border-accent/80 group-hover:translate-x-1 group-hover:translate-y-1"
          />

          {/* 2030 Holographic Collectible Cover Frame */}
          <button
            type="button"
            onClick={() => {
              if (!zoomImage) return;
              playSfx("lock");
              onZoom(item);
            }}
            aria-label={
              item.previewImage
                ? `Zoom original ${item.title} certificate`
                : `Preview ${item.title} collectible cover`
            }
            className="group/img relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-hairline-strong bg-paper-2/90 cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {frontImage && (
              <Image
                src={frontImage}
                alt={`${item.title} — ${item.issuer} collectible cover`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="rounded-2xl object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/img:scale-[1.04]"
              />
            )}

            {/* Cursor-reactive iridescent holographic foil glow */}
            {!prefersReduced && (
              <motion.span
                aria-hidden="true"
                style={{ background: holoSheen }}
                className={`pointer-events-none absolute inset-0 rounded-2xl mix-blend-screen transition-opacity duration-300 ${
                  hovered ? "opacity-100" : "opacity-0"
                }`}
              />
            )}

            {/* Diagonal iridescent sheen sweep */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-200/25 via-50% to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
            />

            {/* Subtle top glass rim */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15"
            />

            <span className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950/75 text-white opacity-0 backdrop-blur-md ring-1 ring-white/15 transition-opacity duration-200 group-hover/img:opacity-100">
              <Maximize2 className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Meta & Authentic Verification Actions */}
          <div className="mt-4 flex flex-1 flex-col justify-between gap-4 px-1.5">
            <div className="space-y-1.5">
              <div className="flex min-w-0 items-center justify-between gap-2">
                <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-hairline bg-paper px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.06em] text-accent-ink">
                  {item.isBadgePowerpack ? (
                    <Sparkles className="h-2.5 w-2.5 shrink-0" />
                  ) : isHackathon ? (
                    <Trophy className="h-2.5 w-2.5 shrink-0" />
                  ) : (
                    <Award className="h-2.5 w-2.5 shrink-0" />
                  )}
                  <span>{pillLabel}</span>
                </span>
                <span className="shrink-0 font-mono text-[9.5px] leading-none text-muted whitespace-nowrap">
                  {item.date}
                </span>
              </div>

              <h3 className="font-display text-lg font-bold tracking-tight text-ink leading-snug">
                {item.title}
              </h3>

              <p className="font-sans text-sm leading-relaxed text-[var(--muted)]">
                {item.subtitle} · {item.issuer}
              </p>

              {item.credentialCode && (
                <div className="pt-0.5">
                  <span className="inline-flex whitespace-nowrap items-center rounded-full border border-hairline bg-paper-2 px-2.5 py-0.5 font-mono text-[10px] text-ink-soft">
                    Code: {item.credentialCode}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-hairline pt-3">
              <a
                href={item.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playSfx("whoosh")}
                className="inline-flex items-center gap-1.5 whitespace-nowrap font-sans text-xs font-semibold text-ink transition-colors hover:text-accent-ink"
              >
                <span>{item.originalLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {zoomImage && (
                <button
                  type="button"
                  onClick={() => {
                    playSfx("pop");
                    onZoom(item);
                  }}
                  className="font-mono text-[10px] uppercase tracking-wider text-muted transition-colors hover:text-ink cursor-pointer"
                >
                  Zoom
                </button>
              )}
            </div>
          </div>
        </motion.article>
      </div>
    </motion.div>
  );
}

export function AchievementsSection() {
  const [activeTab, setActiveTab] = useState<TabId>("all");
  const [lightboxItem, setLightboxItem] = useState<AchievementItem | null>(
    null
  );

  const visibleItems =
    activeTab === "all"
      ? achievements
      : achievements.filter((item) => item.category === activeTab);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxItem]);

  const lightboxImage = lightboxItem?.previewImage ?? lightboxItem?.coverImage;

  return (
    <section
      id="achievements"
      className="relative border-t border-hairline py-24 sm:py-28 lg:py-32 scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header & layoutId Filter Tabs */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">
              Verified Proof
            </span>
            <div>
              <ZoneTitleBrackets zoneId="achievements">
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink">
                  Hackathons &amp; Certifications
                </h2>
              </ZoneTitleBrackets>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter achievements"
            className="inline-flex flex-wrap gap-1 border-b border-hairline"
          >
            {TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => {
                    playSfx("whoosh");
                    setActiveTab(tab.id);
                  }}
                  className={`relative whitespace-nowrap px-4 py-2.5 font-sans text-sm font-medium transition-colors cursor-pointer ${
                    selected ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {tab.label}
                  {selected && (
                    <motion.span
                      layoutId="achievements-tab-line"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px]"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D-Tilt Holographic Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => (
              <AchievementCard
                key={item.id}
                item={item}
                idx={idx}
                onZoom={setLightboxItem}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Click-to-Zoom (Always displays authentic original certificate when available) */}
      <AnimatePresence>
        {lightboxItem && lightboxImage && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightboxItem.title} certificate preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col gap-3"
            >
              <div className="flex items-center justify-between gap-4 text-white">
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base sm:text-lg font-bold">
                    {lightboxItem.title}
                  </h3>
                  <p className="font-mono text-[11px] text-white/70">
                    {lightboxItem.issuer} · {lightboxItem.date}
                    {lightboxItem.credentialCode
                      ? ` · Code: ${lightboxItem.credentialCode}`
                      : ""}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={lightboxItem.originalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3 py-1.5 font-sans text-xs font-medium text-white hover:bg-white/20"
                  >
                    <span>{lightboxItem.originalLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setLightboxItem(null)}
                    aria-label="Close preview"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative h-[70vh] w-full overflow-hidden rounded-2xl border border-white/15 bg-zinc-950">
                <Image
                  src={lightboxImage}
                  alt={lightboxItem.title}
                  fill
                  sizes="100vw"
                  className="object-contain p-3"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
