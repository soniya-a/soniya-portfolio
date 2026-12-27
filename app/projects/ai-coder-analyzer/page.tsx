import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { featuredProjects } from "@/data/projects";

export const metadata = {
  title: "AI Coder Analyzer Case Study | Soniya J",
  description:
    "Engineering case study of AI Coder Analyzer — Real-time focus & productivity monitoring built with Python, Flask, OpenCV, and MediaPipe FaceMesh.",
};

export default function AICoderAnalyzerPage() {
  const project = featuredProjects.find((p) => p.id === "ai-coder-analyzer");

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
              SYSTEM // 03
            </span>
            <span className="text-muted font-mono text-xs">•</span>
            <span className="rounded-full border border-hairline bg-paper-2 px-3 py-0.5 font-mono text-[11px] text-ink">
              OPENCV × MEDIAPIPE × FLASK
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            AI Coder Analyzer
          </h1>

          <p className="max-w-2xl font-sans text-lg sm:text-xl leading-relaxed text-ink-soft">
            Real-Time Productivity &amp; Focus Monitoring Engine with OpenCV and
            MediaPipe FaceMesh
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              "Python",
              "Flask",
              "OpenCV",
              "MediaPipe FaceMesh",
              "REST APIs",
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
              href="https://github.com/soniya-a/ai-coder-analyzer"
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
            Built with <strong className="font-semibold text-ink">Python</strong>,{" "}
            <strong className="font-semibold text-ink">Flask</strong>,{" "}
            <strong className="font-semibold text-ink">OpenCV</strong>, and{" "}
            <strong className="font-semibold text-ink">
              MediaPipe FaceMesh
            </strong>{" "}
            to verify real-time user face presence during deep-work coding and
            study sessions, backed by configurable 25/50-minute focus timers and
            distraction-site controls.
          </p>
        </section>

        <div className="space-y-10 text-[15px] sm:text-base leading-relaxed text-ink-soft">
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
              <span className="text-accent-ink font-mono text-sm">01 //</span>{" "}
              Problem Formulation
            </h2>
            <p>
              Standard countdown timers track elapsed wall-clock time without
              knowing whether a learner or developer is actually present and
              engaged at their workstation. Unmonitored study blocks frequently
              drift into distraction tabs and fragmented focus.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
              <span className="text-accent-ink font-mono text-sm">02 //</span>{" "}
              Computer Vision &amp; Deep-Work Architecture
            </h2>
            <div className="rounded-2xl border border-hairline bg-paper-2/45 p-5 sm:p-6 font-sans text-[15px] sm:text-base leading-relaxed text-ink-soft space-y-4">
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  01
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    OpenCV Frame Pipeline:
                  </strong>{" "}
                  Captures real-time webcam frames locally, converts BGR to RGB,
                  and optimizes frame sizing for smooth low-CPU inference.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  02
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    MediaPipe FaceMesh:
                  </strong>{" "}
                  Extracts facial landmark geometry in real time to verify active
                  workstation presence without uploading camera frames
                  externally.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  03
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Configurable Focus Timers:
                  </strong>{" "}
                  Supports 25-minute and 50-minute deep-work intervals
                  synchronized with presence telemetry through the Flask
                  backend.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  04
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Distraction-Site Controls:
                  </strong>{" "}
                  Pairs focus sessions with explicit distraction-site controls to
                  protect deep-work continuity during coding blocks.
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
              <span className="text-accent-ink font-mono text-sm">03 //</span>{" "}
              Current Status
            </h2>
            <p className="rounded-2xl border border-accent bg-accent-soft/45 p-5 font-sans text-[15px] sm:text-base leading-relaxed text-ink">
              Real-time OpenCV + MediaPipe FaceMesh face-presence detection,
              25/50-minute focus timers, and distraction-site controls are
              implemented in the Flask application.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
