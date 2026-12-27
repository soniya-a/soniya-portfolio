import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { featuredProjects } from "@/data/projects";

export const metadata = {
  title: "YATRA AI Case Study | Soniya J",
  description:
    "Engineering case study of YATRA AI — AI-based WebXR Virtual Reality platform for real-time interview training, resume skill extraction, and career roadmaps.",
};

export default function YatraAIPage() {
  const project = featuredProjects.find((p) => p.id === "yatra-ai");

  return (
    <div className="min-h-screen text-ink theme-transition">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
        <div>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        <header className="space-y-4 border-b border-hairline pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-accent-ink font-bold">
              SYSTEM // 01
            </span>
            <span className="text-muted font-mono text-xs">•</span>
            <span className="rounded-full border border-hairline bg-paper-2 px-3 py-0.5 font-mono text-[11px] text-ink">
              WEBXR × GEMINI RAG × FULL-STACK
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            YATRA AI
          </h1>

          <p className="max-w-2xl font-sans text-lg sm:text-xl leading-relaxed text-ink-soft">
            AI-Based Virtual Reality for Real-Time Interview Training &amp;
            Career Recommendation
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              "React.js",
              "TypeScript",
              "Node.js",
              "Express.js",
              "Python",
              "Gemini API",
              "RAG",
              "Supabase",
              "PostgreSQL",
              "WebXR",
            ].map((t) => (
              <span
                key={t}
                className="whitespace-nowrap rounded-full border border-hairline bg-paper-2/70 px-3 py-1 font-mono text-[11px] text-ink"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <a
              href="https://github.com/soniya-a/yatra-ai"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-sans text-sm font-medium text-paper hover:opacity-90 transition-opacity"
            >
              <GithubIcon className="h-4 w-4" />
              <span>Inspect Repository on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </header>

        {/* Interactive Walkthrough Gallery */}
        {project && (
          <ProjectGallery
            title={project.title}
            screenshots={project.screenshots}
          />
        )}

        {/* Summary Card */}
        <section className="rounded-2xl border border-hairline bg-paper-2/60 p-6 space-y-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-accent-ink uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            System Overview
          </div>
          <p className="font-sans text-[15px] sm:text-base leading-relaxed text-ink-soft">
            Built a browser-based 3D{" "}
            <strong className="font-semibold text-ink">WebXR</strong> interview
            and career-matching platform that parses PDF/DOCX resumes, extracts
            candidate skills, and runs{" "}
            <strong className="font-semibold text-ink">Gemini API + RAG</strong>{" "}
            workflows for personalized question generation, career roadmaps, and
            multi-round evaluation backed by{" "}
            <strong className="font-semibold text-ink">
              Supabase &amp; PostgreSQL
            </strong>
            .
          </p>
        </section>

        <div className="space-y-10 text-[15px] sm:text-base leading-relaxed text-ink-soft">
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
              <span className="text-accent-ink font-mono text-sm">01 //</span>{" "}
              Problem Formulation
            </h2>
            <p>
              Static interview prep platforms serve generic question lists
              disconnected from a candidate&apos;s actual resume skills, target
              role gaps, or the pressure of an immersive interview room.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
              <span className="text-accent-ink font-mono text-sm">02 //</span>{" "}
              End-to-End Platform Architecture
            </h2>
            <div className="rounded-2xl border border-hairline bg-paper-2/45 p-5 sm:p-6 font-sans text-[15px] sm:text-base leading-relaxed text-ink-soft space-y-4">
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  01
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Auth &amp; Resume Parsing:
                  </strong>{" "}
                  Authenticated user flows extract technical skills and project
                  experience directly from uploaded PDF/DOCX resumes.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  02
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Career Match &amp; Roadmap:
                  </strong>{" "}
                  Scores candidate readiness against target roles and generates
                  structured preparation roadmaps.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  03
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Normal &amp; WebXR VR Interview Modes:
                  </strong>{" "}
                  Supports both a clean standard interview UI and a browser-based
                  3D VR room powered by WebXR.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  04
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Gemini RAG Evaluation:
                  </strong>{" "}
                  Generates tailored follow-ups and multi-round evaluation metrics
                  persisted in Supabase PostgreSQL.
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
