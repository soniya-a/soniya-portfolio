"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type Project } from "@/data/projects";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { ZoneTitleBrackets } from "@/components/SectionGuides";
import { playSfx } from "@/lib/audio";
import { emitSoniBotSignal } from "@/lib/sonibot";

function HudProjectPlate({ project, idx }: { project: Project; idx: number }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  const rx = useSpring(0, { stiffness: 240, damping: 22 });
  const ry = useSpring(0, { stiffness: 240, damping: 22 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(nx * 6);
    rx.set(-ny * 5);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay: idx * 0.08, ease: EDITORIAL_EASE }}
    >
      <div
        ref={wrapRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ perspective: 1200 }}
      >
        <motion.div
          style={prefersReduced ? undefined : { rotateX: rx, rotateY: ry }}
          whileHover={prefersReduced ? undefined : { y: -4 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <Link
            href={project.caseStudyUrl}
            onMouseEnter={() => playSfx("lock")}
            onClick={() => {
              playSfx("whoosh");
              emitSoniBotSignal({ type: "wink" });
            }}
            className="group relative block h-full space-y-5 rounded-[24px] border border-hairline bg-card-surface/55 p-3.5 sm:p-4 backdrop-blur-sm transition-all duration-300 hover:border-accent/70 hover:shadow-[0_0_0_1px_var(--accent-soft),0_20px_48px_-20px_var(--accent-soft)] active:scale-[0.985]"
          >
            {/* Corner Targeting HUD Brackets */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-0.5 -left-0.5 h-3.5 w-3.5 rounded-tl-[4px] border-t-[1.5px] border-l-[1.5px] border-transparent transition-all duration-300 group-hover:border-accent/80 group-hover:-translate-x-1 group-hover:-translate-y-1"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-tr-[4px] border-t-[1.5px] border-r-[1.5px] border-transparent transition-all duration-300 group-hover:border-accent/80 group-hover:translate-x-1 group-hover:-translate-y-1"
            />

            {/* Pure Full-Bleed Screenshot Plate */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-hairline-strong bg-paper-2 transition-all duration-300 group-hover:border-accent/60">
              <Image
                src={project.heroImage.src}
                alt={project.heroImage.alt}
                fill
                loading="eager"
                sizes="(max-width: 768px) 100vw, 50vw"
                className={`${project.heroImage.fitClass} transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]`}
              />

              {/* Fast diagonal laser sweep */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />

              {/* Rising Launch Pill */}
              <div className="pointer-events-none absolute bottom-4 right-4 translate-y-2 opacity-0 transition-all duration-250 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-950/85 px-4 py-1.5 font-display text-xs font-bold tracking-tight text-white backdrop-blur-md ring-1 ring-white/20">
                  <span>Launch</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-cyan-300" />
                </span>
              </div>
            </div>

            {/* Clean Typography Hierarchy */}
            <div className="space-y-2 px-1 pb-1">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] font-bold text-accent-ink">
                    {project.number}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.02em] text-ink transition-colors group-hover:text-accent-ink">
                    {project.title}
                  </h3>
                </div>

                <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors group-hover:text-ink">
                  <span>{project.year}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <p className="font-sans text-sm leading-relaxed text-[var(--muted)]">
                {project.tagline}
              </p>

              <div className="flex flex-wrap gap-2 pt-1.5">
                {project.technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-hairline px-2.5 py-0.5 font-mono text-[10px] text-muted transition-colors group-hover:border-hairline-strong group-hover:text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function WorkSection() {
  return (
    <section
      id="work"
      className="relative border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
          className="mb-14 flex flex-col items-start gap-3"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">
            Selected Work
          </span>
          <ZoneTitleBrackets zoneId="work">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink">
              Things I&apos;ve built
            </h2>
          </ZoneTitleBrackets>
          <p className="max-w-xl text-left font-sans text-sm md:text-base leading-relaxed text-[var(--muted)]">
            Four shipped builds spanning spatial VR, audio DSP, vision, and edge
            hardware.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {featuredProjects.map((project, idx) => (
            <HudProjectPlate key={project.id} project={project} idx={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
