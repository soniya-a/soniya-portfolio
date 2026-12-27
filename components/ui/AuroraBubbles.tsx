"use client";

/**
 * Soft Liquid Aurora Mesh Background
 * Pure GPU-composited drifting translucent radial orbs tinted to the active theme.
 * Zero wave lines, zero dots, zero CPU canvas loop.
 * Motion automatically honors prefers-reduced-motion via CSS in globals.css.
 */
export function AuroraBubbles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left primary orb */}
      <div
        className="absolute -top-[18%] -left-[12%] h-[62vw] w-[62vw] max-h-[780px] max-w-[780px] rounded-full blur-[110px] md:blur-[145px] will-change-transform animate-aurora-1"
        style={{
          background:
            "radial-gradient(circle, var(--aurora-1) 0%, transparent 68%)",
        }}
      />

      {/* Top-right secondary orb */}
      <div
        className="absolute top-[4%] -right-[14%] h-[58vw] w-[58vw] max-h-[740px] max-w-[740px] rounded-full blur-[115px] md:blur-[150px] will-change-transform animate-aurora-2"
        style={{
          background:
            "radial-gradient(circle, var(--aurora-2) 0%, transparent 68%)",
        }}
      />

      {/* Bottom-center indigo/blush depth orb */}
      <div
        className="absolute -bottom-[24%] left-[18%] h-[64vw] w-[64vw] max-h-[820px] max-w-[820px] rounded-full blur-[120px] md:blur-[155px] will-change-transform animate-aurora-3"
        style={{
          background:
            "radial-gradient(circle, var(--aurora-3) 0%, transparent 68%)",
        }}
      />

      {/* Mid-right floating atmospheric accent orb */}
      <div
        className="absolute top-[42%] left-[52%] h-[46vw] w-[46vw] max-h-[600px] max-w-[600px] rounded-full blur-[105px] md:blur-[135px] will-change-transform animate-aurora-4"
        style={{
          background:
            "radial-gradient(circle, var(--aurora-4) 0%, transparent 70%)",
        }}
      />

      {/* Ultra-soft vertical glass vignette for crisp foreground legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.03) 50%, transparent 100%)",
        }}
      />
    </div>
  );
}
