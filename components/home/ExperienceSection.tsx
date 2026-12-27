"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Cpu, GraduationCap, Layers, Sparkles } from "lucide-react";
import { experienceTimeline, type ExperienceItem } from "@/data/portfolio";
import { ZoneTitleBrackets } from "@/components/SectionGuides";
import { playSfx } from "@/lib/audio";

function SkillTreeCard({
  item,
  idx,
}: {
  item: ExperienceItem;
  idx: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rx = useSpring(0, { stiffness: 260, damping: 24 });
  const ry = useSpring(0, { stiffness: 260, damping: 24 });

  const Icon =
    item.type === "Education"
      ? GraduationCap
      : item.type === "Internship"
      ? Cpu
      : item.type === "Training"
      ? Sparkles
      : Layers;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(nx * 4.5);
    rx.set(-ny * 3.5);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -12, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        prefersReduced
          ? { duration: 0.35, delay: idx * 0.04 }
          : { type: "spring", stiffness: 260, damping: 22, delay: idx * 0.07 }
      }
      className="relative"
    >
      {/* Bubbly Spring Pop-In Milestone Node Marker */}
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? { opacity: 0 } : { scale: 0, rotate: -28 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        whileHover={prefersReduced ? undefined : { scale: 1.18, rotate: 8 }}
        transition={
          prefersReduced
            ? { duration: 0.25 }
            : { type: "spring", stiffness: 380, damping: 16, delay: idx * 0.07 + 0.08 }
        }
        className="absolute -left-[35px] sm:-left-[47px] top-7 flex h-7 w-7 items-center justify-center rounded-full border border-accent/70 bg-paper text-accent-ink shadow-[0_0_16px_-2px_var(--accent)]"
      >
        <Icon className="h-3.5 w-3.5" />
      </motion.span>

      <div
        ref={cardRef}
        onMouseEnter={() => playSfx("tick")}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ perspective: 1200 }}
      >
        <motion.div
          style={prefersReduced ? undefined : { rotateX: rx, rotateY: ry }}
          whileHover={prefersReduced ? undefined : { y: -3 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
          className="group relative overflow-hidden rounded-[22px] border border-hairline-strong bg-card-surface/75 p-5 sm:p-7 backdrop-blur-xl transition-colors duration-300 hover:border-accent/70 hover:shadow-[0_0_0_1px_var(--accent-soft),0_18px_46px_-20px_var(--accent-soft)]"
        >
          {/* Soft outward corner brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-transparent transition-all duration-300 group-hover:border-accent/75 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b border-r border-transparent transition-all duration-300 group-hover:border-accent/75 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
          />

          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:gap-8">
            <div className="flex flex-row items-center justify-between gap-2 lg:w-36 lg:shrink-0 lg:flex-col lg:items-start lg:justify-start">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                {item.period}
              </span>
              <span className="inline-flex items-center whitespace-nowrap rounded-full border border-hairline bg-paper px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-ink">
                {item.type}
              </span>
            </div>

            <div className="min-w-0 flex-1 space-y-1.5">
              {item.logo && (
                <div className="pb-1">
                  <a
                    href={item.organizationUrl ?? undefined}
                    target={item.organizationUrl ? "_blank" : undefined}
                    rel={item.organizationUrl ? "noopener noreferrer" : undefined}
                    aria-label={item.organization}
                    className="inline-flex items-center rounded-xl border border-hairline bg-white px-2.5 py-1.5 shadow-sm transition-transform hover:scale-[1.03]"
                  >
                    <Image
                      src={item.logo}
                      alt={`${item.organization} logo`}
                      width={126}
                      height={36}
                      className="h-6 w-auto object-contain"
                    />
                  </a>
                </div>
              )}
              <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-ink transition-colors group-hover:text-accent-ink leading-snug">
                {item.role}
              </h3>
              {item.organizationUrl ? (
                <a
                  href={item.organizationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playSfx("tick")}
                  className="inline-flex items-center gap-1 font-sans text-sm font-medium text-ink-soft transition-colors hover:text-accent-ink"
                >
                  <span>{item.organization}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              ) : (
                <div className="font-sans text-sm font-medium text-ink-soft">
                  {item.organization}
                </div>
              )}
              <p className="pt-1 font-sans text-sm leading-relaxed text-[var(--muted)]">
                {item.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-start gap-1.5 content-start lg:w-52 lg:shrink-0 lg:justify-end">
              {item.highlights.map((tag) => (
                <motion.span
                  key={tag}
                  whileHover={prefersReduced ? undefined : { y: -3, scale: 1.07 }}
                  transition={{ type: "spring", stiffness: 460, damping: 14 }}
                  className="whitespace-nowrap cursor-default rounded-full border border-hairline bg-paper/70 px-2.5 py-0.5 font-mono text-[9.5px] text-muted transition-colors group-hover:border-hairline-strong group-hover:text-ink hover:border-accent/60 hover:text-accent-ink"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

export function ExperienceSection() {
  const railRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ["start 80%", "end 62%"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
  });

  return (
    <section
      id="experience"
      className="relative border-t border-hairline py-24 sm:py-28 lg:py-32 scroll-mt-20"
    >
      <span id="education" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 flex flex-col items-start gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">
            Background
          </span>
          <ZoneTitleBrackets zoneId="experience">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink">
              Experience &amp; Education
            </h2>
          </ZoneTitleBrackets>
          <p className="max-w-xl text-left font-sans text-sm md:text-base leading-relaxed text-[var(--muted)]">
            A progression from electronics and diploma hardware labs into IoT,
            full-stack apps, and applied AI engineering.
          </p>
        </div>

        {/* Gaming Skill-Tree Timeline Rail */}
        <div ref={railRef} className="relative pl-10 sm:pl-14">
          <div
            aria-hidden="true"
            className="absolute left-[13px] sm:left-[21px] top-4 bottom-4 w-[2px] rounded-full bg-hairline-strong"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : lineScale,
              transformOrigin: "50% 0%",
              backgroundColor: "var(--accent)",
              boxShadow: "0 0 14px var(--accent)",
            }}
            className="absolute left-[13px] sm:left-[21px] top-4 bottom-4 w-[2px] rounded-full"
          />

          <div className="space-y-5">
            {experienceTimeline.map((item, idx) => (
              <SkillTreeCard key={item.id} item={item} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
