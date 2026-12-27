"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { architectureSystems } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { ZoneTitleBrackets } from "@/components/SectionGuides";
import { playSfx } from "@/lib/audio";
import { emitSoniBotSignal } from "@/lib/sonibot";

export function ArchitectureSection() {
  const [selectedSystemId, setSelectedSystemId] = useState(
    architectureSystems[0].id
  );
  const [selectedStageIndex, setSelectedStageIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  const activeSystem =
    architectureSystems.find((s) => s.id === selectedSystemId) ??
    architectureSystems[0];
  const activeStage =
    activeSystem.stages[selectedStageIndex] ?? activeSystem.stages[0];

  const handleSelectSystem = (id: (typeof architectureSystems)[number]["id"]) => {
    playSfx("whoosh");
    setSelectedSystemId(id);
    setSelectedStageIndex(0);
  };

  return (
    <section
      id="architecture"
      className="relative border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Minimal Underline Tabs */}
        <div className="mb-12 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              System Design
            </span>
            <div>
              <ZoneTitleBrackets zoneId="architecture">
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink">
                  How they work
                </h2>
              </ZoneTitleBrackets>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="System Architecture Selector"
            className="flex flex-wrap gap-1 border-b border-hairline"
          >
            {architectureSystems.map((sys) => {
              const isSelected = sys.id === activeSystem.id;
              return (
                <button
                  key={sys.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectSystem(sys.id)}
                  className={`relative px-4 py-2.5 font-sans text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {sys.title}
                  {isSelected && (
                    <motion.span
                      layoutId="arch-tab-line"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute bottom-[-1px] left-0 right-0 h-[1.5px]"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Calm Hairline Architecture Frame */}
        <div className="rounded-[24px] border border-hairline-strong bg-card-surface p-6 sm:p-8 backdrop-blur-xl">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
            <div className="space-y-0.5">
              <h3 className="font-display text-lg font-semibold text-ink">
                {activeSystem.subtitle}
              </h3>
              <p className="font-mono text-[11px] text-muted">
                {activeSystem.packetLabel}
              </p>
            </div>

            <Link
              href={`/projects/${activeSystem.id}`}
              onClick={() => emitSoniBotSignal({ type: "wink" })}
              className="group inline-flex items-center gap-1.5 font-sans text-xs font-medium text-ink transition-opacity hover:opacity-75 whitespace-nowrap"
            >
              <span>Full case study</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* 4-Stage Pipeline Conduit */}
          <div className="relative my-8">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute top-1/2 left-[8%] right-[8%] -translate-y-1/2 h-px bg-hairline-strong overflow-hidden"
            >
              {!prefersReduced && (
                <motion.div
                  key={activeSystem.id}
                  initial={{ x: "-30%" }}
                  animate={{ x: "130%" }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="h-full w-28"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, var(--accent), transparent)",
                  }}
                />
              )}
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {activeSystem.stages.map((stage, idx) => {
                const isStageActive = idx === selectedStageIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onMouseEnter={() => playSfx("tick")}
                    onClick={() => {
                      playSfx("pop");
                      setSelectedStageIndex(idx);
                    }}
                    aria-pressed={isStageActive}
                    className={`rounded-2xl border p-4 text-left transition-all active:scale-[0.98] cursor-pointer ${
                      isStageActive
                        ? "border-accent bg-paper shadow-sm"
                        : "border-hairline bg-paper/45 hover:border-hairline-strong"
                    }`}
                  >
                    <div className="font-mono text-[10px] text-accent-ink">
                      {stage.step}
                    </div>
                    <div className="mt-1.5 font-display text-sm font-semibold text-ink">
                      {stage.label}
                    </div>
                    <div className="mt-3 font-mono text-[10px] text-muted truncate">
                      {stage.technology}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quiet Stage Inspector */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStage.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 md:grid-cols-3"
            >
              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Input
                </div>
                <p className="font-sans text-[15px] leading-relaxed text-ink">
                  {activeStage.input}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-accent-ink">
                  Process
                </div>
                <p className="font-sans text-[15px] leading-relaxed text-ink">
                  {activeStage.process}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
                  Output &amp; Trade-off
                </div>
                <p className="font-sans text-[15px] leading-relaxed text-ink">
                  {activeStage.output}
                </p>
                <p className="pt-1 font-sans text-sm leading-relaxed text-muted">
                  {activeStage.tradeoff}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
