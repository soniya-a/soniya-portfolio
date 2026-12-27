"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type Project } from "@/data/projects";
import { skillGroups, type SkillItem } from "@/data/portfolio";
import { ZoneTitleBrackets } from "@/components/SectionGuides";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { playSfx } from "@/lib/audio";
import { emitSoniBotSignal } from "@/lib/sonibot";

type FilterId = "all" | Project["id"];

export function SkillsSection() {
  const [selectedProject, setSelectedProject] = useState<FilterId>("all");
  const [activeSkill, setActiveSkill] = useState<SkillItem>(
    skillGroups[0].skills[0]
  );

  const visibleProofIds: Project["id"][] =
    selectedProject === "all" ? activeSkill.projects : [selectedProject];

  const selectDspSkill = useCallback(() => {
    setSelectedProject("all");
    const dspSkill = skillGroups
      .flatMap((g) => g.skills)
      .find((s) => s.name === "Librosa Audio DSP");
    if (dspSkill) {
      setActiveSkill(dspSkill);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("soniya-select-dsp", selectDspSkill);
    return () => window.removeEventListener("soniya-select-dsp", selectDspSkill);
  }, [selectDspSkill]);

  return (
    <section
      id="skills"
      className="relative border-t border-hairline py-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              Capabilities
            </span>
            <div>
              <ZoneTitleBrackets zoneId="skills">
                <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-[-0.03em] text-ink">
                  My toolkit
                </h2>
              </ZoneTitleBrackets>
            </div>
          </div>

          {/* Quiet Filter Tabs */}
          <div
            role="group"
            aria-label="Filter toolkit by project"
            className="flex flex-wrap gap-1 border-b border-hairline"
          >
            <button
              type="button"
              onClick={() => {
                playSfx("whoosh");
                setSelectedProject("all");
              }}
              className={`relative px-3.5 py-2 font-sans text-sm font-medium transition-colors cursor-pointer ${
                selectedProject === "all"
                  ? "text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              All
              {selectedProject === "all" && (
                <motion.span
                  layoutId="skill-tab-line"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute bottom-[-1px] left-0 right-0 h-[1.5px]"
                  style={{ backgroundColor: "var(--accent)" }}
                />
              )}
            </button>
            {featuredProjects.map((project) => {
              const isSelected = selectedProject === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => {
                    playSfx("whoosh");
                    setSelectedProject(project.id);
                    const match = skillGroups
                      .flatMap((g) => g.skills)
                      .find((s) => s.projects.includes(project.id));
                    if (match) setActiveSkill(match);
                  }}
                  className={`relative whitespace-nowrap px-3.5 py-2 font-sans text-sm font-medium transition-colors cursor-pointer ${
                    isSelected ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {project.title}
                  {isSelected && (
                    <motion.span
                      layoutId="skill-tab-line"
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

        {/* Clean 3-Column Hairline Matrix */}
        <div id="toolkit-matrix" className="grid grid-cols-1 gap-8 lg:grid-cols-3 scroll-mt-24">
          {skillGroups.map((group) => (
            <div key={group.id} className="space-y-4">
              <div className="border-b border-hairline pb-3">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {group.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const matches =
                    selectedProject === "all" ||
                    skill.projects.includes(selectedProject);
                  const isActive = activeSkill.name === skill.name;

                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onMouseEnter={() => {
                        setActiveSkill(skill);
                        playSfx("tick");
                      }}
                      onFocus={() => setActiveSkill(skill)}
                      onClick={() => {
                        setActiveSkill(skill);
                        playSfx("pop");
                      }}
                      className={`rounded-full border px-3.5 py-2 font-sans text-sm transition-all active:scale-[0.97] cursor-pointer ${
                        isActive
                          ? "border-accent bg-accent-soft text-ink font-medium"
                          : matches
                          ? "border-hairline-strong bg-card-surface text-ink-soft hover:border-ink/40 hover:text-ink"
                          : "border-hairline bg-transparent text-muted opacity-55 hover:opacity-100"
                      }`}
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Proof Readout */}
        <div className="mt-10 rounded-[20px] border border-hairline-strong bg-card-surface p-5 sm:p-6 backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeSkill.name}-${selectedProject}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
              className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="space-y-1 max-w-2xl">
                <div className="font-display text-base font-semibold text-ink">
                  {activeSkill.name}
                </div>
                <p className="font-sans text-[15px] leading-relaxed text-ink-soft">
                  {activeSkill.context}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {visibleProofIds.map((pid) => {
                  const proj = featuredProjects.find((p) => p.id === pid);
                  if (!proj) return null;
                  return (
                    <Link
                      key={pid}
                      href={proj.caseStudyUrl}
                      onClick={() => emitSoniBotSignal({ type: "wink" })}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-hairline-strong px-3.5 py-1.5 font-sans text-xs font-medium text-ink transition-colors hover:border-accent"
                    >
                      <span>{proj.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
