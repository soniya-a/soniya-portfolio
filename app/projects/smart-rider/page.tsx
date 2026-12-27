import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { featuredProjects } from "@/data/projects";

export const metadata = {
  title: "Smart Rider Case Study | Soniya J",
  description:
    "Engineering case study of Smart Rider — AI-powered vehicle safety & hazard detection deploying YOLO and Roboflow on Raspberry Pi with gTTS audio alerts.",
};

export default function SmartRiderPage() {
  const project = featuredProjects.find((p) => p.id === "smart-rider");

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
              SYSTEM // 04
            </span>
            <span className="text-muted font-mono text-xs">•</span>
            <span className="rounded-full border border-hairline bg-paper-2 px-3 py-0.5 font-mono text-[11px] text-ink">
              RASPBERRY PI × YOLO × EDGE SAFETY
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            Smart Rider
          </h1>

          <p className="max-w-2xl font-sans text-lg sm:text-xl leading-relaxed text-ink-soft">
            AI-Powered Vehicle Safety &amp; Road Hazard Detection on Raspberry
            Pi
          </p>

          <div className="flex flex-wrap gap-2 pt-2">
            {[
              "Python",
              "OpenCV",
              "YOLO",
              "Roboflow",
              "Raspberry Pi",
              "gTTS",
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
              href="https://github.com/soniya-a/smart-rider"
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
            Deployed a real-time{" "}
            <strong className="font-semibold text-ink">YOLO / Roboflow</strong>{" "}
            computer vision model on{" "}
            <strong className="font-semibold text-ink">Raspberry Pi</strong> edge
            hardware with <strong className="font-semibold text-ink">OpenCV</strong>{" "}
            and <strong className="font-semibold text-ink">gTTS</strong> to
            detect road potholes and obstacles with immediate hands-free audio
            alerts.
          </p>
        </section>

        <div className="space-y-10 text-[15px] sm:text-base leading-relaxed text-ink-soft">
          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
              <span className="text-accent-ink font-mono text-sm">01 //</span>{" "}
              The Engineering Challenge
            </h2>
            <p>
              Road safety and hazard detection systems cannot rely on cloud
              vision APIs when riders traverse rural highways, tunnels, or
              congested streets with intermittent connectivity. Detecting road
              potholes and sudden obstacles requires low-latency local inference
              paired with eyes-free rider alerts.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-ink flex items-center gap-2">
              <span className="text-accent-ink font-mono text-sm">02 //</span>{" "}
              Raspberry Pi Edge Vision Pipeline
            </h2>
            <div className="rounded-2xl border border-hairline bg-paper-2/45 p-5 sm:p-6 font-sans text-[15px] sm:text-base leading-relaxed text-ink-soft space-y-4">
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  01
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Camera &amp; OpenCV Pipeline:
                  </strong>{" "}
                  Captures continuous road video frames on Raspberry Pi and
                  normalizes input frames via OpenCV.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  02
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Custom YOLO / Roboflow Detector:
                  </strong>{" "}
                  Runs an edge-deployed YOLO model trained on Roboflow-curated
                  datasets to localize potholes and road obstacles in real time.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  03
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    Confidence &amp; Cooldown Logic:
                  </strong>{" "}
                  Filters spurious detections and applies alert cooldown windows
                  to avoid repeated audio chatter over sequential frames.
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="font-mono text-[11px] font-bold text-accent-ink mt-1 shrink-0">
                  04
                </span>
                <div>
                  <strong className="font-semibold text-ink">
                    gTTS Spoken Hazard Alerts:
                  </strong>{" "}
                  Synthesizes clear spoken warnings via gTTS so the rider
                  receives immediate hazard guidance without taking eyes off the
                  road.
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
              Real-time YOLO/Roboflow computer vision inference and gTTS audio
              hazard alerts deployed and verified on Raspberry Pi edge hardware.
            </p>
          </section>
        </div>
      </main>
    </div>
  );
}
