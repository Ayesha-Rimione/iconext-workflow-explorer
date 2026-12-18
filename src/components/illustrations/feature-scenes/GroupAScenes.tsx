import React from "react";
import { motion } from "motion/react";
import type { FeatureSceneId } from "@/src/types/workflow";

export interface SceneRenderProps {
  sceneId: FeatureSceneId;
  accent: string;
  animateNow: boolean;
  isHovered: boolean;
}

export const renderGroupAScene = ({
  sceneId,
  accent,
  animateNow,
  isHovered,
}: SceneRenderProps): React.ReactNode | null => {
  const ink = "var(--svg-ink)";
  const muted = "var(--svg-muted)";
  const panel = "var(--svg-panel)";
  const well = "var(--svg-well)";
  const speed = isHovered ? 0.78 : 1;

  switch (sceneId) {
    // =========================================================================
    // A. EZDocument (6 features)
    // =========================================================================
    case "feat-ezdoc-storage":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Cloud repository */}
          <path
            d="M148 84h48a16 16 0 0 0 2-31.8A22 22 0 0 0 155 46a18 18 0 0 0-7 38z"
            fill={well}
            stroke={accent}
            strokeWidth="1.7"
          />
          <path d="M164 67h22M175 56v22" stroke={accent} strokeOpacity="0.65" strokeWidth="1.6" />
          {/* Department documents converging */}
          {[
            { y: 20, label: "HR" },
            { y: 50, label: "FIN" },
            { y: 80, label: "OPS" },
          ].map((doc, idx) => (
            <motion.g
              key={doc.label}
              animate={
                animateNow
                  ? { x: [0, 74, 74], opacity: [0.95, 1, 0.2] }
                  : { x: 20, opacity: 0.9 }
              }
              transition={{
                duration: 2.1 * speed,
                delay: idx * 0.38,
                repeat: animateNow ? Infinity : 0,
                ease: "easeInOut",
              }}
            >
              <rect x="20" y={doc.y} width="34" height="22" rx="3" fill={panel} stroke={accent} strokeWidth="1.3" />
              <text x="27" y={doc.y + 14} fontSize="7.5" fontWeight="700" fill={ink}>
                {doc.label}
              </text>
            </motion.g>
          ))}
          <path d="M62 31h72M62 61h68M62 91h74" stroke={accent} strokeOpacity="0.28" strokeDasharray="3 4" />
        </svg>
      );

    case "feat-ezdoc-search":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Search bar */}
          <rect x="26" y="16" width="188" height="22" rx="4" fill={panel} stroke={accent} strokeOpacity="0.7" />
          <circle cx="38" cy="27" r="4.5" stroke={accent} strokeWidth="1.5" />
          <line x1="41.5" y1="30.5" x2="45" y2="34" stroke={accent} strokeWidth="1.5" />
          <motion.rect
            x="52"
            y="24"
            width="64"
            height="6"
            rx="2"
            fill={accent}
            fillOpacity="0.35"
            animate={animateNow ? { width: [24, 92, 64] } : { width: 64 }}
            transition={{ duration: 2.4 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          {/* Document lines being scanned */}
          <rect x="26" y="46" width="188" height="58" rx="5" fill={well} stroke={muted} strokeOpacity="0.3" />
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <line x1="38" y1={60 + row * 14} x2="178" y2={60 + row * 14} stroke={muted} strokeOpacity="0.45" strokeWidth="2.5" />
              <motion.rect
                x="72"
                y={55 + row * 14}
                width="44"
                height="10"
                rx="2"
                fill={accent}
                animate={
                  animateNow
                    ? { opacity: row === 1 ? [0.15, 0.5, 0.15] : [0.05, 0.15, 0.05] }
                    : { opacity: row === 1 ? 0.4 : 0.1 }
                }
                transition={{ duration: 1.8 * speed, repeat: animateNow ? Infinity : 0 }}
              />
            </g>
          ))}
          <motion.g
            animate={animateNow ? { x: [-28, 36, -28] } : { x: 0 }}
            transition={{ duration: 2.6 * speed, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <circle cx="120" cy="74" r="16" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="2" />
            <line x1="131" y1="85" x2="142" y2="96" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    case "feat-ezdoc-share":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Sender doc */}
          <rect x="22" y="34" width="44" height="52" rx="4" fill={panel} stroke={muted} strokeOpacity="0.4" />
          <line x1="30" y1="48" x2="58" y2="48" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="30" y1="58" x2="52" y2="58" stroke={accent} strokeWidth="2" />
          {/* Link bridge */}
          <line x1="70" y1="60" x2="170" y2="60" stroke={accent} strokeOpacity="0.45" strokeWidth="2" strokeDasharray="4 4" />
          {/* Travelling document token */}
          <motion.g
            animate={animateNow ? { x: [0, 72, 0] } : { x: 36 }}
            transition={{ duration: 2.8 * speed, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <rect x="74" y="48" width="22" height="24" rx="3" fill={panel} stroke={accent} strokeWidth="1.6" />
            <line x1="79" y1="56" x2="91" y2="56" stroke={accent} strokeWidth="1.6" />
            <line x1="79" y1="62" x2="88" y2="62" stroke={muted} strokeWidth="1.6" />
          </motion.g>
          {/* Lock shield center */}
          <circle cx="120" cy="30" r="13" fill={well} stroke={accent} strokeWidth="1.5" />
          <rect x="114" y="29" width="12" height="9" rx="2" fill={accent} />
          <path d="M116.5 29v-3.5a3.5 3.5 0 0 1 7 0V29" stroke={ink} strokeWidth="1.4" />
          {/* Internal & External receivers */}
          <rect x="174" y="24" width="44" height="28" rx="4" fill={well} stroke={accent} strokeOpacity="0.8" />
          <text x="183" y="41" fontSize="7.5" fontWeight="600" fill={ink}>INT</text>
          <rect x="174" y="68" width="44" height="28" rx="4" fill={well} stroke={accent} strokeOpacity="0.8" />
          <text x="183" y="85" fontSize="7.5" fontWeight="600" fill={ink}>EXT</text>
        </svg>
      );

    case "feat-ezdoc-rbac":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {[
            { y: 18, role: "ADMIN", bars: 3 },
            { y: 49, role: "EDITOR", bars: 2 },
            { y: 80, role: "VIEWER", bars: 1 },
          ].map((row, idx) => (
            <g key={row.role}>
              <rect x="24" y={row.y} width="192" height="24" rx="4" fill={panel} stroke={muted} strokeOpacity="0.3" />
              <circle cx="40" cy={row.y + 12} r="6.5" fill={accent} fillOpacity={0.22} stroke={accent} strokeWidth="1.4" />
              <text x="54" y={row.y + 15} fontSize="8" fontWeight="700" fill={ink}>
                {row.role}
              </text>
              {[0, 1, 2].map((b) => (
                <motion.rect
                  key={b}
                  x={124 + b * 28}
                  y={row.y + 7}
                  width="22"
                  height="10"
                  rx="2"
                  fill={b < row.bars ? accent : well}
                  stroke={b < row.bars ? accent : muted}
                  strokeOpacity={b < row.bars ? 1 : 0.35}
                  animate={
                    animateNow && b < row.bars
                      ? { opacity: [0.55, 1, 0.55] }
                      : { opacity: b < row.bars ? 0.95 : 0.35 }
                  }
                  transition={{
                    duration: 1.8 * speed,
                    delay: idx * 0.25 + b * 0.15,
                    repeat: animateNow ? Infinity : 0,
                  }}
                />
              ))}
            </g>
          ))}
        </svg>
      );

    case "feat-ezdoc-alerts":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="34" y="20" width="112" height="82" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          <rect x="34" y="20" width="112" height="18" rx="5" fill={accent} fillOpacity="0.2" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => {
            const col = c % 4;
            const row = Math.floor(c / 4);
            const isDue = c === 6;
            return (
              <motion.rect
                key={c}
                x={46 + col * 23}
                y={48 + row * 22}
                width="16"
                height="14"
                rx="2.5"
                fill={isDue ? accent : well}
                animate={
                  animateNow && isDue
                    ? { scale: [1, 1.15, 1], opacity: [0.75, 1, 0.75] }
                    : { scale: 1 }
                }
                transition={{ duration: 1.4 * speed, repeat: animateNow ? Infinity : 0 }}
                style={{ transformOrigin: `${54 + col * 23}px ${55 + row * 22}px` }}
              />
            );
          })}
          {/* Approaching alert badge */}
          <motion.g
            animate={animateNow ? { y: [0, -4, 0] } : { y: 0 }}
            transition={{ duration: 1.6 * speed, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="158" y="34" width="54" height="44" rx="5" fill={well} stroke={accent} strokeWidth="1.6" />
            <path d="M185 45a8 8 0 0 1 8 8v6l2 3h-20l2-3v-6a8 8 0 0 1 8-8z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.5" />
            <text x="171" y="71" fontSize="7" fontWeight="700" fill={accent}>DUE SOON</text>
          </motion.g>
        </svg>
      );

    case "feat-ezdoc-audit":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="28" y="16" width="184" height="88" rx="5" fill={panel} stroke={muted} strokeOpacity="0.3" />
          <line x1="56" y1="30" x2="56" y2="92" stroke={accent} strokeOpacity="0.35" strokeWidth="2" />
          {[
            { y: 32, tag: "VIEW" },
            { y: 58, tag: "EDIT" },
            { y: 84, tag: "SYNC" },
          ].map((ev, i) => (
            <motion.g
              key={ev.tag}
              animate={animateNow ? { opacity: [0.45, 1, 0.45] } : { opacity: 0.92 }}
              transition={{ duration: 1.8 * speed, delay: i * 0.42, repeat: animateNow ? Infinity : 0 }}
            >
              <circle cx="56" cy={ev.y} r="5" fill={accent} />
              <line x1="72" y1={ev.y} x2="148" y2={ev.y} stroke={ink} strokeOpacity="0.55" strokeWidth="2" />
              <rect x="160" y={ev.y - 7} width="38" height="14" rx="2.5" fill={well} stroke={accent} strokeOpacity="0.7" />
              <text x="168" y={ev.y + 3} fontSize="7" fontWeight="700" fill={accent}>
                {ev.tag}
              </text>
            </motion.g>
          ))}
        </svg>
      );

    // =========================================================================
    // B. EZBooking (6 features)
    // =========================================================================
    case "feat-ezbook-webmobile":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Desktop frame */}
          <rect x="22" y="22" width="108" height="72" rx="5" fill={panel} stroke={muted} strokeOpacity="0.45" />
          <rect x="22" y="22" width="108" height="13" rx="5" fill={well} />
          <circle cx="32" cy="28.5" r="2" fill={accent} />
          <rect x="34" y="44" width="48" height="10" rx="2" fill={accent} fillOpacity="0.22" stroke={accent} />
          <rect x="34" y="60" width="84" height="8" rx="2" fill={well} />
          <rect x="34" y="74" width="60" height="8" rx="2" fill={well} />
          {/* Mobile frame */}
          <rect x="164" y="18" width="50" height="84" rx="7" fill={panel} stroke={accent} strokeWidth="1.6" />
          <rect x="172" y="30" width="34" height="12" rx="2" fill={accent} fillOpacity="0.25" />
          <rect x="172" y="48" width="34" height="8" rx="2" fill={well} />
          <rect x="172" y="62" width="34" height="8" rx="2" fill={well} />
          <rect x="178" y="80" width="22" height="10" rx="2" fill={accent} />
          {/* Form card transitioning */}
          <motion.rect
            x="110"
            y="48"
            width="28"
            height="18"
            rx="3"
            fill={accent}
            fillOpacity="0.25"
            stroke={accent}
            strokeWidth="1.6"
            animate={animateNow ? { x: [104, 140, 104] } : { x: 122 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          />
        </svg>
      );

    case "feat-ezbook-availability":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="22" y="18" width="196" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[0, 1, 2].map((row) => (
            <g key={row}>
              <rect x="32" y={30 + row * 24} width="46" height="16" rx="3" fill={well} stroke={accent} strokeOpacity="0.6" />
              <text x="38" y={41 + row * 24} fontSize="7" fontWeight="700" fill={ink}>CAR 0{row + 1}</text>
              {[0, 1, 2, 3].map((slot) => {
                const free = (row + slot) % 2 === 0;
                return (
                  <motion.rect
                    key={slot}
                    x={88 + slot * 30}
                    y={31 + row * 24}
                    width="24"
                    height="14"
                    rx="2.5"
                    fill={free ? accent : well}
                    fillOpacity={free ? 0.8 : 0.7}
                    animate={
                      animateNow && free
                        ? { opacity: [0.5, 1, 0.5] }
                        : { opacity: free ? 0.9 : 0.45 }
                    }
                    transition={{
                      duration: 1.9 * speed,
                      delay: (row + slot) * 0.2,
                      repeat: animateNow ? Infinity : 0,
                    }}
                  />
                );
              })}
            </g>
          ))}
        </svg>
      );

    case "feat-ezbook-workflows":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <line x1="48" y1="60" x2="192" y2="60" stroke={accent} strokeOpacity="0.4" strokeWidth="2" />
          {[
            { x: 42, label: "REQ" },
            { x: 120, label: "SUPV" },
            { x: 198, label: "ADMIN" },
          ].map((node) => (
            <g key={node.label}>
              <rect x={node.x - 24} y="38" width="48" height="44" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
              <text x={node.x} y="63" textAnchor="middle" fontSize="8" fontWeight="700" fill={ink}>
                {node.label}
              </text>
            </g>
          ))}
          <motion.circle
            cx="42"
            cy="60"
            r="6"
            fill={accent}
            animate={animateNow ? { cx: [42, 120, 198] } : { cx: 120 }}
            transition={{ duration: 2.3 * speed, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          />
        </svg>
      );

    case "feat-ezbook-line":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Driver phone */}
          <rect x="82" y="14" width="76" height="94" rx="10" fill={panel} stroke={accent} strokeWidth="1.7" />
          <line x1="110" y1="22" x2="130" y2="22" stroke={muted} strokeWidth="2" strokeLinecap="round" />
          <motion.g
            animate={animateNow ? { y: [-8, 0, 0], opacity: [0.3, 1, 1] } : { y: 0, opacity: 1 }}
            transition={{ duration: 2 * speed, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="90" y="34" width="60" height="34" rx="5" fill={well} stroke="#16A34A" strokeWidth="1.5" />
            <rect x="96" y="40" width="24" height="10" rx="2" fill="#16A34A" />
            <text x="108" y="47.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#FFFFFF">LINE</text>
            <line x1="96" y1="57" x2="142" y2="57" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
            <line x1="96" y1="63" x2="130" y2="63" stroke={accent} strokeWidth="2" />
          </motion.g>
          <rect x="94" y="76" width="52" height="18" rx="3" fill={accent} fillOpacity="0.18" />
          <text x="120" y="88" textAnchor="middle" fontSize="7" fontWeight="700" fill={accent}>DRIVER ALERT</text>
        </svg>
      );

    case "feat-ezbook-expense":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="192" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {/* Animated expense bars */}
          {[28, 46, 36, 54].map((h, i) => (
            <motion.rect
              key={i}
              x={38 + i * 22}
              y={88 - h}
              width="14"
              height={h}
              rx="2"
              fill={i === 3 ? accent : well}
              stroke={accent}
              strokeOpacity="0.7"
              animate={animateNow ? { height: [h * 0.65, h, h * 0.85], y: [88 - h * 0.65, 88 - h, 88 - h * 0.85] } : undefined}
              transition={{ duration: 2 * speed, delay: i * 0.2, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
          {/* Usage record rows */}
          {[0, 1, 2].map((r) => (
            <g key={r}>
              <rect x="132" y={32 + r * 20} width="72" height="13" rx="2.5" fill={well} />
              <line x1="138" y1={38.5 + r * 20} x2="176" y2={38.5 + r * 20} stroke={ink} strokeOpacity="0.55" strokeWidth="2" />
              <circle cx="194" cy={38.5 + r * 20} r="3" fill={accent} />
            </g>
          ))}
        </svg>
      );

    case "feat-ezbook-lang":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="22" width="188" height="76" rx="6" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[
            { x: 40, code: "TH", name: "ไทย" },
            { x: 96, code: "EN", name: "ENG" },
            { x: 152, code: "JP", name: "日本語" },
          ].map((lang, idx) => (
            <motion.g
              key={lang.code}
              animate={
                animateNow
                  ? { y: [0, -4, 0], opacity: [0.6, 1, 0.6] }
                  : { opacity: idx === 1 ? 1 : 0.75 }
              }
              transition={{ duration: 2.1 * speed, delay: idx * 0.55, repeat: animateNow ? Infinity : 0 }}
            >
              <rect
                x={lang.x}
                y="38"
                width="48"
                height="44"
                rx="4"
                fill={well}
                stroke={accent}
                strokeWidth="1.5"
              />
              <text x={lang.x + 24} y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill={accent}>
                {lang.code}
              </text>
              <text x={lang.x + 24} y="72" textAnchor="middle" fontSize="8" fill={ink}>
                {lang.name}
              </text>
            </motion.g>
          ))}
        </svg>
      );

    // =========================================================================
    // C. EZApprove (6 features)
    // =========================================================================
    case "feat-ezapp-templates":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Palette fields */}
          <rect x="22" y="20" width="56" height="80" rx="4" fill={well} stroke={muted} strokeOpacity="0.35" />
          {[0, 1, 2].map((b) => (
            <rect key={b} x="29" y={30 + b * 22} width="42" height="14" rx="2.5" fill={panel} stroke={accent} strokeOpacity="0.65" />
          ))}
          {/* Form canvas */}
          <rect x="94" y="18" width="124" height="84" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          <rect x="106" y="28" width="100" height="14" rx="2.5" fill={well} />
          <motion.rect
            x="106"
            y="50"
            width="100"
            height="16"
            rx="2.5"
            fill={accent}
            fillOpacity="0.22"
            stroke={accent}
            strokeDasharray="3 3"
            animate={animateNow ? { x: [82, 106, 106], opacity: [0.4, 1, 0.9] } : { x: 106 }}
            transition={{ duration: 2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          <rect x="106" y="74" width="66" height="14" rx="2.5" fill={well} />
        </svg>
      );

    case "feat-ezapp-workflows":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <path d="M46 60h148M120 60V32h48" stroke={accent} strokeOpacity="0.45" strokeWidth="1.8" />
          {[
            { cx: 46, cy: 60, lbl: "N1" },
            { cx: 120, cy: 60, lbl: "N2" },
            { cx: 194, cy: 60, lbl: "N3" },
            { cx: 168, cy: 32, lbl: "DEL" },
          ].map((n) => (
            <g key={n.lbl}>
              <rect x={n.cx - 18} y={n.cy - 14} width="36" height="28" rx="4" fill={panel} stroke={accent} strokeWidth="1.4" />
              <text x={n.cx} y={n.cy + 3} textAnchor="middle" fontSize="8" fontWeight="700" fill={ink}>{n.lbl}</text>
            </g>
          ))}
          <motion.circle
            cx="46"
            cy="60"
            r="5.5"
            fill={accent}
            animate={animateNow ? { cx: [46, 120, 194] } : { cx: 120 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
        </svg>
      );

    case "feat-ezapp-dashboard":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="22" y="18" width="196" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[
            { x: 32, label: "APPR", color: "#16A34A", w: 46 },
            { x: 96, label: "PEND", color: accent, w: 34 },
            { x: 160, label: "REVW", color: "#6366F1", w: 28 },
          ].map((card, i) => (
            <motion.g
              key={card.label}
              animate={animateNow ? { opacity: [0.65, 1, 0.65] } : { opacity: 0.95 }}
              transition={{ duration: 1.9 * speed, delay: i * 0.35, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x={card.x} y="28" width="48" height="32" rx="3" fill={well} stroke={card.color} strokeWidth="1.4" />
              <text x={card.x + 24} y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill={card.color}>{card.label}</text>
              <rect x={card.x} y="70" width={card.w} height="8" rx="2" fill={card.color} fillOpacity="0.75" />
            </motion.g>
          ))}
        </svg>
      );

    case "feat-ezapp-routing":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="22" y="46" width="42" height="28" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
          <text x="43" y="63" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ink}>LIMIT</text>
          <path d="M64 60h34l24-24h44M98 60l24 24h44" stroke={accent} strokeOpacity="0.55" strokeWidth="1.8" />
          <rect x="166" y="22" width="52" height="26" rx="4" fill={well} stroke={accent} strokeWidth="1.4" />
          <text x="192" y="38" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ink}>MGR</text>
          <rect x="166" y="72" width="52" height="26" rx="4" fill={well} stroke={accent} strokeWidth="1.4" />
          <text x="192" y="88" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={accent}>EXEC</text>
          <motion.circle
            cx="64"
            cy="60"
            r="5"
            fill={accent}
            animate={animateNow ? { cx: [64, 98, 122, 166], cy: [60, 60, 35, 35] } : { cx: 122, cy: 35 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
        </svg>
      );

    case "feat-ezapp-notifications":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <path d="M44 66Q120 26 192 64" stroke={accent} strokeOpacity="0.4" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="42" cy="66" r="14" fill={well} stroke={accent} strokeOpacity="0.7" />
          <text x="42" y="69" textAnchor="middle" fontSize="7" fontWeight="700" fill={ink}>SYS</text>
          <rect x="174" y="42" width="42" height="44" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
          <circle cx="195" cy="57" r="6" fill={accent} fillOpacity="0.25" stroke={accent} />
          <line x1="184" y1="74" x2="206" y2="74" stroke={ink} strokeOpacity="0.5" strokeWidth="2" />
          <motion.g
            animate={animateNow ? { x: [0, 96, 96], y: [0, -18, 0], opacity: [1, 1, 0.25] } : { x: 48, y: -14 }}
            transition={{ duration: 2 * speed, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <rect x="58" y="54" width="28" height="20" rx="3" fill={panel} stroke={accent} strokeWidth="1.6" />
            <path d="M58 55l14 10 14-10" stroke={accent} strokeWidth="1.5" />
          </motion.g>
        </svg>
      );

    case "feat-ezapp-analytics":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="192" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[30, 48, 40, 62, 54].map((h, i) => (
            <motion.rect
              key={i}
              x={40 + i * 32}
              y={90 - h}
              width="18"
              height={h}
              rx="2.5"
              fill={accent}
              fillOpacity={0.25 + i * 0.14}
              stroke={accent}
              animate={animateNow ? { height: [h * 0.7, h, h * 0.8], y: [90 - h * 0.7, 90 - h, 90 - h * 0.8] } : undefined}
              transition={{ duration: 2 * speed, delay: i * 0.18, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
          <motion.path
            d="M49 58 L81 42 L113 48 L145 28 L177 34"
            stroke={ink}
            strokeWidth="2"
            strokeLinecap="round"
            animate={animateNow ? { pathLength: [0.3, 1, 1] } : { pathLength: 1 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
        </svg>
      );

    // =========================================================================
    // D. EZHR (6 features)
    // =========================================================================
    case "feat-ezhr-profiles":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {[0, 1, 2].map((idx) => (
            <motion.g
              key={idx}
              animate={
                animateNow
                  ? { y: [0, idx === 1 ? -6 : 3, 0] }
                  : { y: 0 }
              }
              transition={{ duration: 2.1 * speed, delay: idx * 0.25, repeat: animateNow ? Infinity : 0 }}
            >
              <rect
                x={26 + idx * 64}
                y="24"
                width="56"
                height="72"
                rx="5"
                fill={panel}
                stroke={idx === 1 ? accent : muted}
                strokeOpacity={idx === 1 ? 0.95 : 0.35}
                strokeWidth="1.5"
              />
              <circle cx={54 + idx * 64} cy="45" r="9" fill={accent} fillOpacity="0.22" stroke={accent} />
              <line x1={38 + idx * 64} y1="66" x2={70 + idx * 64} y2="66" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
              <line x1={42 + idx * 64} y1="76" x2={66 + idx * 64} y2="76" stroke={accent} strokeWidth="2" />
            </motion.g>
          ))}
        </svg>
      );

    case "feat-ezhr-leave":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="20" width="112" height="80" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          <rect x="24" y="20" width="112" height="16" rx="5" fill={accent} fillOpacity="0.22" />
          {/* Quota progress bar */}
          <rect x="36" y="46" width="88" height="10" rx="3" fill={well} />
          <motion.rect
            x="36"
            y="46"
            width="62"
            height="10"
            rx="3"
            fill={accent}
            animate={animateNow ? { width: [72, 48, 62] } : { width: 62 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          {[0, 1, 2, 3].map((d) => (
            <rect key={d} x={36 + d * 23} y="68" width="18" height="18" rx="3" fill={d === 2 ? accent : well} />
          ))}
          {/* Approval toast */}
          <motion.g
            animate={animateNow ? { x: [10, 0, 0], opacity: [0.5, 1, 0.5] } : { x: 0 }}
            transition={{ duration: 2 * speed, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="148" y="38" width="68" height="44" rx="5" fill={well} stroke="#16A34A" strokeWidth="1.6" />
            <circle cx="164" cy="54" r="6" fill="#16A34A" />
            <path d="M161 54l2 2 4-4" stroke="#FFF" strokeWidth="1.5" />
            <text x="155" y="74" fontSize="7" fontWeight="700" fill={ink}>APPROVED</text>
          </motion.g>
        </svg>
      );

    case "feat-ezhr-travel":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="30" y="20" width="96" height="80" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          <text x="42" y="37" fontSize="8" fontWeight="700" fill={accent}>CLAIM FORM</text>
          <line x1="42" y1="50" x2="112" y2="50" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="42" y1="62" x2="98" y2="62" stroke={muted} strokeWidth="2" />
          <rect x="42" y="74" width="44" height="14" rx="3" fill={accent} fillOpacity="0.24" stroke={accent} />
          <motion.g
            animate={animateNow ? { x: [0, 12, 0] } : { x: 0 }}
            transition={{ duration: 1.9 * speed, repeat: animateNow ? Infinity : 0 }}
          >
            <path d="M134 60h22" stroke={accent} strokeWidth="2" />
            <rect x="160" y="40" width="56" height="40" rx="5" fill={well} stroke={accent} strokeWidth="1.5" />
            <text x="188" y="57" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={accent}>STATUS</text>
            <text x="188" y="70" textAnchor="middle" fontSize="7" fontWeight="600" fill={ink}>CLEARED</text>
          </motion.g>
        </svg>
      );

    case "feat-ezhr-reporting":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Employee cards left */}
          {[0, 1].map((i) => (
            <rect key={i} x="24" y={28 + i * 36} width="56" height="28" rx="4" fill={well} stroke={muted} strokeOpacity="0.4" />
          ))}
          <path d="M84 42h38M84 78h38" stroke={accent} strokeOpacity="0.5" strokeWidth="1.6" strokeDasharray="3 3" />
          {/* HR report & FAQ */}
          <rect x="126" y="20" width="90" height="80" rx="5" fill={panel} stroke={accent} strokeWidth="1.6" />
          <text x="138" y="36" fontSize="7.5" fontWeight="700" fill={accent}>HR REPORT & FAQ</text>
          <motion.rect
            x="138"
            y="46"
            width="64"
            height="14"
            rx="2.5"
            fill={accent}
            fillOpacity="0.22"
            animate={animateNow ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.9 }}
            transition={{ duration: 1.7 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          <line x1="138" y1="72" x2="196" y2="72" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="138" y1="84" x2="178" y2="84" stroke={muted} strokeWidth="2" />
        </svg>
      );

    case "feat-ezhr-calendar":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="124" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          <rect x="24" y="18" width="124" height="16" rx="5" fill={well} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((idx) => {
            const c = idx % 4;
            const r = Math.floor(idx / 4);
            const hl = idx === 2 || idx === 5;
            return (
              <motion.rect
                key={idx}
                x={36 + c * 26}
                y={44 + r * 24}
                width="20"
                height="18"
                rx="3"
                fill={hl ? accent : well}
                animate={animateNow && hl ? { opacity: [0.55, 1, 0.55] } : undefined}
                transition={{ duration: 1.7 * speed, delay: idx * 0.2, repeat: animateNow ? Infinity : 0 }}
              />
            );
          })}
          {/* Mini attendance chart */}
          <rect x="158" y="18" width="58" height="84" rx="5" fill={well} stroke={accent} strokeOpacity="0.6" />
          {[26, 42, 34].map((h, i) => (
            <rect key={i} x={168 + i * 14} y={88 - h} width="9" height={h} rx="2" fill={accent} fillOpacity={0.45 + i * 0.2} />
          ))}
        </svg>
      );

    case "feat-ezhr-attendance":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Device */}
          <rect x="26" y="28" width="54" height="64" rx="6" fill={panel} stroke={accent} strokeWidth="1.6" />
          <circle cx="53" cy="52" r="10" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.5" />
          <rect x="38" y="72" width="30" height="8" rx="2" fill={accent} />
          {/* Sync pulse */}
          <motion.circle
            cx="118"
            cy="60"
            r="6"
            fill={accent}
            animate={animateNow ? { cx: [86, 152] } : { cx: 118 }}
            transition={{ duration: 1.5 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          <line x1="84" y1="60" x2="156" y2="60" stroke={accent} strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="2" />
          {/* HR Database */}
          <rect x="158" y="24" width="58" height="72" rx="5" fill={well} stroke={accent} strokeOpacity="0.8" />
          <text x="187" y="46" textAnchor="middle" fontSize="8" fontWeight="700" fill={accent}>HR SYNC</text>
          <line x1="168" y1="60" x2="206" y2="60" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="168" y1="74" x2="196" y2="74" stroke={muted} strokeWidth="2" />
        </svg>
      );

    default:
      return null;
  }
};
