"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Mic,
  Waves,
  Activity,
  Music2,
  BrainCircuit,
  Sparkles,
  Check,
} from "lucide-react";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";

interface PipelineNode {
  id: string;
  name: string;
  shortName: string;
  icon: typeof Mic;
  purpose: string;
  input: string;
  processing: string;
  output: string;
  technology: string;
  engineeringChallenge: string;
  tradeoff: string;
}

const pipelineNodes: PipelineNode[] = [
  {
    id: "audio",
    name: "01 / Audio Input",
    shortName: "Audio",
    icon: Mic,
    purpose:
      "Capture raw acoustic vocal performance while preserving subtle dynamics and microtonal nuances.",
    input:
      "Raw mono microphone stream or WAV/PCM file (sampled at 22.05 kHz, 16-bit depth).",
    processing:
      "Buffer streaming chunks into 1024-sample sliding frames with 50% overlap. Enforce Nyquist criteria to retain vocal harmonic content up to 11 kHz.",
    output:
      "Time-series floating-point amplitude array normalized to [-1.0, 1.0].",
    technology: "Web Audio API (client stream) / SoundFile & Librosa (backend).",
    engineeringChallenge:
      "Preventing buffer under-runs and managing dynamic gain variation across different recording environments without introducing clipping.",
    tradeoff:
      "22.05 kHz downsampling reduces bandwidth by 50% compared to standard 44.1 kHz, while retaining all relevant Carnatic vocal fundamental frequencies (80 Hz – 1.2 kHz).",
  },
  {
    id: "preprocessing",
    name: "02 / Preprocessing & Drone Filter",
    shortName: "Preprocessing",
    icon: Waves,
    purpose:
      "Attenuate low-frequency rumble, background noise, and the pervasive acoustic tanpura (drone).",
    input: "Raw floating-point audio frames from the input buffer.",
    processing:
      "Apply 4th-order Butterworth high-pass filter with 80 Hz cutoff to eliminate mechanical rumble. Use spectral gating and harmonic notch filters to isolate steady-state drone harmonics.",
    output: "Cleaned vocal signal array with reduced harmonic interference.",
    technology: "SciPy Signal / NumPy FFT routines.",
    engineeringChallenge:
      "Acoustic tanpura drones share exact harmonics with the tonic swara (Sa); overly aggressive notch filtering distorts the singer's true vocal fundamental.",
    tradeoff:
      "Using stationary spectral gating instead of heavy deep-learning source separation models saves ~180 ms computation per frame.",
  },
  {
    id: "pitch",
    name: "03 / Pitch / F0 Extraction",
    shortName: "Pitch / F0",
    icon: Activity,
    purpose:
      "Extract continuous fundamental frequency (F0) trajectory, capturing microtonal slides (gamakas).",
    input: "Preprocessed vocal frames.",
    processing:
      "Probabilistic YIN (pYIN) algorithm augmented with Harmonic Product Spectrum. Calculate frame-level F0 candidates and apply Viterbi path decoding to prevent octave jump errors.",
    output:
      "Continuous time-pitch trajectory array in Hertz (Hz) and relative cents with voiced/unvoiced probability masks.",
    technology: "Librosa pYIN implementation / PyTorch custom tensor ops.",
    engineeringChallenge:
      "Rapid gamakas create wide pitch modulation rates (up to 6–8 Hz modulation frequency), triggering false octave halving in naive autocorrelation detectors.",
    tradeoff:
      "pYIN's Hidden Markov Model path decoding adds ~35 ms latency compared to raw zero-crossing, but cuts octave-jump tracking errors by over 70%.",
  },
  {
    id: "swara",
    name: "04 / Swara Extraction Engine",
    shortName: "Swara Extraction",
    icon: Music2,
    purpose:
      "Map continuous cent trajectories to Carnatic swaras relative to the singer's chosen tonic (Adhara Shadjam).",
    input:
      "Continuous F0 trajectory in cents + User/Detected tonic root frequency (Sa).",
    processing:
      "Normalize pitch to cents relative to tonic: Cents = 1200 * log2(F / F_tonic) mod 1200. Segment the contour into steady-state notes and transitional gamaka movements using velocity thresholds.",
    output:
      "Structured swara event sequence with duration, onset time, mean pitch, and gamaka curve descriptors.",
    technology: "Python / NumPy custom trajectory segmentation.",
    engineeringChallenge:
      "Carnatic swaras are intervals, not absolute frequencies. If the detected tonic drifts by even 15 cents, downstream swara classifications cascade into failure.",
    tradeoff:
      "Allows manual override of tonic frequency (Sa) if acoustic drone detection confidence is low, trading full autonomy for operational robustness.",
  },
  {
    id: "raga",
    name: "05 / Raga Matching Engine",
    shortName: "Raga Matching",
    icon: BrainCircuit,
    purpose:
      "Identify the underlying Raga by matching swara transition probabilities against Melakarta scale rules.",
    input: "Extracted swara event sequence and transition matrix.",
    processing:
      "Extract arohana/avarohana (ascending/descending) paths. Compute bigram swara transition probabilities and score against 72 Melakarta scale constraints using a weighted cosine similarity matrix.",
    output:
      "Ranked list of candidate ragas with probabilistic alignment scores and matched swarasthana subsets.",
    technology: "PyTorch classifier / Custom Melakarta transition matrix rule engine.",
    engineeringChallenge:
      "Many ragas share identical parent scale notes (e.g., Shankarabharanam and Kalyani differ by just one swara: Ma1 vs Ma2), requiring high precision in modal notes.",
    tradeoff:
      "Rule-constrained transition matching prevents the system from hallucinating non-existent scales, unlike unconstrained sequence-to-sequence deep models.",
  },
  {
    id: "feedback",
    name: "06 / Gemini Pedagogical Feedback",
    shortName: "Gemini Coach",
    icon: Sparkles,
    purpose:
      "Translate deterministic cent-drift metrics and raga rules into actionable vocal practice guidance.",
    input:
      "Identified raga rules + Observed vocal pitch contour & cent error profile.",
    processing:
      "Compute cent deviations at steady-state swarasthanas, highlight flat (komal) or sharp (tivra) drift, and ground Gemini API feedback on verified DSP telemetry.",
    output:
      "Intonation accuracy metrics (cent error distribution), Gemini practice guidance, and aligned contour visualization.",
    technology: "Gemini API / FastAPI REST responses / SVG pitch visualizer.",
    engineeringChallenge:
      "Distinguishing deliberate expressive oscillation (gamaka) from involuntary vocal instability (intonation error).",
    tradeoff:
      "Uses a tolerance window around classical gamaka reference envelopes rather than penalizing all microtonal variance.",
  },
];

export function RaghaBodhaArchitecture() {
  const [activeNode, setActiveNode] = useState<PipelineNode>(pipelineNodes[0]);

  return (
    <div className="rounded-3xl border border-hairline bg-card-surface p-5 sm:p-7 backdrop-blur-xl theme-transition">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-hairline pb-4">
        <div>
          <h3 className="font-display text-base sm:text-lg font-bold text-ink tracking-tight flex items-center gap-2">
            <span
              className="h-2 w-2 rounded-full shrink-0"
              style={{ backgroundColor: "var(--accent)" }}
            />
            Interactive System Architecture
          </h3>
          <p className="font-sans text-[15px] leading-relaxed text-ink-soft mt-1">
            Click any node below to inspect data inputs, processing logic,
            challenges, and trade-offs.
          </p>
        </div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-muted hidden sm:block whitespace-nowrap">
          6-Stage Audio DSP + Gemini
        </div>
      </div>

      {/* Node Sequence Bar */}
      <div className="mb-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {pipelineNodes.map((node, index) => {
          const Icon = node.icon;
          const isActive = activeNode.id === node.id;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNode(node)}
              aria-pressed={isActive}
              className={`group flex flex-col items-center justify-center rounded-2xl border p-3.5 text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isActive
                  ? "border-accent bg-paper text-ink shadow-[0_0_20px_var(--accent-soft)]"
                  : "border-hairline bg-paper/60 text-muted hover:border-hairline-strong hover:bg-paper hover:text-ink"
              }`}
            >
              <div
                className={`mb-2 flex h-8 w-8 items-center justify-center rounded-xl border ${
                  isActive
                    ? "border-accent bg-accent-soft text-accent-ink"
                    : "border-hairline bg-paper-2 text-muted group-hover:text-ink"
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <span className="font-sans text-xs font-semibold tracking-tight line-clamp-1">
                {node.shortName}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted mt-0.5">
                Stage 0{index + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Node Detail Deep Dive Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeNode.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="rounded-2xl border border-hairline bg-paper p-5 sm:p-6 space-y-6 theme-transition"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-accent bg-accent-soft text-accent-ink font-mono text-xs font-bold">
                <Check className="h-3.5 w-3.5" />
              </span>
              <h4 className="font-display text-base sm:text-lg font-bold text-ink tracking-tight">
                {activeNode.name}
              </h4>
            </div>
            <span className="font-mono text-[11px] text-accent-ink rounded-full border border-hairline bg-paper-2 px-3 py-1 self-start sm:self-auto whitespace-nowrap">
              {activeNode.technology}
            </span>
          </div>

          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted mb-1.5">
              Stage Purpose
            </div>
            <p className="font-sans text-[15px] sm:text-base text-ink leading-relaxed">
              {activeNode.purpose}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-hairline bg-paper-2/50 p-4 space-y-1.5">
              <div className="font-mono text-[10px] font-semibold text-muted uppercase tracking-widest flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                Input Payload
              </div>
              <p className="font-sans text-[15px] sm:text-base text-ink leading-relaxed">
                {activeNode.input}
              </p>
            </div>

            <div className="rounded-xl border border-hairline bg-paper-2/50 p-4 space-y-1.5">
              <div className="font-mono text-[10px] font-semibold text-muted uppercase tracking-widest flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Output Representation
              </div>
              <p className="font-sans text-[15px] sm:text-base text-ink leading-relaxed">
                {activeNode.output}
              </p>
            </div>
          </div>

          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted mb-1.5">
              Algorithm &amp; Signal Processing Logic
            </div>
            <p className="font-sans text-[15px] sm:text-base text-ink-soft leading-relaxed">
              {activeNode.processing}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-hairline pt-5">
            <div className="space-y-1.5">
              <div className="font-mono text-[10px] font-semibold text-ink uppercase tracking-widest">
                Engineering Challenge
              </div>
              <p className="font-sans text-[15px] sm:text-base text-ink-soft leading-relaxed">
                {activeNode.engineeringChallenge}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="font-mono text-[10px] font-semibold text-accent-ink uppercase tracking-widest">
                Architectural Trade-Off
              </div>
              <p className="font-sans text-[15px] sm:text-base text-ink-soft leading-relaxed">
                {activeNode.tradeoff}
              </p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
