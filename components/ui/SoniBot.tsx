"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowUpRight, Check, Copy, Send, Sparkles, X } from "lucide-react";
import { usePortfolio } from "@/components/providers/PortfolioProvider";
import { EDITORIAL_EASE } from "@/components/ui/MaskedReveal";
import { playSfx } from "@/lib/audio";
import { subscribeSoniBotSignals } from "@/lib/sonibot";
import { profileConfig } from "@/data/portfolio";
import {
  STARTER_CHIPS,
  answerQuestion,
  type QuickLink,
} from "@/data/sonibotKnowledge";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text: string;
  links?: QuickLink[];
}

type SoniBotExpression =
  | "happy"
  | "wave"
  | "thinking"
  | "heart"
  | "wink"
  | "sleepy";

const GREETING_RE =
  /^(hi|hey|hello|yo|sup|hola|namaste|howdy|good\s*(morning|afternoon|evening))\b/i;
const HEART_LINK_RE = /resume|contact|email|mail|hire|linkedin/i;
const PROJECT_LINK_RE = /^\/projects\/|^#work$/i;
const IDLE_MS = 25000;

/**
 * Cute, glossy, expressive mini-robot SVG with:
 * - Articulated stubby left & right arms (shoulder + wrist mitt) that smoothly wave "Hi!"
 * - Full live visor expression states: happy (with periodic blink), wave, thinking, heart, wink, sleepy
 * - Cursor-tracking glowing cyan eyes & soft inner glass highlight
 */
function MiniRobotFace({
  size = 64,
  expression = "happy",
  hovered = false,
  eyeOffsetX,
  eyeOffsetY,
  blinking = false,
  showZzz = false,
}: {
  size?: number;
  expression?: SoniBotExpression;
  hovered?: boolean;
  eyeOffsetX?: MotionValue<number>;
  eyeOffsetY?: MotionValue<number>;
  blinking?: boolean;
  showZzz?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const prefersReduced = useReducedMotion();

  const shellId = `${uid}-shell`;
  const visorId = `${uid}-visor`;
  const antennaId = `${uid}-antenna`;
  const glossId = `${uid}-gloss`;
  const heartId = `${uid}-heart`;

  const isWave = expression === "wave";
  const isThinking = expression === "thinking";
  const isHeart = expression === "heart";
  const isWink = expression === "wink";
  const isSleepy = expression === "sleepy";

  return (
    <div className="relative inline-flex items-center justify-center">
      {showZzz && isSleepy && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-1 -top-2 z-20 font-display font-bold"
          style={{ color: "var(--accent-ink)" }}
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="absolute"
              style={{ fontSize: 8 + i * 2 }}
              initial={{ opacity: 0, x: 0, y: 0 }}
              animate={
                prefersReduced
                  ? { opacity: 0.75 }
                  : {
                      opacity: [0, 1, 0],
                      x: [0, 6 + i * 3],
                      y: [0, -10 - i * 5],
                    }
              }
              transition={
                prefersReduced
                  ? undefined
                  : {
                      duration: 2.2,
                      repeat: Infinity,
                      delay: i * 0.72,
                      ease: "easeOut",
                    }
              }
            >
              Z
            </motion.span>
          ))}
        </span>
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="overflow-visible"
        style={{
          filter:
            "drop-shadow(0 4px 12px rgba(139, 92, 246, 0.34)) drop-shadow(0 0 8px rgba(34, 211, 238, 0.22))",
        }}
      >
        <defs>
          <linearGradient
            id={shellId}
            x1="16"
            y1="14"
            x2="64"
            y2="72"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#F5F3FF" />
            <stop offset="52%" stopColor="#DDD6FE" />
            <stop offset="100%" stopColor="#818CF8" />
          </linearGradient>
          <linearGradient
            id={visorId}
            x1="20"
            y1="25"
            x2="60"
            y2="54"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#070A1C" />
            <stop offset="100%" stopColor="#1B1445" />
          </linearGradient>
          <radialGradient id={antennaId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="48%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.35" />
          </radialGradient>
          <linearGradient
            id={glossId}
            x1="24"
            y1="25"
            x2="46"
            y2="45"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
          <linearGradient
            id={heartId}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor="#FF8FB6" />
            <stop offset="100%" stopColor="#FB4B85" />
          </linearGradient>
        </defs>

        {/* Soft ground hover shadow */}
        <ellipse
          cx="40"
          cy="74"
          rx="18"
          ry="3.6"
          fill="rgba(139, 92, 246, 0.28)"
        />

        {/* Compact rounded body collar */}
        <rect
          x="25"
          y="58"
          width="30"
          height="12"
          rx="6"
          fill={`url(#${shellId})`}
          stroke="#6366F1"
          strokeWidth="0.9"
        />
        <rect x="31" y="62.5" width="18" height="3.2" rx="1.6" fill="#0F172A" opacity="0.24" />
        <circle cx="40" cy="64.1" r="1.4" fill={isHeart ? "#FB7185" : "#22D3EE"} />

        {/* Left articulated stubby arm (shoulder + hand mitt) */}
        <motion.g
          style={{ transformOrigin: "22px 61px" }}
          animate={
            isWave && !prefersReduced
              ? { rotate: [16, 28, 14, 26, 16] }
              : hovered && !prefersReduced
              ? { rotate: 24 }
              : { rotate: 16 }
          }
          transition={
            isWave && !prefersReduced
              ? { duration: 1.0, repeat: Infinity, ease: "easeInOut" }
              : { type: "spring", stiffness: 260, damping: 18 }
          }
        >
          <rect
            x="18.4"
            y="59"
            width="7.2"
            height="9.5"
            rx="3.6"
            fill={`url(#${shellId})`}
            stroke="#6366F1"
            strokeWidth="0.8"
          />
          <rect
            x="18.7"
            y="66.5"
            width="6.6"
            height="6.8"
            rx="3.3"
            fill={`url(#${shellId})`}
            stroke="#6366F1"
            strokeWidth="0.8"
          />
          <circle cx="22" cy="70.1" r="1.35" fill="#A855F7" />
        </motion.g>

        {/* Right articulated stubby arm (shoulder + elbow/wrist wave) */}
        <motion.g
          style={{ transformOrigin: "58px 61px" }}
          animate={
            isWave
              ? { rotate: -136 }
              : hovered
              ? { rotate: -38 }
              : { rotate: -16 }
          }
          transition={{ type: "spring", stiffness: 300, damping: 18 }}
        >
          <rect
            x="54.4"
            y="59"
            width="7.2"
            height="9.5"
            rx="3.6"
            fill={`url(#${shellId})`}
            stroke="#6366F1"
            strokeWidth="0.8"
          />
          <motion.g
            style={{ transformOrigin: "58px 67.5px" }}
            animate={
              isWave && !prefersReduced
                ? { rotate: [-24, 24, -24, 24, -14] }
                : hovered && !prefersReduced
                ? { rotate: [-14, 14, -10, 0] }
                : { rotate: 0 }
            }
            transition={
              isWave && !prefersReduced
                ? { duration: 0.78, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.65, ease: "easeInOut" }
            }
          >
            <rect
              x="54.6"
              y="66.5"
              width="6.8"
              height="7"
              rx="3.4"
              fill={`url(#${shellId})`}
              stroke="#6366F1"
              strokeWidth="0.8"
            />
            <circle
              cx="58"
              cy="70.2"
              r="1.45"
              fill={isHeart ? "#FB7185" : "#22D3EE"}
            />
          </motion.g>
        </motion.g>

        {/* Subtle upbeat head tilt during wave or wink */}
        <motion.g
          style={{ transformOrigin: "40px 44px" }}
          animate={
            prefersReduced
              ? undefined
              : isWave
              ? { rotate: [0, -4, 3, -3, 0] }
              : isWink
              ? { rotate: -5 }
              : isSleepy
              ? { rotate: 3 }
              : { rotate: 0 }
          }
          transition={
            isWave && !prefersReduced
              ? { duration: 1.3, repeat: Infinity, ease: "easeInOut" }
              : { type: "spring", stiffness: 260, damping: 20 }
          }
        >
          {/* Left & Right ear pods */}
          <rect
            x="9"
            y="33"
            width="6"
            height="14"
            rx="3"
            fill="#312E81"
            stroke="#818CF8"
            strokeWidth="0.8"
          />
          <rect
            x="10.5"
            y="36"
            width="3"
            height="8"
            rx="1.5"
            fill={isHeart ? "#FB7185" : "#A855F7"}
            opacity="0.95"
          />

          <rect
            x="65"
            y="33"
            width="6"
            height="14"
            rx="3"
            fill="#312E81"
            stroke="#818CF8"
            strokeWidth="0.8"
          />
          <rect
            x="66.5"
            y="36"
            width="3"
            height="8"
            rx="1.5"
            fill={isHeart ? "#FB7185" : "#22D3EE"}
            opacity="0.95"
          />

          {/* Antenna stem + pulsing glowing orb */}
          <line
            x1="40"
            y1="17"
            x2="40"
            y2="9.5"
            stroke="#818CF8"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <motion.circle
            cx="40"
            cy="7.5"
            r="5.4"
            fill={`url(#${antennaId})`}
            animate={
              prefersReduced
                ? undefined
                : isThinking
                ? { scale: [0.85, 1.3, 0.85], opacity: [0.7, 1, 0.7] }
                : isSleepy
                ? { scale: 0.88, opacity: 0.55 }
                : { scale: [0.92, 1.15, 0.92], opacity: [0.85, 1, 0.85] }
            }
            transition={{
              duration: isThinking ? 0.85 : 2.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "40px 7.5px" }}
          />
          <circle cx="40" cy="7.5" r="2.4" fill="#ECFEFF" />

          {/* Main glossy rounded head */}
          <rect
            x="14"
            y="17"
            width="52"
            height="43"
            rx="20"
            fill={`url(#${shellId})`}
            stroke="#6366F1"
            strokeWidth="1"
          />
          {/* Top highlight rim */}
          <path
            d="M 24 21 Q 40 17.5 56 21"
            stroke="rgba(224,242,254,0.95)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Rounded glass visor face */}
          <rect
            x="20"
            y="25"
            width="40"
            height="28"
            rx="12"
            fill={`url(#${visorId})`}
            stroke="#4F46E5"
            strokeWidth="1.1"
          />

          {/* Live Visor Expressions */}
          <motion.g
            style={
              eyeOffsetX && eyeOffsetY && !isThinking && !isSleepy
                ? { x: eyeOffsetX, y: eyeOffsetY }
                : undefined
            }
          >
            {isThinking ? (
              <g>
                {[31, 40, 49].map((cx, idx) => (
                  <motion.circle
                    key={cx}
                    cx={cx}
                    cy={38}
                    r="2.6"
                    fill="#22D3EE"
                    animate={
                      prefersReduced
                        ? { opacity: 0.9 }
                        : {
                            y: [0, -3.5, 0],
                            opacity: [0.45, 1, 0.45],
                          }
                    }
                    transition={
                      prefersReduced
                        ? undefined
                        : {
                            duration: 0.72,
                            repeat: Infinity,
                            delay: idx * 0.14,
                            ease: "easeInOut",
                          }
                    }
                  />
                ))}
                <path
                  d="M 36.5 46.5 L 43.5 46.5"
                  stroke="#67E8F9"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>
            ) : isHeart ? (
              <g>
                <circle cx="25.5" cy="43.5" r="2.2" fill="#FF7AA8" opacity="0.55" />
                <circle cx="54.5" cy="43.5" r="2.2" fill="#FF7AA8" opacity="0.55" />
                <path
                  d="M 31 41.2 C 25.5 36.8 26.8 32 31 35 C 35.2 32 36.5 36.8 31 41.2 Z"
                  fill={`url(#${heartId})`}
                />
                <path
                  d="M 49 41.2 C 43.5 36.8 44.8 32 49 35 C 53.2 32 54.5 36.8 49 41.2 Z"
                  fill={`url(#${heartId})`}
                />
                <circle cx="29.1" cy="35.3" r="0.85" fill="#FFE4EE" />
                <circle cx="47.1" cy="35.3" r="0.85" fill="#FFE4EE" />
                <path
                  d="M 34.5 45.8 Q 40 50.8 45.5 45.8"
                  stroke="#FDA4AF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ) : isSleepy ? (
              <g>
                <path
                  d="M 27 38.2 Q 31 41.6 35 38.2"
                  stroke="#67E8F9"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.85"
                />
                <path
                  d="M 45 38.2 Q 49 41.6 53 38.2"
                  stroke="#67E8F9"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.85"
                />
                <ellipse
                  cx="40"
                  cy="46.2"
                  rx="2.1"
                  ry="1.7"
                  fill="#67E8F9"
                  opacity="0.8"
                />
              </g>
            ) : isWave ? (
              <g>
                <path
                  d="M 27 39.2 Q 31 34 35 39.2"
                  stroke="#22D3EE"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 45 39.2 Q 49 34 53 39.2"
                  stroke="#22D3EE"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 33.8 45.4 Q 40 51.6 46.2 45.4"
                  stroke="#A5F3FC"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ) : isWink ? (
              <g>
                {/* Left glossy pill eye */}
                <rect x="27" y="32.5" width="7.8" height="9.8" rx="3.9" fill="#22D3EE" />
                <rect x="28.8" y="34" width="2.8" height="2.8" rx="1.4" fill="#ECFEFF" />
                {/* Right cheeky wink arc */}
                <path
                  d="M 45 38.6 Q 49 33.6 53 38.6"
                  stroke="#22D3EE"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 34.5 45.8 Q 40.5 50.8 46.5 45"
                  stroke="#67E8F9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            ) : (
              <g>
                <motion.g
                  animate={{ scaleY: blinking ? 0.14 : 1 }}
                  transition={{ duration: 0.09 }}
                  style={{ transformOrigin: "40px 37px" }}
                >
                  <rect x="27" y="32.5" width="8" height="10" rx="4" fill="#22D3EE" />
                  <rect x="29" y="34" width="3" height="3" rx="1.5" fill="#ECFEFF" />
                  <rect x="45" y="32.5" width="8" height="10" rx="4" fill="#22D3EE" />
                  <rect x="47" y="34" width="3" height="3" rx="1.5" fill="#ECFEFF" />
                </motion.g>
                <path
                  d={
                    hovered
                      ? "M 34 45.5 Q 40 50.8 46 45.5"
                      : "M 35 45.6 Q 40 49.4 45 45.6"
                  }
                  stroke="#67E8F9"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              </g>
            )}
          </motion.g>

          {/* Visor diagonal soft inner glass sheen */}
          <path
            d="M 23.5 30 Q 34 24.5 46 27 L 29.5 48 Q 22 44 23.5 30 Z"
            fill={`url(#${glossId})`}
          />
        </motion.g>
      </svg>
    </div>
  );
}

export function SoniBot() {
  const { scrollToSection } = usePortfolio();
  const pathname = usePathname();
  const router = useRouter();
  const prefersReduced = useReducedMotion();

  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [blinking, setBlinking] = useState(false);
  const [typing, setTyping] = useState(false);
  const [waving, setWaving] = useState(false);
  const [heartActive, setHeartActive] = useState(false);
  const [winkActive, setWinkActive] = useState(false);
  const [sleepy, setSleepy] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "bot",
      text: "Hey! I'm SoniBot 👋 Ask me anything about Soniya's projects, hackathons, certifications, education, or how to hire her!",
    },
  ]);

  const botButtonRef = useRef<HTMLButtonElement | null>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const msgIdRef = useRef(0);
  const waveTimerRef = useRef<number | null>(null);
  const winkTimerRef = useRef<number | null>(null);
  const heartSafetyRef = useRef<number | null>(null);
  const lastActivityRef = useRef(0);
  const sleepyRef = useRef(false);

  // Smooth cursor-tracking eye offset springs (zero re-renders on pointermove)
  const rawEyeX = useMotionValue(0);
  const rawEyeY = useMotionValue(0);
  const eyeX = useSpring(rawEyeX, { stiffness: 260, damping: 22 });
  const eyeY = useSpring(rawEyeY, { stiffness: 260, damping: 22 });

  const wakeUp = useCallback(() => {
    lastActivityRef.current = performance.now();
    if (sleepyRef.current) {
      sleepyRef.current = false;
      setSleepy(false);
    }
  }, []);

  const triggerWave = useCallback(
    (ms = 2400) => {
      wakeUp();
      setWaving(true);
      if (waveTimerRef.current !== null) {
        window.clearTimeout(waveTimerRef.current);
      }
      waveTimerRef.current = window.setTimeout(() => {
        setWaving(false);
        waveTimerRef.current = null;
      }, ms);
    },
    [wakeUp]
  );

  const triggerWink = useCallback(
    (ms = 1800) => {
      wakeUp();
      setWinkActive(true);
      if (winkTimerRef.current !== null) {
        window.clearTimeout(winkTimerRef.current);
      }
      winkTimerRef.current = window.setTimeout(() => {
        setWinkActive(false);
        winkTimerRef.current = null;
      }, ms);
    },
    [wakeUp]
  );

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
      if (winkTimerRef.current !== null) window.clearTimeout(winkTimerRef.current);
      if (heartSafetyRef.current !== null) {
        window.clearTimeout(heartSafetyRef.current);
      }
    };
  }, []);

  // Wave "Hi!" gently right after initial page load
  useEffect(() => {
    const id = window.setTimeout(() => {
      triggerWave(2500);
    }, 260);
    return () => window.clearTimeout(id);
  }, [triggerWave]);

  // Listen to global Resume/Contact hover (heart) & project link clicks (wink)
  useEffect(() => {
    const clearHeart = () => {
      setHeartActive(false);
      if (heartSafetyRef.current !== null) {
        window.clearTimeout(heartSafetyRef.current);
        heartSafetyRef.current = null;
      }
    };

    const unsub = subscribeSoniBotSignals((sig) => {
      if (sig.type === "heart") {
        wakeUp();
        if (sig.active) {
          setHeartActive(true);
          if (heartSafetyRef.current !== null) {
            window.clearTimeout(heartSafetyRef.current);
          }
          heartSafetyRef.current = window.setTimeout(() => {
            setHeartActive(false);
            heartSafetyRef.current = null;
          }, 5000);
        } else {
          clearHeart();
        }
      } else if (sig.type === "wink") {
        triggerWink(1800);
      }
    });

    window.addEventListener("blur", clearHeart);
    return () => {
      unsub();
      window.removeEventListener("blur", clearHeart);
    };
  }, [wakeUp, triggerWink]);

  // Cursor-tracking eye movement + idle sleepy state (~25s)
  useEffect(() => {
    lastActivityRef.current = performance.now();

    const onMove = (e: PointerEvent) => {
      wakeUp();
      if (prefersReduced || !botButtonRef.current) return;
      const rect = botButtonRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const clamped = Math.min(dist / 220, 1);
      rawEyeX.set((dx / dist) * 3.4 * clamped);
      rawEyeY.set((dy / dist) * 2.4 * clamped);
    };

    const onActivity = () => wakeUp();

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onActivity, { passive: true });
    window.addEventListener("keydown", onActivity);
    window.addEventListener("scroll", onActivity, { passive: true });
    window.addEventListener("wheel", onActivity, { passive: true });
    window.addEventListener("touchstart", onActivity, { passive: true });

    const idleInterval = window.setInterval(() => {
      if (
        !sleepyRef.current &&
        performance.now() - lastActivityRef.current > IDLE_MS
      ) {
        sleepyRef.current = true;
        setSleepy(true);
      }
    }, 1000);

    return () => {
      window.clearInterval(idleInterval);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onActivity);
      window.removeEventListener("keydown", onActivity);
      window.removeEventListener("scroll", onActivity);
      window.removeEventListener("wheel", onActivity);
      window.removeEventListener("touchstart", onActivity);
    };
  }, [rawEyeX, rawEyeY, prefersReduced, wakeUp]);

  // Periodic natural blinking in happy state
  useEffect(() => {
    if (prefersReduced) return;
    let blinkTimeout: number;
    let restoreTimeout: number;
    const scheduleBlink = () => {
      const delay = 3200 + Math.random() * 2000;
      blinkTimeout = window.setTimeout(() => {
        setBlinking(true);
        restoreTimeout = window.setTimeout(() => {
          setBlinking(false);
          scheduleBlink();
        }, 130);
      }, delay);
    };
    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(restoreTimeout);
    };
  }, [prefersReduced]);

  // Close drawer on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Smooth auto-scroll inside messages box (keeps top message bubble unclipped on open)
  useEffect(() => {
    if (!open) return;
    const id = window.requestAnimationFrame(() => {
      const container = messagesContainerRef.current;
      if (!container) return;
      if (messages.length <= 1 && !typing) {
        container.scrollTop = 0;
        return;
      }
      container.scrollTo({
        top: container.scrollHeight,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    });
    return () => window.cancelAnimationFrame(id);
  }, [messages, typing, open, prefersReduced]);

  const openDrawer = () => {
    setOpen(true);
    triggerWave(2200);
  };

  const sendQuery = (text: string) => {
    const clean = text.trim();
    if (!clean) return;

    wakeUp();
    playSfx("pop");
    const isGreeting = GREETING_RE.test(clean);

    msgIdRef.current += 1;
    const userId = `u-${msgIdRef.current}`;
    const userMsg: ChatMessage = {
      id: userId,
      role: "user",
      text: clean,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setTyping(true);

    window.setTimeout(() => {
      const res = answerQuestion(clean);
      msgIdRef.current += 1;
      const botMsg: ChatMessage = {
        id: `b-${msgIdRef.current}`,
        role: "bot",
        text: res.text,
        links: res.links,
      };
      setMessages((prev) => [...prev, botMsg]);
      setTyping(false);
      playSfx("tick");
      if (isGreeting) {
        triggerWave(2500);
      }
    }, 420);
  };

  const handleQuickLink = async (link: QuickLink) => {
    if (link.copyEmail) {
      try {
        await navigator.clipboard.writeText(profileConfig.email);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = profileConfig.email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopiedEmail(true);
      playSfx("chime");
      window.setTimeout(() => setCopiedEmail(false), 2200);
      return;
    }

    playSfx("whoosh");
    if (PROJECT_LINK_RE.test(link.href)) {
      triggerWink(1800);
    }
    if (link.external) return;
    setOpen(false);
    if (link.sectionId) {
      if (pathname !== "/") {
        router.push(`/${link.sectionId}`);
      } else {
        scrollToSection(link.sectionId);
      }
      return;
    }
    router.push(link.href);
  };

  // Compute priority live expression
  let expression: SoniBotExpression = "happy";
  if (typing) expression = "thinking";
  else if (heartActive) expression = "heart";
  else if (winkActive) expression = "wink";
  else if (waving) expression = "wave";
  else if (sleepy && !hovered) expression = "sleepy";

  const showFloatingHi = waving && !open && !typing && !heartActive && !winkActive;

  return (
    <div className="fixed bottom-5 right-5 z-[80] flex flex-col items-end gap-3 pointer-events-none">
      {/* Frosted-Glass AI Portfolio Chatbot Drawer */}
      <AnimatePresence>
        {open && (
          <motion.section
            role="dialog"
            aria-label="SoniBot portfolio assistant"
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="pointer-events-auto relative flex w-[calc(100vw-2.5rem)] max-w-[370px] h-[500px] max-h-[min(72vh,calc(100dvh-8.5rem))] flex-col overflow-hidden rounded-3xl border border-hairline-strong bg-nav-surface backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_28px_80px_-20px_rgba(0,0,0,0.48)] theme-transition"
          >
            {/* Soft inner glass highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.12] via-transparent to-transparent"
            />

            {/* Header */}
            <div className="relative z-10 shrink-0 flex items-center justify-between border-b border-hairline px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/35 bg-paper-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_16px_-4px_rgba(139,92,246,0.42)]">
                  <MiniRobotFace
                    size={32}
                    expression={expression}
                    blinking={blinking}
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
                    <span>SoniBot</span>
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{
                        background:
                          "linear-gradient(135deg, #22D3EE, #A855F7)",
                      }}
                    />
                  </div>
                  <div className="font-mono text-[10px] text-muted">
                    Instant · Grounded facts only
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSfx("tick");
                  setOpen(false);
                }}
                aria-label="Close SoniBot chat"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline text-muted transition-colors hover:border-hairline-strong hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages (min-h-0 + generous top padding + data-lenis-prevent prevents clipped top bubble) */}
            <div
              ref={messagesContainerRef}
              data-lenis-prevent
              className="relative z-10 min-h-0 flex-1 overflow-y-auto px-4 pt-5 pb-4 scroll-pt-5 space-y-3 overscroll-contain"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 font-sans text-[13.5px] leading-relaxed ${
                      msg.role === "user"
                        ? "bg-ink text-paper rounded-br-sm"
                        : "border border-hairline bg-card-surface text-ink rounded-bl-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                      {msg.links.map((link) => {
                        const isHeartLink = HEART_LINK_RE.test(
                          `${link.label} ${link.href}`
                        );
                        const isProjectLink = PROJECT_LINK_RE.test(link.href);

                        return link.external ? (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={
                              isHeartLink
                                ? () => setHeartActive(true)
                                : undefined
                            }
                            onMouseLeave={
                              isHeartLink
                                ? () => setHeartActive(false)
                                : undefined
                            }
                            onClick={() => {
                              playSfx("whoosh");
                              if (isProjectLink) triggerWink(1800);
                            }}
                            className="inline-flex items-center gap-1 rounded-full border border-hairline-strong bg-paper px-2.5 py-1 font-mono text-[10px] font-medium text-accent-ink transition-colors hover:border-accent"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ) : (
                          <button
                            key={link.label}
                            type="button"
                            onMouseEnter={
                              isHeartLink
                                ? () => setHeartActive(true)
                                : undefined
                            }
                            onMouseLeave={
                              isHeartLink
                                ? () => setHeartActive(false)
                                : undefined
                            }
                            onClick={() => handleQuickLink(link)}
                            className="inline-flex items-center gap-1 rounded-full border border-hairline-strong bg-paper px-2.5 py-1 font-mono text-[10px] font-medium text-accent-ink transition-colors hover:border-accent cursor-pointer"
                          >
                            {link.copyEmail ? (
                              <>
                                {copiedEmail ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                <span>{copiedEmail ? "Copied ✓" : link.label}</span>
                              </>
                            ) : (
                              <>
                                <span>{link.label}</span>
                                <ArrowUpRight className="h-3 w-3" />
                              </>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              ))}

              {typing && (
                <div className="inline-flex items-center gap-1 rounded-2xl border border-hairline bg-card-surface px-3.5 py-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce" />
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-accent animate-bounce [animation-delay:240ms]" />
                </div>
              )}
            </div>

            {/* Starter Chips */}
            <div className="relative z-10 shrink-0 border-t border-hairline px-3 pt-2.5 pb-2">
              <div className="flex flex-wrap gap-1.5">
                {STARTER_CHIPS.map((chip) => {
                  const isContactChip = /hire|contact/i.test(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onMouseEnter={
                        isContactChip ? () => setHeartActive(true) : undefined
                      }
                      onMouseLeave={
                        isContactChip ? () => setHeartActive(false) : undefined
                      }
                      onClick={() => sendQuery(chip)}
                      className="whitespace-nowrap rounded-full border border-hairline bg-paper/75 px-2.5 py-1 font-sans text-[11px] font-medium text-ink-soft transition-colors hover:border-accent hover:text-ink cursor-pointer"
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Text Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendQuery(inputValue);
              }}
              className="relative z-10 shrink-0 flex items-center gap-2 border-t border-hairline bg-paper/45 p-3"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => {
                  wakeUp();
                  setInputValue(e.target.value);
                }}
                placeholder="Ask about projects, certs, hiring..."
                aria-label="Ask SoniBot a question"
                className="flex-1 rounded-full border border-hairline-strong bg-paper px-3.5 py-2 font-sans text-xs text-ink placeholder:text-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!inputValue.trim()}
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-paper transition-opacity hover:opacity-90 disabled:opacity-35 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Robot Companion + Pulsing Tooltip */}
      <div className="pointer-events-auto relative flex items-center gap-2.5">
        {/* Brief "Hi!" micro speech pill while waving on load */}
        <AnimatePresence>
          {showFloatingHi && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.78 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.84 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="pointer-events-none absolute -top-9 right-1.5 z-30 rounded-full border border-violet-400/35 bg-nav-surface px-2.5 py-0.5 font-display text-[11px] font-bold text-ink backdrop-blur-xl shadow-md"
            >
              Hi!
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {!open && hovered && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: 8, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.94 }}
              transition={{ duration: 0.18 }}
              className="pointer-events-none hidden sm:flex items-center gap-1.5 rounded-full border border-hairline-strong bg-nav-surface px-3 py-1.5 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_8px_24px_-8px_rgba(0,0,0,0.26)]"
            >
              <Sparkles className="h-3 w-3 text-accent" />
              <span className="whitespace-nowrap font-sans text-xs font-semibold text-ink">
                Ask SoniBot
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          ref={botButtonRef}
          type="button"
          onClick={() => {
            if (open) {
              playSfx("tick");
              setOpen(false);
            } else {
              playSfx("chime");
              openDrawer();
            }
          }}
          onMouseEnter={() => {
            wakeUp();
            setHovered(true);
            playSfx("tick");
          }}
          onMouseLeave={() => setHovered(false)}
          animate={
            prefersReduced
              ? undefined
              : expression === "sleepy"
              ? { y: [0, -2, 0] }
              : { y: [0, -6, 0] }
          }
          transition={{
            duration: expression === "sleepy" ? 4.6 : 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          whileTap={{ scale: 0.92 }}
          aria-label={open ? "Close SoniBot assistant" : "Open SoniBot assistant"}
          aria-expanded={open}
          className="relative flex h-[72px] w-[72px] items-center justify-center rounded-full border border-violet-400/35 bg-nav-surface backdrop-blur-xl shadow-[inset_0_1px_1px_rgba(255,255,255,0.32),0_14px_40px_-10px_rgba(139,92,246,0.42),0_10px_28px_-12px_rgba(34,211,238,0.32)] transition-colors hover:border-cyan-400/80 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {/* Sleek violet/cyan ambient halo behind robot */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full opacity-45 blur-md"
            style={{
              background:
                "linear-gradient(135deg, rgba(139, 92, 246, 0.72), rgba(34, 211, 238, 0.72))",
            }}
          />
          {/* Soft inner glass highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/25 via-transparent to-transparent"
          />
          <div className="relative z-10">
            <MiniRobotFace
              size={58}
              expression={expression}
              hovered={hovered}
              eyeOffsetX={eyeX}
              eyeOffsetY={eyeY}
              blinking={blinking}
              showZzz
            />
          </div>
        </motion.button>
      </div>
    </div>
  );
}
