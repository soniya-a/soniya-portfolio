export function PitchContourVisualizer() {
  return (
    <div className="rounded-2xl border border-hairline bg-paper p-5 sm:p-6 space-y-4 theme-transition">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-hairline pb-3 gap-2">
        <div className="font-mono text-xs font-semibold text-ink uppercase tracking-wider flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: "var(--accent)" }}
          />
          Acoustic Signal Comparison: Discrete Notes vs. Gamaka Contour
        </div>
        <div className="flex items-center gap-4 font-mono text-[10px]">
          <span className="flex items-center gap-1.5 text-muted">
            <span className="inline-block w-3 h-0.5 border border-dashed border-muted" />
            Discrete Note (Western AMT)
          </span>
          <span className="flex items-center gap-1.5 text-accent-ink font-medium">
            <span
              className="inline-block w-3 h-0.5"
              style={{ backgroundColor: "var(--accent)" }}
            />
            Continuous Gamaka (Carnatic)
          </span>
        </div>
      </div>

      {/* SVG Diagram showing discrete staircase vs continuous gamaka wave */}
      <div className="relative w-full h-48 sm:h-56 bg-paper-2/60 rounded-xl p-2 overflow-hidden border border-hairline theme-transition">
        <svg
          viewBox="0 0 600 200"
          className="w-full h-full text-muted"
          preserveAspectRatio="none"
          role="img"
          aria-label="Pitch contour graph comparing discrete semitones with continuous Carnatic gamakas"
        >
          {/* Swarasthana Pitch Grid Lines (Sa, Ri, Ga, Ma, Pa) */}
          <line x1="40" y1="160" x2="580" y2="160" stroke="currentColor" strokeDasharray="3 3" opacity="0.35" />
          <text x="15" y="164" fill="currentColor" fontSize="10" fontFamily="monospace">Sa</text>

          <line x1="40" y1="125" x2="580" y2="125" stroke="currentColor" strokeDasharray="3 3" opacity="0.35" />
          <text x="15" y="129" fill="currentColor" fontSize="10" fontFamily="monospace">Ri</text>

          <line x1="40" y1="90" x2="580" y2="90" stroke="currentColor" strokeDasharray="3 3" opacity="0.35" />
          <text x="15" y="94" fill="currentColor" fontSize="10" fontFamily="monospace">Ga</text>

          <line x1="40" y1="55" x2="580" y2="55" stroke="currentColor" strokeDasharray="3 3" opacity="0.35" />
          <text x="15" y="59" fill="currentColor" fontSize="10" fontFamily="monospace">Ma</text>

          <line x1="40" y1="20" x2="580" y2="20" stroke="currentColor" strokeDasharray="3 3" opacity="0.35" />
          <text x="15" y="24" fill="currentColor" fontSize="10" fontFamily="monospace">Pa</text>

          {/* Time axis */}
          <line x1="40" y1="185" x2="580" y2="185" stroke="currentColor" strokeWidth="1" opacity="0.4" />
          <text x="300" y="197" fill="currentColor" fontSize="10" fontFamily="monospace" textAnchor="middle">
            Time (seconds) →
          </text>

          {/* Discrete Step Line */}
          <path
            d="M 50 160 L 140 160 L 140 125 L 240 125 L 240 90 L 370 90 L 370 55 L 470 55 L 470 20 L 570 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.7"
          />

          {/* Carnatic Continuous Curve */}
          <path
            d="M 50 160 
               C 80 160, 100 170, 120 150 
               C 135 135, 145 110, 160 125 
               C 180 145, 200 110, 220 125 
               C 235 135, 245 80, 270 90
               C 290 100, 310 75, 330 90
               C 350 105, 360 45, 390 55
               C 410 65, 430 45, 450 55
               C 470 65, 490 10, 520 20
               C 540 28, 555 15, 570 20"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.75"
          />

          {/* Annotation points */}
          <circle cx="200" cy="110" r="3.5" fill="var(--accent)" />
          <text x="210" y="105" fill="var(--accent-ink)" fontSize="9.5" fontWeight="600" fontFamily="monospace">
            Oscillatory Gamaka (Kampita)
          </text>

          <circle cx="360" cy="45" r="3.5" fill="var(--accent)" />
          <text x="370" y="42" fill="var(--accent-ink)" fontSize="9.5" fontWeight="600" fontFamily="monospace">
            Microtonal Glide (Jaru)
          </text>
        </svg>
      </div>

      <div className="font-sans text-[15px] sm:text-base text-ink-soft leading-relaxed">
        <strong className="font-semibold text-ink">
          The Fundamental Challenge:
        </strong>{" "}
        Western Automatic Music Transcription (dashed) treats continuous
        frequency bends as transition errors. RaghaBodha models the continuous
        trajectory (accent curve) preserving microtonal slides (jaru) and
        expressive oscillations (kampita).
      </div>
    </div>
  );
}
