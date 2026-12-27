"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { additionalGitHubBuilds } from "@/data/projects";
import { profileConfig } from "@/data/portfolio";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { playSfx } from "@/lib/audio";
import { emitSoniBotSignal } from "@/lib/sonibot";

export function MoreGitHubSection() {
  return (
    <section
      id="more-github"
      className="relative py-12 sm:py-16"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-[24px] border border-hairline-strong bg-card-surface/65 p-5 sm:p-7 backdrop-blur-xl">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-hairline-strong bg-paper text-ink">
                <GithubIcon className="h-4 w-4" />
              </span>
              <div>
                <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                  More on GitHub
                </h3>
                <p className="font-sans text-xs text-[var(--muted)]">
                  Additional prototypes, experiments, and coursework builds on{" "}
                  {profileConfig.githubHandle}.
                </p>
              </div>
            </div>

            <a
              href={profileConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => playSfx("tick")}
              onClick={() => playSfx("whoosh")}
              className="group inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-hairline-strong bg-paper px-4 py-1.5 font-sans text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent-ink whitespace-nowrap"
            >
              <span>Explore profile</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {additionalGitHubBuilds.map((repo, idx) => (
              <motion.a
                key={repo.id}
                href={repo.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{ y: -3 }}
                onMouseEnter={() => playSfx("tick")}
                onClick={() => {
                  playSfx("whoosh");
                  emitSoniBotSignal({ type: "wink" });
                }}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-hairline bg-paper/65 p-4 transition-colors hover:border-accent/65"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-ink">
                      {repo.category}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
                  </div>
                  <div className="font-display text-base font-bold text-ink">
                    {repo.title}
                  </div>
                  <p className="font-sans text-sm leading-relaxed text-[var(--muted)]">
                    {repo.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {repo.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-hairline px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
