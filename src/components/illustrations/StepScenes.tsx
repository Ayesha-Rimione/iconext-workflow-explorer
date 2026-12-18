import React from "react";
import { motion, useReducedMotion } from "motion/react";
import type { StepSceneId } from "@/src/types/workflow";

interface StepSceneProps {
  sceneId: StepSceneId;
  accent: string;
  isActive: boolean;
  isCompleted?: boolean;
  className?: string;
}

export const StepSceneRenderer: React.FC<StepSceneProps> = ({
  sceneId,
  accent,
  isActive,
  isCompleted = false,
  className = "w-full h-full",
}) => {
  const prefersReduced = useReducedMotion();
  const animateNow = isActive && !prefersReduced;
  const muted = "var(--svg-ink)";
  const panel = "var(--svg-panel)";
  const well = "var(--svg-well)";

  switch (sceneId) {
    // =========================================================================
    // A. EZDocument (5 steps)
    // =========================================================================
    case "ezdoc-upload":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="132" y="22" width="66" height="68" rx="6" fill={well} stroke={accent} strokeWidth="1.6" />
          <path d="M148 56h34M165 40v32" stroke={accent} strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="148" y="34" width="34" height="6" rx="2" fill={accent} fillOpacity="0.35" />
          {[0, 1, 2].map((i) => (
            <motion.g
              key={i}
              initial={{ x: 0, opacity: 0.9 }}
              animate={
                animateNow
                  ? { x: [0, 56, 56], opacity: [0.95, 1, 0.25] }
                  : { x: isCompleted ? 42 : 0, opacity: isCompleted ? 0.85 : 0.7 }
              }
              transition={{ duration: 1.8, delay: i * 0.35, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
            >
              <rect x="20" y={18 + i * 28} width="28" height="20" rx="3" fill={panel} stroke={accent} strokeWidth="1.4" />
              <line x1="26" y1={25 + i * 28} x2="42" y2={25 + i * 28} stroke={muted} strokeOpacity="0.7" strokeWidth="1.5" />
              <line x1="26" y1={31 + i * 28} x2="38" y2={31 + i * 28} stroke={accent} strokeWidth="1.5" />
            </motion.g>
          ))}
          <path d="M56 28H126M56 56H126M56 84H126" stroke={accent} strokeOpacity="0.32" strokeDasharray="3 4" />
        </svg>
      );

    case "ezdoc-organize":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          {[0, 1, 2].map((idx) => (
            <g key={idx}>
              <path
                d={`M${24 + idx * 62} 54h20l5 5h25v33H${24 + idx * 62}V54z`}
                fill={well}
                stroke={accent}
                strokeOpacity={0.75}
                strokeWidth="1.4"
              />
              <motion.rect
                x={30 + idx * 62}
                y="20"
                width="26"
                height="22"
                rx="3"
                fill={panel}
                stroke={muted}
                strokeOpacity="0.55"
                animate={animateNow ? { y: [18, 46, 46], opacity: [1, 1, 0.3] } : { y: isCompleted ? 44 : 22 }}
                transition={{ duration: 1.6, delay: idx * 0.28, repeat: animateNow ? Infinity : 0 }}
              />
              <rect x={32 + idx * 62} y="70" width="32" height="5" rx="1.5" fill={accent} fillOpacity="0.4" />
            </g>
          ))}
        </svg>
      );

    case "ezdoc-permissions":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="28" y="22" width="64" height="68" rx="5" fill={panel} stroke={muted} strokeOpacity="0.25" />
          <line x1="40" y1="38" x2="78" y2="38" stroke={muted} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="40" y1="50" x2="72" y2="50" stroke={muted} strokeOpacity="0.35" strokeWidth="2" />
          <line x1="40" y1="62" x2="66" y2="62" stroke={accent} strokeWidth="2" />
          <motion.g
            animate={animateNow ? { scale: [0.96, 1.05, 0.96] } : { scale: 1 }}
            transition={{ duration: 1.8, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "145px 56px" }}
          >
            <path
              d="M145 20l30 10v22c0 18-12 31-30 39-18-8-30-21-30-39V30l30-10z"
              fill={accent}
              fillOpacity="0.18"
              stroke={accent}
              strokeWidth="1.8"
            />
            <rect x="135" y="51" width="20" height="16" rx="3" fill={accent} />
            <path d="M139 51v-6a6 6 0 0 1 12 0v6" stroke={muted} strokeWidth="2" />
          </motion.g>
        </svg>
      );

    case "ezdoc-search":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={26 + i * 56}
                y="26"
                width="46"
                height="60"
                rx="4"
                fill={panel}
                stroke={i === 1 ? accent : muted}
                strokeOpacity={i === 1 ? 0.9 : 0.22}
                strokeWidth="1.4"
              />
              <line x1={34 + i * 56} y1="42" x2={64 + i * 56} y2="42" stroke={muted} strokeOpacity="0.55" strokeWidth="2" />
              <line x1={34 + i * 56} y1="54" x2={58 + i * 56} y2="54" stroke={accent} strokeOpacity="0.6" strokeWidth="2" />
            </g>
          ))}
          <motion.g
            animate={animateNow ? { x: [-34, 34, -34] } : { x: 0 }}
            transition={{ duration: 2.2, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <circle cx="110" cy="54" r="18" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="2.2" />
            <line x1="123" y1="67" x2="136" y2="80" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    case "ezdoc-monitor":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="26" y="18" width="168" height="76" rx="6" fill={panel} stroke={accent} strokeOpacity="0.6" />
          {[0, 1, 2].map((row) => (
            <motion.g
              key={row}
              animate={animateNow ? { opacity: [0.45, 1, 0.45] } : { opacity: 0.9 }}
              transition={{ duration: 1.5, delay: row * 0.3, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x="38" y={30 + row * 20} width="10" height="10" rx="2" fill={accent} />
              <line x1="56" y1={35 + row * 20} x2="132" y2={35 + row * 20} stroke={muted} strokeOpacity="0.65" strokeWidth="2" />
              <line x1="146" y1={35 + row * 20} x2="180" y2={35 + row * 20} stroke={accent} strokeWidth="2" />
            </motion.g>
          ))}
        </svg>
      );

    // =========================================================================
    // B. EZBooking (5 steps)
    // =========================================================================
    case "ezbook-select":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="22" y="20" width="84" height="72" rx="5" fill={panel} stroke={muted} strokeOpacity="0.24" />
          <rect x="22" y="20" width="84" height="16" rx="5" fill={accent} fillOpacity="0.28" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const target = r === 1 && c === 2;
              return (
                <motion.rect
                  key={`${r}-${c}`}
                  x={30 + c * 18}
                  y={44 + r * 14}
                  width="12"
                  height="9"
                  rx="2"
                  fill={target ? accent : well}
                  animate={target && animateNow ? { scale: [1, 1.22, 1] } : { scale: 1 }}
                  transition={{ duration: 1.2, repeat: animateNow ? Infinity : 0 }}
                />
              );
            })
          )}
          <path d="M126 68l10-16h38l12 16h12v14h-84V68h12z" fill={well} stroke={accent} strokeWidth="1.6" />
          <circle cx="140" cy="83" r="7" fill={panel} stroke={accent} strokeWidth="2" />
          <circle cx="180" cy="83" r="7" fill={panel} stroke={accent} strokeWidth="2" />
          <line x1="126" y1="34" x2="188" y2="34" stroke={accent} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="126" y1="42" x2="168" y2="42" stroke={muted} strokeOpacity="0.4" strokeWidth="2" />
        </svg>
      );

    case "ezbook-supervisor":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <motion.rect
            x="24"
            y="36"
            width="50"
            height="40"
            rx="4"
            fill={panel}
            stroke={accent}
            strokeWidth="1.4"
            animate={animateNow ? { x: [24, 52, 52] } : { x: 42 }}
            transition={{ duration: 1.6, repeat: animateNow ? Infinity : 0 }}
          />
          <path d="M84 56H122" stroke={accent} strokeWidth="1.6" strokeDasharray="4 4" />
          <circle cx="152" cy="42" r="13" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.6" />
          <path d="M134 74c3-9 33-9 36 0" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <motion.g
            animate={animateNow ? { scale: [0.8, 1.15, 1], opacity: [0.5, 1, 1] } : { scale: 1 }}
            transition={{ duration: 1.4, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "182px 44px" }}
          >
            <circle cx="182" cy="44" r="13" fill={accent} />
            <path d="M176 44l4 4 8-8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    case "ezbook-admin":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="24" y="24" width="66" height="64" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          <circle cx="57" cy="45" r="10" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.4" />
          <line x1="36" y1="68" x2="78" y2="68" stroke={muted} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="42" y1="76" x2="72" y2="76" stroke={accent} strokeWidth="2" />
          <motion.path
            d="M92 56H126"
            stroke={accent}
            strokeWidth="2"
            strokeDasharray="4 4"
            animate={animateNow ? { strokeDashoffset: [0, -16] } : {}}
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          />
          <rect x="128" y="24" width="68" height="64" rx="5" fill={panel} stroke={muted} strokeOpacity="0.28" />
          <path d="M138 64l8-13h30l9 13h6v11h-59V64h6z" fill={well} stroke={accent} strokeWidth="1.5" />
          <circle cx="148" cy="76" r="5.5" fill={panel} stroke={accent} strokeWidth="1.8" />
          <circle cx="176" cy="76" r="5.5" fill={panel} stroke={accent} strokeWidth="1.8" />
        </svg>
      );

    case "ezbook-updates":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <circle cx="110" cy="56" r="16" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.8" />
          <circle cx="110" cy="56" r="6" fill={accent} />
          {animateNow && (
            <circle cx="110" cy="56" r="24" stroke={accent} strokeWidth="1.4" className="radar-ping" />
          )}
          {[
            { cx: 40, cy: 32 },
            { cx: 40, cy: 80 },
            { cx: 180, cy: 32 },
            { cx: 180, cy: 80 },
          ].map((pt, i) => (
            <g key={i}>
              <line x1="110" y1="56" x2={pt.cx} y2={pt.cy} stroke={accent} strokeOpacity="0.4" strokeDasharray="3 3" />
              <circle cx={pt.cx} cy={pt.cy} r="12" fill={panel} stroke={accent} strokeWidth="1.4" />
              <circle cx={pt.cx} cy={pt.cy} r="4" fill={muted} />
            </g>
          ))}
        </svg>
      );

    case "ezbook-tracking":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <path d="M26 78 C70 78, 80 42, 118 42 C152 42, 160 72, 196 72" stroke={muted} strokeOpacity="0.25" strokeWidth="3" />
          <path d="M26 78 C70 78, 80 42, 118 42 C152 42, 160 72, 196 72" stroke={accent} strokeWidth="2" strokeDasharray="5 5" />
          <circle cx="28" cy="78" r="5" fill={accent} />
          <circle cx="194" cy="72" r="5" fill={accent} />
          <motion.g
            animate={animateNow ? { x: [-44, 48, -44] } : { x: 8 }}
            transition={{ duration: 2.4, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <rect x="92" y="28" width="38" height="20" rx="4" fill={well} stroke={accent} strokeWidth="1.6" />
            <circle cx="101" cy="49" r="4" fill={accent} />
            <circle cx="121" cy="49" r="4" fill={accent} />
          </motion.g>
        </svg>
      );

    // =========================================================================
    // C. EZApprove (5 steps)
    // =========================================================================
    case "ezapp-forms":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="56" y="16" width="108" height="80" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <motion.rect
              key={i}
              x="68"
              y={28 + i * 19}
              width="84"
              height="12"
              rx="2"
              fill={well}
              stroke={accent}
              strokeOpacity="0.6"
              animate={animateNow ? { opacity: [0.35, 1, 0.35], x: [62, 68, 68] } : { opacity: 1 }}
              transition={{ duration: 1.4, delay: i * 0.25, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
        </svg>
      );

    case "ezapp-configure":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          {[36, 110, 184].map((x, idx) => (
            <g key={x}>
              {idx < 2 && (
                <motion.line
                  x1={x + 18}
                  y1="56"
                  x2={x + 56}
                  y2="56"
                  stroke={accent}
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  animate={animateNow ? { strokeDashoffset: [0, -16] } : {}}
                  transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
                />
              )}
              <circle cx={x} cy="56" r="18" fill={panel} stroke={accent} strokeWidth="1.6" />
              <circle cx={x} cy="52" r="5" fill={accent} />
              <path d={`M${x - 8} 65c2-4 14-4 16 0`} stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      );

    case "ezapp-submit":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="134" y="24" width="60" height="64" rx="5" fill={well} stroke={accent} strokeWidth="1.5" />
          <motion.g
            animate={animateNow ? { x: [0, 56, 56], opacity: [1, 1, 0.2] } : { x: 24 }}
            transition={{ duration: 1.7, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="28" y="34" width="46" height="44" rx="4" fill={panel} stroke={accent} strokeWidth="1.6" />
            <line x1="36" y1="46" x2="66" y2="46" stroke={muted} strokeOpacity="0.7" strokeWidth="2" />
            <line x1="36" y1="56" x2="60" y2="56" stroke={accent} strokeWidth="2" />
          </motion.g>
          <path d="M150 56h28M170 48l8 8-8 8" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case "ezapp-email":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <path d="M36 56H184" stroke={accent} strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.6" />
          <motion.g
            animate={animateNow ? { x: [-40, 48, -40] } : { x: 0 }}
            transition={{ duration: 2.1, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <rect x="86" y="34" width="48" height="34" rx="4" fill={panel} stroke={accent} strokeWidth="1.8" />
            <path d="M88 37l22 17 22-17" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
          </motion.g>
          <circle cx="186" cy="56" r="12" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
        </svg>
      );

    case "ezapp-route":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          {[42, 110, 178].map((x, idx) => (
            <g key={x}>
              {idx < 2 && <line x1={x + 18} y1="56" x2={x + 50} y2="56" stroke={accent} strokeWidth="2" />}
              <motion.circle
                cx={x}
                cy="56"
                r="17"
                fill={panel}
                stroke={accent}
                strokeWidth="1.8"
                animate={animateNow ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                transition={{ duration: 1.5, delay: idx * 0.4, repeat: animateNow ? Infinity : 0 }}
                style={{ transformOrigin: `${x}px 56px` }}
              />
              <path d={`M${x - 6} 56l4 4 8-8`} stroke={muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          ))}
        </svg>
      );

    // =========================================================================
    // D. EZHR (5 steps)
    // =========================================================================
    case "ezhr-store":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="122" y="20" width="70" height="72" rx="6" fill={well} stroke={accent} strokeWidth="1.6" />
          <motion.g
            animate={animateNow ? { x: [0, 40, 0] } : { x: 18 }}
            transition={{ duration: 2.0, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="26" y="30" width="52" height="52" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
            <circle cx="52" cy="48" r="8" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1.4" />
            <line x1="36" y1="68" x2="68" y2="68" stroke={muted} strokeOpacity="0.65" strokeWidth="2" />
          </motion.g>
          <rect x="147" y="47" width="20" height="16" rx="2" fill={accent} />
          <path d="M151 47v-5a6 6 0 0 1 12 0v5" stroke={muted} strokeWidth="1.6" />
        </svg>
      );

    case "ezhr-selfservice":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="44" y="18" width="132" height="76" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          <circle cx="72" cy="46" r="12" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <motion.rect
              key={i}
              x="96"
              y={32 + i * 17}
              width="66"
              height="10"
              rx="2"
              fill={well}
              stroke={accent}
              strokeOpacity="0.65"
              animate={animateNow ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.9 }}
              transition={{ duration: 1.3, delay: i * 0.25, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
        </svg>
      );

    case "ezhr-leave":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="30" y="22" width="76" height="68" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          <rect x="30" y="22" width="76" height="14" rx="5" fill={accent} fillOpacity="0.25" />
          <rect x="44" y="46" width="16" height="12" rx="2" fill={accent} />
          <rect x="66" y="46" width="16" height="12" rx="2" fill={accent} fillOpacity="0.45" />
          <motion.g
            animate={animateNow ? { x: [0, 38, 38], opacity: [1, 1, 0.3] } : { x: 24 }}
            transition={{ duration: 1.8, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="116" y="34" width="44" height="44" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
            <line x1="124" y1="48" x2="152" y2="48" stroke={muted} strokeWidth="2" />
            <line x1="124" y1="60" x2="146" y2="60" stroke={accent} strokeWidth="2" />
          </motion.g>
        </svg>
      );

    case "ezhr-approve":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="36" y="26" width="68" height="60" rx="5" fill={panel} stroke={muted} strokeOpacity="0.28" />
          <line x1="48" y1="44" x2="90" y2="44" stroke={muted} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="48" y1="58" x2="82" y2="58" stroke={accent} strokeWidth="2" />
          <motion.g
            animate={animateNow ? { scale: [0.85, 1.12, 1] } : { scale: 1 }}
            transition={{ duration: 1.4, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "152px 56px" }}
          >
            <circle cx="152" cy="56" r="24" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="2" />
            <path d="M141 56l7 7 15-15" stroke={accent} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </svg>
      );

    case "ezhr-dashboard":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="24" y="18" width="172" height="76" rx="6" fill={panel} stroke={accent} strokeOpacity="0.6" />
          {[22, 38, 28, 44, 34].map((h, i) => (
            <motion.rect
              key={i}
              x={38 + i * 20}
              y={80 - h}
              width="12"
              height={h}
              rx="2"
              fill={accent}
              fillOpacity={0.45 + i * 0.12}
              animate={animateNow ? { scaleY: [0.8, 1.05, 0.8] } : { scaleY: 1 }}
              transition={{ duration: 1.6, delay: i * 0.15, repeat: animateNow ? Infinity : 0 }}
              style={{ transformOrigin: `${44 + i * 20}px 80px` }}
            />
          ))}
          <rect x="142" y="32" width="42" height="44" rx="4" fill={well} stroke={accent} strokeOpacity="0.5" />
          <circle cx="163" cy="54" r="12" stroke={accent} strokeWidth="3" strokeDasharray="52 80" />
        </svg>
      );

    // =========================================================================
    // E. EZStock (5 steps)
    // =========================================================================
    case "ezstock-record":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="52" y="28" width="60" height="56" rx="4" fill={well} stroke={accent} strokeWidth="1.6" />
          <motion.g
            animate={animateNow ? { x: [14, 0, 14] } : { x: 0 }}
            transition={{ duration: 1.8, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="94" y="38" width="76" height="36" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
            {[0, 1, 2, 3, 4].map((b) => (
              <rect key={b} x={104 + b * 7} y="46" width={b % 2 === 0 ? 3 : 2} height="18" fill={muted} />
            ))}
            <line x1="142" y1="50" x2="162" y2="50" stroke={accent} strokeWidth="2" />
            <line x1="142" y1="58" x2="156" y2="58" stroke={muted} strokeOpacity="0.5" strokeWidth="2" />
          </motion.g>
        </svg>
      );

    case "ezstock-movement":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <path d="M26 38H194" stroke={accent} strokeOpacity="0.35" strokeWidth="2" />
          <path d="M26 74H194" stroke={muted} strokeOpacity="0.22" strokeWidth="2" />
          <motion.rect
            x="38"
            y="24"
            width="28"
            height="24"
            rx="3"
            fill={panel}
            stroke={accent}
            strokeWidth="1.6"
            animate={animateNow ? { x: [38, 146, 38] } : { x: 96 }}
            transition={{ duration: 2.3, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          />
          <motion.rect
            x="146"
            y="60"
            width="28"
            height="24"
            rx="3"
            fill={panel}
            stroke={muted}
            strokeOpacity="0.7"
            strokeWidth="1.5"
            animate={animateNow ? { x: [146, 38, 146] } : { x: 96 }}
            transition={{ duration: 2.3, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          />
        </svg>
      );

    case "ezstock-levels":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="34" y="18" width="152" height="76" rx="5" fill={panel} stroke={muted} strokeOpacity="0.22" />
          <line x1="34" y1="56" x2="186" y2="56" stroke={muted} strokeOpacity="0.18" strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <motion.rect
              key={i}
              x={48 + i * 34}
              y={26 + (i % 2) * 8}
              width="22"
              height={22 - (i % 2) * 8}
              rx="2"
              fill={accent}
              fillOpacity={0.55 + i * 0.12}
              animate={animateNow ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.9 }}
              transition={{ duration: 1.5, delay: i * 0.2, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
          <rect x="48" y="68" width="124" height="12" rx="3" fill={well} />
          <rect x="48" y="68" width="92" height="12" rx="3" fill={accent} />
        </svg>
      );

    case "ezstock-fifo":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <path d="M26 84H194" stroke={muted} strokeOpacity="0.25" strokeWidth="2" />
          <motion.g
            animate={animateNow ? { x: [0, 36, 36], opacity: [1, 1, 0.35] } : { x: 16 }}
            transition={{ duration: 1.8, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="130" y="34" width="36" height="42" rx="4" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.8" />
            <text x="148" y="54" textAnchor="middle" fill={muted} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
              01
            </text>
            <text x="148" y="67" textAnchor="middle" fill={accent} fontSize="7" fontFamily="JetBrains Mono">
              EXP
            </text>
          </motion.g>
          <rect x="82" y="34" width="36" height="42" rx="4" fill={panel} stroke={muted} strokeOpacity="0.45" />
          <text x="100" y="58" textAnchor="middle" fill={muted} fontSize="10" fontFamily="JetBrains Mono">
            02
          </text>
          <rect x="34" y="34" width="36" height="42" rx="4" fill={panel} stroke={muted} strokeOpacity="0.25" />
          <text x="52" y="58" textAnchor="middle" fill={muted} fontSize="10" fontFamily="JetBrains Mono">
            03
          </text>
        </svg>
      );

    case "ezstock-dashboard":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="24" y="18" width="172" height="76" rx="6" fill={panel} stroke={accent} strokeOpacity="0.6" />
          <polyline
            points="38,70 68,54 98,60 128,36 160,44 182,28"
            stroke={accent}
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [38, 70],
            [68, 54],
            [98, 60],
            [128, 36],
            [160, 44],
            [182, 28],
          ].map(([cx, cy], idx) => (
            <motion.circle
              key={idx}
              cx={cx}
              cy={cy}
              r="3.5"
              fill={panel}
              stroke={accent}
              strokeWidth="1.5"
              animate={animateNow ? { scale: [1, 1.4, 1] } : { scale: 1 }}
              transition={{ duration: 1.5, delay: idx * 0.15, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
        </svg>
      );

    // =========================================================================
    // F. EZ e-Tax (4 steps)
    // =========================================================================
    case "etax-create":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="58" y="16" width="104" height="80" rx="5" fill={panel} stroke={accent} strokeWidth="1.6" />
          <line x1="72" y1="34" x2="124" y2="34" stroke={accent} strokeWidth="2.5" />
          {[0, 1, 2].map((i) => (
            <motion.line
              key={i}
              x1="72"
              y1={48 + i * 12}
              x2="148"
              y2={48 + i * 12}
              stroke={muted}
              strokeOpacity="0.55"
              strokeWidth="2"
              animate={animateNow ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.7 }}
              transition={{ duration: 1.4, delay: i * 0.25, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
          <rect x="116" y="76" width="34" height="12" rx="2" fill={accent} fillOpacity="0.3" />
        </svg>
      );

    case "etax-standards":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="24" y="28" width="48" height="56" rx="4" fill={panel} stroke={muted} strokeOpacity="0.35" />
          <line x1="34" y1="44" x2="62" y2="44" stroke={accent} strokeWidth="2" />
          <line x1="34" y1="56" x2="58" y2="56" stroke={muted} strokeOpacity="0.45" strokeWidth="2" />
          <motion.path
            d="M74 56H112M112 56L134 38M112 56L134 74"
            stroke={accent}
            strokeWidth="1.8"
            strokeDasharray="4 4"
            animate={animateNow ? { strokeDashoffset: [0, -16] } : {}}
            transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
          />
          <rect x="136" y="22" width="54" height="28" rx="4" fill={panel} stroke={accent} strokeWidth="1.6" />
          <text x="163" y="40" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
            PDF
          </text>
          <rect x="136" y="60" width="54" height="28" rx="4" fill={panel} stroke={accent} strokeWidth="1.6" />
          <text x="163" y="78" textAnchor="middle" fill={muted} fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
            XML
          </text>
        </svg>
      );

    case "etax-submit":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="26" y="34" width="42" height="44" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
          <text x="47" y="60" textAnchor="middle" fill={muted} fontSize="9" fontFamily="JetBrains Mono">
            XML
          </text>
          <line x1="72" y1="56" x2="146" y2="56" stroke={accent} strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="2" />
          <motion.circle
            cx="76"
            cy="56"
            r="5"
            fill={accent}
            animate={animateNow ? { cx: [76, 142] } : { cx: 112 }}
            transition={{ duration: 1.4, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          />
          <rect x="148" y="24" width="48" height="64" rx="5" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.6" />
          <path d="M158 48l14-10 14 10" stroke={muted} strokeWidth="1.6" />
          <line x1="162" y1="52" x2="162" y2="70" stroke={accent} strokeWidth="2" />
          <line x1="172" y1="52" x2="172" y2="70" stroke={accent} strokeWidth="2" />
          <line x1="182" y1="52" x2="182" y2="70" stroke={accent} strokeWidth="2" />
        </svg>
      );

    case "etax-archive":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="34" y="20" width="90" height="72" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x="46" y={30 + i * 18} width="66" height="12" rx="2" fill={well} stroke={accent} strokeOpacity="0.45" />
          ))}
          <motion.g
            animate={animateNow ? { scale: [0.94, 1.08, 0.94] } : { scale: 1 }}
            transition={{ duration: 1.8, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "156px 56px" }}
          >
            <circle cx="154" cy="52" r="18" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2" />
            <line x1="167" y1="65" x2="182" y2="80" stroke={accent} strokeWidth="3" strokeLinecap="round" />
            <path d="M148 52l4 4 9-9" stroke={muted} strokeWidth="1.8" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    // =========================================================================
    // G. EZLearning (5 steps)
    // =========================================================================
    case "ezlearn-courses":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="34" y="18" width="152" height="76" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => (
            <motion.g
              key={i}
              animate={animateNow ? { x: [0, 4, 0] } : { x: 0 }}
              transition={{ duration: 1.6, delay: i * 0.25, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x="48" y={28 + i * 20} width="124" height="14" rx="2.5" fill={well} stroke={accent} strokeOpacity="0.55" />
              <circle cx="58" cy={35 + i * 20} r="3" fill={accent} />
            </motion.g>
          ))}
        </svg>
      );

    case "ezlearn-upload":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="116" y="22" width="76" height="68" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          <path d="M148 44l16 11-16 11V44z" fill={accent} />
          <motion.g
            animate={animateNow ? { x: [0, 46, 46], opacity: [1, 1, 0.2] } : { x: 24 }}
            transition={{ duration: 1.7, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="26" y="28" width="38" height="24" rx="3" fill={panel} stroke={accent} strokeWidth="1.4" />
            <rect x="26" y="60" width="38" height="24" rx="3" fill={panel} stroke={muted} strokeOpacity="0.5" strokeWidth="1.4" />
          </motion.g>
        </svg>
      );

    case "ezlearn-assign":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.g
              key={i}
              animate={animateNow ? { x: [0, 14, 0] } : { x: 0 }}
              transition={{ duration: 1.8, delay: i * 0.2, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x="24" y={20 + i * 26} width="54" height="18" rx="3" fill={panel} stroke={accent} strokeWidth="1.4" />
              <circle cx="35" cy={29 + i * 26} r="4" fill={accent} />
              <line x1="45" y1={29 + i * 26} x2="70" y2={29 + i * 26} stroke={muted} strokeOpacity="0.6" strokeWidth="2" />
            </motion.g>
          ))}
          <path d="M84 56H116" stroke={accent} strokeWidth="1.8" strokeDasharray="3 3" />
          <rect x="120" y="24" width="74" height="64" rx="5" fill={well} stroke={accent} strokeWidth="1.6" />
          <line x1="134" y1="44" x2="180" y2="44" stroke={muted} strokeWidth="2" />
          <line x1="134" y1="58" x2="170" y2="58" stroke={accent} strokeWidth="2" />
        </svg>
      );

    case "ezlearn-quiz":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="44" y="18" width="132" height="76" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          {[0, 1, 2].map((i) => {
            const chosen = i === 1;
            return (
              <g key={i}>
                <circle
                  cx="64"
                  cy={35 + i * 20}
                  r="6"
                  fill={chosen ? accent : "transparent"}
                  stroke={accent}
                  strokeWidth="1.5"
                />
                <motion.line
                  x1="78"
                  y1={35 + i * 20}
                  x2="156"
                  y2={35 + i * 20}
                  stroke={chosen ? accent : muted}
                  strokeOpacity={chosen ? 1 : 0.4}
                  strokeWidth="2.2"
                  animate={chosen && animateNow ? { opacity: [0.5, 1, 0.5] } : { opacity: 1 }}
                  transition={{ duration: 1.4, repeat: animateNow ? Infinity : 0 }}
                />
              </g>
            );
          })}
        </svg>
      );

    case "ezlearn-progress":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="26" y="18" width="168" height="76" rx="6" fill={panel} stroke={accent} strokeOpacity="0.6" />
          <circle cx="72" cy="56" r="22" stroke={well} strokeWidth="6" />
          <motion.circle
            cx="72"
            cy="56"
            r="22"
            stroke={accent}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray="106 140"
            animate={animateNow ? { strokeDashoffset: [40, 0] } : { strokeDashoffset: 0 }}
            transition={{ duration: 1.5, repeat: animateNow ? Infinity : 0, repeatDelay: 0.6 }}
          />
          <rect x="112" y="38" width="64" height="8" rx="2" fill={accent} fillOpacity="0.85" />
          <rect x="112" y="54" width="52" height="8" rx="2" fill={accent} fillOpacity="0.55" />
          <rect x="112" y="70" width="68" height="8" rx="2" fill={accent} fillOpacity="0.35" />
        </svg>
      );

    // =========================================================================
    // H. EZAttendance (4 steps)
    // =========================================================================
    case "ezatt-checkin":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="44" y="18" width="48" height="76" rx="7" fill={panel} stroke={accent} strokeWidth="1.6" />
          <motion.rect
            x="52"
            y="64"
            width="32"
            height="14"
            rx="3"
            fill={accent}
            animate={animateNow ? { scale: [1, 0.92, 1] } : { scale: 1 }}
            transition={{ duration: 1.2, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "68px 71px" }}
          />
          <circle cx="146" cy="56" r="24" fill={panel} stroke={accent} strokeWidth="1.8" />
          <path d="M146 42v14l10 6" stroke={muted} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case "ezatt-zone":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <circle
            cx="110"
            cy="56"
            r="36"
            fill={accent}
            fillOpacity="0.08"
            stroke={accent}
            strokeDasharray="4 4"
            strokeWidth="1.5"
          />
          {animateNow && <circle cx="110" cy="56" r="20" stroke={accent} strokeWidth="1.6" className="radar-ping" />}
          <path
            d="M110 34c-10 0-17 7-17 17 0 12 17 27 17 27s17-15 17-27c0-10-7-17-17-17z"
            fill={accent}
          />
          <circle cx="110" cy="51" r="5" fill={panel} />
        </svg>
      );

    case "ezatt-monitor":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="26" y="18" width="168" height="76" rx="6" fill={panel} stroke={accent} strokeOpacity="0.65" />
          {[0, 1, 2].map((i) => (
            <motion.g
              key={i}
              animate={animateNow ? { opacity: [0.45, 1, 0.45] } : { opacity: 1 }}
              transition={{ duration: 1.5, delay: i * 0.25, repeat: animateNow ? Infinity : 0 }}
            >
              <circle cx="46" cy={36 + i * 20} r="5" fill={accent} />
              <line x1="60" y1={36 + i * 20} x2="128" y2={36 + i * 20} stroke={muted} strokeOpacity="0.6" strokeWidth="2" />
              <rect x="142" y={31 + i * 20} width="38" height="10" rx="2" fill={accent} fillOpacity="0.28" />
            </motion.g>
          ))}
        </svg>
      );

    case "ezatt-email":
      return (
        <svg viewBox="0 0 220 112" className={className} fill="none" aria-hidden="true">
          <rect x="28" y="30" width="44" height="52" rx="4" fill={panel} stroke={muted} strokeOpacity="0.3" />
          <line x1="36" y1="44" x2="62" y2="44" stroke={accent} strokeWidth="2" />
          <line x1="36" y1="54" x2="58" y2="54" stroke={muted} strokeOpacity="0.45" strokeWidth="2" />
          <path d="M78 56H186" stroke={accent} strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.6" />
          <motion.g
            animate={animateNow ? { x: [0, 56, 0] } : { x: 32 }}
            transition={{ duration: 2.1, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <rect x="88" y="38" width="46" height="34" rx="4" fill={panel} stroke={accent} strokeWidth="1.8" />
            <path d="M90 41l21 16 21-16" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
          </motion.g>
        </svg>
      );
  }
};
