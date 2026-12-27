import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { RaghaBodhaArchitecture } from "@/components/projects/RaghaBodhaArchitecture";
import { PitchContourVisualizer } from "@/components/projects/PitchContourVisualizer";
import { featuredProjects } from "@/data/projects";

export const metadata = {
  title: "RaghaBodha Case Study | Soniya J",
  description:
    "Engineering case study of RaghaBodha: AI-assisted Carnatic raga analysis and vocal practice feedback system using digital signal processing and Gemini.",
};

export default function RaghaBodhaPage() {
  const project = featuredProjects.find((p) => p.id === "raghabodha");

  return (
    <div className="min-h-screen text-ink theme-transition">
      <Navbar />

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-14">
        {/* Back Link */}
        <div>
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-ink transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Selected Work</span>
          </Link>
        </div>

        {/* 01 / Header */}
        <header className="space-y-4 border-b border-hairline pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-accent-ink font-bold">
              SYSTEM // 02
            </span>
            <span className="text-muted font-mono text-xs">•</span>
            <span className="rounded-full border border-hairline bg-paper-2 px-3 py-0.5 font-mono text-[11px] text-ink">
              AUDIO DSP × GEMINI AI × SIGNAL PROCESSING
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-6xl">
            RaghaBodha
          </h1>

          <p className="max-w-2xl font-sans text-lg sm:text-xl leading-relaxed text-ink-soft">
            AI-assisted Carnatic raga analysis and vocal practice feedback
            system.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            {[
              "FastAPI",
              "React.js",
              "Google Gemini API",
              "librosa",
              "Supabase",
              "PostgreSQL",
              "Vercel",
              "Render",
            ].map((t) => (
              <span
                key={t}
                className="whitespace-nowrap rounded-full border border-hairline bg-paper-2/70 px-3 py-1 font-mono text-[11px] text-ink"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-3">
            <a
              href="https://github.com/soniya-a/raghabodha"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-sans text-sm font-medium text-paper hover:opacity-90 transition-opacity"
            >
              <GithubIcon className="h-4 w-4" />
              <span>Inspect Repository on GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-paper-2/70 px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-ink-soft select-none">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              Signal Extraction Verified
            </span>
          </div>
        </header>

        {/* Interactive Walkthrough Gallery */}
        {project && (
          <ProjectGallery
            title={project.title}
            screenshots={project.screenshots}
          />
        )}

        {/* Recruiter Quick Signal */}
        <section className="rounded-2xl border border-hairline bg-paper-2/60 p-6 space-y-3 theme-transition">
          <div className="flex items-center gap-2 font-mono text-[11px] font-bold text-accent-ink uppercase tracking-wider">
            <ShieldCheck className="h-4 w-4" />
            Recruiter Summary (30-Second Signal)
          </div>
          <p className="font-sans text-[15px] sm:text-base leading-relaxed text-ink">
            <strong className="font-semibold">What:</strong> An end-to-end audio
            pipeline that recognizes Indian classical musical ragas from singing
            and pairs DSP cent-error tracking with Gemini vocal practice
            feedback.
          </p>
          <p className="font-sans text-[15px] sm:text-base leading-relaxed text-ink-soft">
            <strong className="font-semibold text-ink">Why it matters:</strong>{" "}
            Western pitch algorithms fail because Indian music glides between
            notes (microtonal gamakas) rather than stepping like a piano.
            RaghaBodha models this continuous acoustic curve using digital
            signal processing before grounding AI feedback.
          </p>
        </section>

        {/* 02 / The Problem */}
        <section className="space-y-5">
          <div className="space-y-1">
            <span className="font-mono text-xs text-accent-ink font-bold uppercase tracking-wider">
              01 // Problem
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Why Standard Audio Transcription Breaks on Indian Classical Music
            </h2>
          </div>

          <div className="rounded-2xl border border-hairline bg-paper-2/45 p-6 text-[15px] sm:text-base text-ink-soft leading-relaxed space-y-3.5">
            <p>
              In Western music, songs are written in discrete note steps (like
              hitting keys on a piano: C, D, E). Automatic music transcription
              software (like standard guitar tuners or MIDI converters) is
              designed to snap sounds to these exact fixed steps.
            </p>
            <p>
              In Indian classical music (Carnatic and Hindustani), notes are not
              static steps. The essence of a raga lies in{" "}
              <strong className="font-semibold text-ink">gamakas</strong>
              —continuous, expressive slides, curves, and microtonal oscillations
              around a note. When standard tools listen to a gamaka, they
              misinterpret the continuous bend as &quot;singing out of
              tune&quot; or noise.
            </p>
            <p>
              Additionally, every classical vocal performance is accompanied by a
              continuous acoustic drone instrument (the tanpura), which
              constantly plays background acoustic frequencies that confuse
              simple frequency detectors.
            </p>
          </div>

          <PitchContourVisualizer />

          <div className="space-y-2.5 text-[15px] sm:text-base text-ink-soft leading-relaxed">
            <h3 className="font-mono text-[11px] font-semibold text-ink uppercase tracking-wider">
              Acoustic &amp; Signal Constraints
            </h3>
            <ul className="list-disc list-inside space-y-2 pl-1">
              <li>
                <strong className="font-semibold text-ink">
                  Drone Interference:
                </strong>{" "}
                Tanpura drone harmonics directly overlap with the singer&apos;s
                fundamental tonic frequency (F0), causing standard peak-picking
                algorithms to latch onto the instrument rather than the vocal
                tract.
              </li>
              <li>
                <strong className="font-semibold text-ink">
                  Relative Tonic (Adhara Shadjam):
                </strong>{" "}
                Pitch intervals in Carnatic music are strictly relative to the
                singer&apos;s self-chosen root pitch (Sa), meaning absolute
                Hertz pitch tracking must be dynamically normalized into cents.
              </li>
              <li>
                <strong className="font-semibold text-ink">
                  Rapid Modulation Rates:
                </strong>{" "}
                Gamaka oscillations occur at frequencies up to 6–8 Hz, demanding
                frame hop sizes small enough to avoid temporal blurring without
                compromising frequency resolution.
              </li>
            </ul>
          </div>
        </section>

        {/* 03 / System Overview */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-accent-ink font-bold uppercase tracking-wider">
              02 // System Overview
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              What RaghaBodha Actually Does
            </h2>
          </div>

          <p className="text-[15px] sm:text-base text-ink-soft leading-relaxed">
            RaghaBodha takes a raw microphone recording of a singer, extracts
            their continuous pitch trajectory, maps the microtonal curves into
            classical swara patterns, predicts the underlying Raga, and passes
            verified cent-error metrics into a Gemini coaching layer.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-hairline bg-paper-2/45 p-5 space-y-2">
              <div className="font-sans text-base font-semibold text-ink flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-accent-ink">
                  01
                </span>
                <span>Filter &amp; Track</span>
              </div>
              <p className="font-sans text-[15px] leading-relaxed text-ink-soft">
                Removes stationary drone noise and tracks continuous vocal
                fundamental frequency (F0) with sub-semitone precision.
              </p>
            </div>
            <div className="rounded-2xl border border-hairline bg-paper-2/45 p-5 space-y-2">
              <div className="font-sans text-base font-semibold text-ink flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-accent-ink">
                  02
                </span>
                <span>Segment &amp; Match</span>
              </div>
              <p className="font-sans text-[15px] leading-relaxed text-ink-soft">
                Normalizes pitch relative to the singer&apos;s tonic and matches
                swara transition probabilities against 72 Melakarta scale rules.
              </p>
            </div>
            <div className="rounded-2xl border border-hairline bg-paper-2/45 p-5 space-y-2">
              <div className="font-sans text-base font-semibold text-ink flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-accent-ink">
                  03
                </span>
                <span>Evaluate &amp; Coach</span>
              </div>
              <p className="font-sans text-[15px] leading-relaxed text-ink-soft">
                Grounds Gemini API coaching feedback on deterministic cent-drift
                metrics and aligned pitch contour charts.
              </p>
            </div>
          </div>
        </section>

        {/* 04 / Interactive System Architecture */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-accent-ink font-bold uppercase tracking-wider">
              03 // Interactive Architecture
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              End-to-End Execution Pipeline
            </h2>
          </div>

          <RaghaBodhaArchitecture />
        </section>

        {/* 05 / Engineering Decisions & Trade-Offs Table */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-accent-ink font-bold uppercase tracking-wider">
              04 // Engineering Trade-Offs
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Critical Design Decisions
            </h2>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-hairline bg-paper">
            <table className="w-full text-left font-sans text-[15px] leading-relaxed">
              <thead className="border-b border-hairline bg-paper-2/75 font-mono text-[11px] uppercase tracking-wider text-muted">
                <tr>
                  <th className="p-4 font-semibold">Decision</th>
                  <th className="p-4 font-semibold">Chosen Approach</th>
                  <th className="p-4 font-semibold">Alternative Rejected</th>
                  <th className="p-4 font-semibold">Engineering Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                <tr>
                  <td className="p-4 font-semibold text-ink align-top">
                    Pitch Tracking
                  </td>
                  <td className="p-4 font-medium text-accent-ink align-top">
                    Probabilistic YIN (pYIN) + Viterbi
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    Raw Autocorrelation / Fast FFT
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    Autocorrelation suffers massive octave jump errors during
                    rapid microtonal pitch bends.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-ink align-top">
                    Pitch Representation
                  </td>
                  <td className="p-4 font-medium text-accent-ink align-top">
                    Continuous relative cents
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    12-TET Chromagram
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    Chromagrams quantize out all gamaka nuances and fail on
                    microtonal swarasthanas.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-ink align-top">
                    Raga Classification
                  </td>
                  <td className="p-4 font-medium text-accent-ink align-top">
                    Constrained Transition Graph
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    Unconstrained End-to-End LLM
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    Rule-constrained graph prevents hallucinating non-existent
                    scales and guarantees mathematical explainability.
                  </td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold text-ink align-top">
                    Drone Suppression
                  </td>
                  <td className="p-4 font-medium text-accent-ink align-top">
                    Harmonic Notch + Spectral Gate
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    Heavy Deep Separation (Spleeter)
                  </td>
                  <td className="p-4 text-ink-soft align-top">
                    Heavy deep models add ~200 ms latency and high compute
                    overhead, breaking near real-time requirements.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* 06 / Evidence & Status */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-accent-ink font-bold uppercase tracking-wider">
              05 // Evidence &amp; Status
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Experimental Methodology &amp; Current Verification
            </h2>
          </div>

          <div className="rounded-2xl border border-hairline bg-paper-2/45 p-6 space-y-4">
            <div className="flex items-center gap-2 font-mono text-[11px] text-accent-ink font-semibold uppercase tracking-wider">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              <span>Evidence Boundary: Transparent Technical Status</span>
            </div>

            <p className="font-sans text-[15px] sm:text-base text-ink-soft leading-relaxed">
              In accordance with sound engineering practice, we do not publish
              synthetic accuracy percentages or unverified latency figures
              without complete dataset and hardware disclosures.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl border border-hairline bg-paper p-5 space-y-2">
                <div className="font-mono text-[10px] font-semibold text-muted uppercase tracking-widest">
                  Dataset Specification
                </div>
                <div className="font-sans text-base font-semibold text-ink">
                  Carnatic Solo Vocal Corpus + 72 Melakarta Rules
                </div>
                <p className="font-sans text-[15px] text-ink-soft leading-relaxed">
                  Focusing on primary Melakarta scales (Mayamalavagowla,
                  Kalyani, Shankarabharanam, Kharaharapriya, Todi) with
                  verified ground-truth tonic annotations.
                </p>
              </div>

              <div className="rounded-xl border border-hairline bg-paper p-5 space-y-2">
                <div className="font-mono text-[10px] font-semibold text-muted uppercase tracking-widest">
                  Evaluation Protocol
                </div>
                <div className="font-sans text-base font-semibold text-ink">
                  Swara Transition &amp; Cent Error Distribution
                </div>
                <p className="font-sans text-[15px] text-ink-soft leading-relaxed">
                  Measuring F0 stability against manually verified pitch
                  contours, tonic detection drift (in cents), and
                  arohana/avarohana alignment.
                </p>
              </div>

              <div className="rounded-xl border border-hairline bg-paper p-5 space-y-2">
                <div className="font-mono text-[10px] font-semibold text-muted uppercase tracking-widest">
                  Hardware Testbed
                </div>
                <div className="font-sans text-base font-semibold text-ink">
                  Local UNIX &amp; Apple Silicon Bench
                </div>
                <p className="font-sans text-[15px] text-ink-soft leading-relaxed">
                  Evaluating CPU frame processing time on Librosa pYIN with
                  1024-sample frame buffers.
                </p>
              </div>

              <div className="rounded-xl border border-accent bg-accent-soft/45 p-5 space-y-2">
                <div className="font-mono text-[10px] text-accent-ink uppercase tracking-widest font-bold">
                  Current Engineering Status
                </div>
                <div className="font-sans text-base font-semibold text-ink">
                  Stage 1 &amp; 2 Verified • Full Benchmark In Progress
                </div>
                <p className="font-sans text-[15px] text-ink-soft leading-relaxed">
                  Acoustic filtering, tonic normalization, and continuous F0
                  extraction verified. Scale-wide classification benchmark
                  currently undergoing test runs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 07 / Future Milestones */}
        <section className="space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-xs text-accent-ink font-bold uppercase tracking-wider">
              06 // Roadmap
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink">
              Next Engineering Milestones
            </h2>
          </div>

          <div className="space-y-3 font-sans text-[15px] sm:text-base leading-relaxed text-ink-soft">
            <div className="flex items-start gap-3 rounded-xl border border-hairline bg-paper-2/45 p-4 sm:p-5">
              <CheckCircle2 className="h-5 w-5 text-accent-ink mt-0.5 shrink-0" />
              <div>
                <strong className="font-semibold text-ink">
                  WebAssembly Edge Extraction:
                </strong>{" "}
                Compile lightweight DSP routines to C++/Wasm to perform local
                client-side pitch tracking without server network hops.
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-hairline bg-paper-2/45 p-4 sm:p-5">
              <CheckCircle2 className="h-5 w-5 text-accent-ink mt-0.5 shrink-0" />
              <div>
                <strong className="font-semibold text-ink">
                  Gamaka Envelope Library:
                </strong>{" "}
                Build parameterized mathematical representations (Fourier
                coefficients) for canonical gamakas (Kampita, Sphurita, Jaru).
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-hairline bg-paper-2/45 p-4 sm:p-5">
              <CheckCircle2 className="h-5 w-5 text-accent-ink mt-0.5 shrink-0" />
              <div>
                <strong className="font-semibold text-ink">
                  Formal 72-Melakarta Benchmark Publication:
                </strong>{" "}
                Publish verified confusion matrix, top-1 and top-3 accuracy, and
                open dataset splits on GitHub.
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-hairline pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <div className="font-sans text-base font-semibold text-ink">
              Source Code &amp; Implementation
            </div>
            <p className="font-sans text-[15px] text-ink-soft">
              Open for peer review, architecture inspection, and benchmark
              reproduction.
            </p>
          </div>

          <a
            href="https://github.com/soniya-a/raghabodha"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 font-sans text-sm font-medium text-paper hover:opacity-90 transition-opacity"
          >
            <GithubIcon className="h-4 w-4" />
            <span>View RaghaBodha Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </footer>
      </main>
    </div>
  );
}
