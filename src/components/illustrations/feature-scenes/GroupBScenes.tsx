import React from "react";
import { motion } from "motion/react";
import type { SceneRenderProps } from "@/src/components/illustrations/feature-scenes/GroupAScenes";

export const renderGroupBScene = ({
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
    // E. EZStock (6 features)
    // =========================================================================
    case "feat-ezstock-overview":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="192" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[
            { y: 32, w: 96, low: false },
            { y: 54, w: 30, low: true },
            { y: 76, w: 82, low: false },
          ].map((row, i) => (
            <g key={i}>
              <rect x="38" y={row.y} width="112" height="12" rx="3" fill={well} />
              <motion.rect
                x="38"
                y={row.y}
                width={row.w}
                height="12"
                rx="3"
                fill={row.low ? "#EF4444" : accent}
                animate={
                  animateNow && row.low
                    ? { opacity: [0.55, 1, 0.55] }
                    : { opacity: 0.9 }
                }
                transition={{ duration: 1.4 * speed, repeat: animateNow ? Infinity : 0 }}
              />
            </g>
          ))}
          <motion.g
            animate={animateNow ? { scale: [0.95, 1.07, 0.95] } : { scale: 1 }}
            transition={{ duration: 1.5 * speed, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "184px 60px" }}
          >
            <rect x="162" y="42" width="44" height="36" rx="4" fill={well} stroke="#EF4444" strokeWidth="1.5" />
            <text x="184" y="59" textAnchor="middle" fontSize="8" fontWeight="700" fill="#EF4444">LOW</text>
            <text x="184" y="70" textAnchor="middle" fontSize="6.5" fill={ink}>ALERT</text>
          </motion.g>
        </svg>
      );

    case "feat-ezstock-movement":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="28" width="54" height="64" rx="4" fill={well} stroke={muted} strokeOpacity="0.45" />
          <text x="51" y="44" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ink}>ZONE A</text>
          <rect x="162" y="28" width="54" height="64" rx="4" fill={well} stroke={accent} strokeWidth="1.5" />
          <text x="189" y="44" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={accent}>ZONE B</text>
          <path d="M84 60h72" stroke={accent} strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="2" />
          <motion.g
            animate={animateNow ? { x: [0, 74, 0] } : { x: 36 }}
            transition={{ duration: 2.3 * speed, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          >
            <rect x="74" y="48" width="24" height="24" rx="3" fill={panel} stroke={accent} strokeWidth="1.6" />
            <line x1="80" y1="56" x2="92" y2="56" stroke={accent} strokeWidth="1.8" />
          </motion.g>
        </svg>
      );

    case "feat-ezstock-barcode":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="44" y="22" width="152" height="76" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          {[58, 66, 72, 82, 88, 98, 106, 114, 124, 130, 140, 150, 158, 168, 176].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="34"
              width={i % 3 === 0 ? 4 : 2}
              height="38"
              fill={ink}
              fillOpacity="0.82"
            />
          ))}
          <text x="120" y="88" textAnchor="middle" fontSize="8" fontWeight="700" fill={accent}>
            SN-2026-0842 / LOT-04
          </text>
          <motion.line
            x1="48"
            y1="52"
            x2="192"
            y2="52"
            stroke={accent}
            strokeWidth="2.4"
            animate={animateNow ? { y1: [34, 72, 34], y2: [34, 72, 34] } : { y1: 52, y2: 52 }}
            transition={{ duration: 1.8 * speed, repeat: animateNow ? Infinity : 0, ease: "easeInOut" }}
          />
        </svg>
      );

    case "feat-ezstock-fifo":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <line x1="24" y1="88" x2="216" y2="88" stroke={muted} strokeOpacity="0.4" strokeWidth="2" />
          <motion.g
            animate={animateNow ? { x: [0, 18, 0] } : { x: 0 }}
            transition={{ duration: 1.8 * speed, repeat: animateNow ? Infinity : 0 }}
          >
            <rect x="148" y="34" width="46" height="46" rx="4" fill={panel} stroke={accent} strokeWidth="1.9" />
            <text x="171" y="54" textAnchor="middle" fontSize="8" fontWeight="700" fill={accent}>FIFO</text>
            <text x="171" y="67" textAnchor="middle" fontSize="7" fill={ink}>OLDEST</text>
          </motion.g>
          {[
            { x: 32, lbl: "DAY 3" },
            { x: 90, lbl: "DAY 2" },
          ].map((b) => (
            <g key={b.lbl}>
              <rect x={b.x} y="42" width="46" height="38" rx="4" fill={well} stroke={muted} strokeOpacity="0.4" />
              <text x={b.x + 23} y="64" textAnchor="middle" fontSize="7.5" fill={muted}>{b.lbl}</text>
            </g>
          ))}
        </svg>
      );

    case "feat-ezstock-multiwh":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {[
            { x: 24, lbl: "WH-01" },
            { x: 158, lbl: "WH-02" },
          ].map((wh) => (
            <g key={wh.lbl}>
              <path
                d={`M${wh.x} 46l29-16 29 16v46H${wh.x}V46z`}
                fill={panel}
                stroke={accent}
                strokeOpacity="0.8"
                strokeWidth="1.5"
              />
              <text x={wh.x + 29} y="66" textAnchor="middle" fontSize="8" fontWeight="700" fill={ink}>
                {wh.lbl}
              </text>
            </g>
          ))}
          <path d="M88 64h64" stroke={accent} strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="3 4" />
          <motion.rect
            x="92"
            y="54"
            width="18"
            height="18"
            rx="2.5"
            fill={accent}
            animate={animateNow ? { x: [90, 132, 90] } : { x: 111 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
        </svg>
      );

    case "feat-ezstock-history":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="28" y="16" width="184" height="88" rx="5" fill={panel} stroke={muted} strokeOpacity="0.3" />
          <line x1="58" y1="30" x2="58" y2="90" stroke={accent} strokeOpacity="0.35" strokeWidth="2" />
          {[
            { y: 32, tag: "RCV +40" },
            { y: 58, tag: "TRF -12" },
            { y: 84, tag: "ISS -08" },
          ].map((item, i) => (
            <motion.g
              key={item.tag}
              animate={animateNow ? { opacity: [0.45, 1, 0.45] } : { opacity: 0.92 }}
              transition={{ duration: 1.8 * speed, delay: i * 0.4, repeat: animateNow ? Infinity : 0 }}
            >
              <circle cx="58" cy={item.y} r="5" fill={accent} />
              <line x1="74" y1={item.y} x2="136" y2={item.y} stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
              <rect x="148" y={item.y - 8} width="50" height="16" rx="2.5" fill={well} stroke={accent} strokeOpacity="0.65" />
              <text x="173" y={item.y + 3} textAnchor="middle" fontSize="7" fontWeight="700" fill={accent}>
                {item.tag}
              </text>
            </motion.g>
          ))}
        </svg>
      );

    // =========================================================================
    // F. EZ e-Tax (5 features)
    // =========================================================================
    case "feat-etax-create":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {[
            { x: 26, tag: "TAX INV" },
            { x: 102, tag: "RECEIPT" },
            { x: 178, tag: "CN / DN" },
          ].map((doc, idx) => (
            <motion.g
              key={doc.tag}
              animate={animateNow ? { y: [0, -5, 0] } : { y: 0 }}
              transition={{ duration: 2 * speed, delay: idx * 0.35, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x={doc.x} y="24" width="52" height="72" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
              <rect x={doc.x + 7} y="34" width="38" height="12" rx="2" fill={accent} fillOpacity="0.22" />
              <text x={doc.x + 26} y="43" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={accent}>
                {doc.tag}
              </text>
              <line x1={doc.x + 8} y1="58" x2={doc.x + 42} y2="58" stroke={ink} strokeOpacity="0.55" strokeWidth="2" />
              <line x1={doc.x + 8} y1="68" x2={doc.x + 36} y2="68" stroke={muted} strokeWidth="2" />
              <line x1={doc.x + 8} y1="78" x2={doc.x + 40} y2="78" stroke={accent} strokeWidth="2" />
            </motion.g>
          ))}
        </svg>
      );

    case "feat-etax-pdfxml":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="34" width="52" height="52" rx="4" fill={panel} stroke={muted} strokeOpacity="0.45" />
          <text x="50" y="63" textAnchor="middle" fontSize="8" fontWeight="700" fill={ink}>INVOICE</text>
          <path d="M80 60h26l16-22h22M106 60l16 22h22" stroke={accent} strokeOpacity="0.55" strokeWidth="1.8" />
          {[
            { y: 24, label: "PDF/A-3" },
            { y: 68, label: "XML RD" },
          ].map((out, i) => (
            <motion.g
              key={out.label}
              animate={animateNow ? { scale: [0.96, 1.04, 0.96] } : { scale: 1 }}
              transition={{ duration: 1.9 * speed, delay: i * 0.35, repeat: animateNow ? Infinity : 0 }}
              style={{ transformOrigin: `180px ${out.y + 15}px` }}
            >
              <rect x="148" y={out.y} width="64" height="30" rx="4" fill={well} stroke={accent} strokeWidth="1.6" />
              <text x="180" y={out.y + 18} textAnchor="middle" fontSize="8.5" fontWeight="700" fill={accent}>
                {out.label}
              </text>
            </motion.g>
          ))}
        </svg>
      );

    case "feat-etax-submit":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="40" width="48" height="44" rx="4" fill={panel} stroke={accent} strokeWidth="1.5" />
          <text x="48" y="65" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ink}>e-TAX</text>
          <path d="M76 62h80" stroke={accent} strokeOpacity="0.45" strokeDasharray="4 4" strokeWidth="2" />
          <motion.rect
            x="84"
            y="53"
            width="18"
            height="18"
            rx="3"
            fill={accent}
            animate={animateNow ? { x: [80, 138, 80] } : { x: 108 }}
            transition={{ duration: 2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          <rect x="160" y="26" width="56" height="68" rx="5" fill={well} stroke={accent} strokeWidth="1.6" />
          <path d="M188 38l16 8v12c0 10-7 17-16 21-9-4-16-11-16-21V46l16-8z" fill={accent} fillOpacity="0.22" stroke={accent} />
          <text x="188" y="88" textAnchor="middle" fontSize="6.5" fontWeight="700" fill={ink}>RD PORTAL</text>
        </svg>
      );

    case "feat-etax-storage":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="20" width="128" height="80" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[0, 1, 2].map((r) => (
            <motion.rect
              key={r}
              x="38"
              y={32 + r * 22}
              width="104"
              height="14"
              rx="3"
              fill={r === 1 ? accent : well}
              fillOpacity={r === 1 ? 0.25 : 1}
              stroke={r === 1 ? accent : muted}
              strokeOpacity={r === 1 ? 0.9 : 0.25}
              animate={animateNow && r === 1 ? { opacity: [0.65, 1, 0.65] } : undefined}
              transition={{ duration: 1.7 * speed, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
          <motion.g
            animate={animateNow ? { y: [-5, 5, -5] } : { y: 0 }}
            transition={{ duration: 2 * speed, repeat: animateNow ? Infinity : 0 }}
          >
            <circle cx="182" cy="54" r="17" fill={well} stroke={accent} strokeWidth="2" />
            <line x1="194" y1="66" x2="206" y2="78" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    case "feat-etax-security":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="30" y="24" width="84" height="72" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          <line x1="44" y1="44" x2="98" y2="44" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="44" y1="58" x2="88" y2="58" stroke={accent} strokeWidth="2" />
          <line x1="44" y1="72" x2="94" y2="72" stroke={muted} strokeWidth="2" />
          <motion.g
            animate={animateNow ? { scale: [0.96, 1.05, 0.96] } : { scale: 1 }}
            transition={{ duration: 1.8 * speed, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "168px 60px" }}
          >
            <path d="M168 22l32 10v24c0 18-13 31-32 39-19-8-32-21-32-39V32l32-10z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.7" />
            <rect x="157" y="54" width="22" height="17" rx="3" fill={accent} />
            <path d="M162 54v-6a6 6 0 0 1 12 0v6" stroke={ink} strokeWidth="1.8" />
          </motion.g>
        </svg>
      );

    // =========================================================================
    // G. EZLearning (6 features)
    // =========================================================================
    case "feat-ezlearn-courses":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="18" width="188" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[0, 1, 2].map((col) => (
            <motion.g
              key={col}
              animate={animateNow ? { y: [0, -4, 0] } : { y: 0 }}
              transition={{ duration: 2 * speed, delay: col * 0.3, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x={38 + col * 58} y="30" width="48" height="60" rx="4" fill={well} stroke={accent} strokeOpacity={0.75} />
              <rect x={44 + col * 58} y="38" width="36" height="12" rx="2" fill={accent} fillOpacity="0.28" />
              <line x1={44 + col * 58} y1="60" x2={78 + col * 58} y2="60" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
              <line x1={44 + col * 58} y1="70" x2={72 + col * 58} y2="70" stroke={muted} strokeWidth="2" />
            </motion.g>
          ))}
        </svg>
      );

    case "feat-ezlearn-media":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Course player */}
          <rect x="120" y="22" width="96" height="76" rx="5" fill={panel} stroke={accent} strokeWidth="1.6" />
          <polygon points="162,48 162,72 182,60" fill={accent} />
          {/* Video, PDF, Slide entering */}
          {[
            { y: 24, lbl: "VID" },
            { y: 50, lbl: "PDF" },
            { y: 76, lbl: "PPT" },
          ].map((m, idx) => (
            <motion.g
              key={m.lbl}
              animate={animateNow ? { x: [0, 36, 36], opacity: [0.95, 1, 0.25] } : { x: 16 }}
              transition={{ duration: 2 * speed, delay: idx * 0.35, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x="24" y={m.y} width="40" height="20" rx="3" fill={well} stroke={accent} strokeWidth="1.4" />
              <text x="44" y={m.y + 13} textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ink}>{m.lbl}</text>
            </motion.g>
          ))}
        </svg>
      );

    case "feat-ezlearn-quiz":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="18" width="124" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[0, 1, 2].map((opt) => {
            const chosen = opt === 1;
            return (
              <g key={opt}>
                <rect x="38" y={30 + opt * 22} width="100" height="16" rx="3" fill={chosen ? accent : well} fillOpacity={chosen ? 0.22 : 1} stroke={chosen ? accent : muted} strokeOpacity={chosen ? 1 : 0.3} />
                <circle cx="48" cy={38 + opt * 22} r="3.5" fill={chosen ? accent : "none"} stroke={accent} />
              </g>
            );
          })}
          <motion.g
            animate={animateNow ? { scale: [0.96, 1.05, 0.96] } : { scale: 1 }}
            transition={{ duration: 1.7 * speed, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "184px 60px" }}
          >
            <circle cx="184" cy="60" r="26" fill={well} stroke={accent} strokeWidth="2" />
            <text x="184" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill={accent}>92%</text>
          </motion.g>
        </svg>
      );

    case "feat-ezlearn-analytics":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="24" y="18" width="192" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          <motion.path
            d="M38 82 L76 66 L112 72 L152 44 L196 34"
            stroke={accent}
            strokeWidth="2.4"
            strokeLinecap="round"
            animate={animateNow ? { pathLength: [0.2, 1, 1] } : { pathLength: 1 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          {[
            { cx: 76, cy: 66 },
            { cx: 152, cy: 44 },
            { cx: 196, cy: 34 },
          ].map((pt, i) => (
            <circle key={i} cx={pt.cx} cy={pt.cy} r="4" fill={accent} />
          ))}
        </svg>
      );

    case "feat-ezlearn-lang":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="30" y="22" width="180" height="76" rx="6" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[
            { x: 46, code: "TH", label: "ภาษาไทย" },
            { x: 128, code: "EN", label: "English" },
          ].map((item, idx) => (
            <motion.g
              key={item.code}
              animate={animateNow ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.95 }}
              transition={{ duration: 2 * speed, delay: idx * 0.7, repeat: animateNow ? Infinity : 0 }}
            >
              <rect x={item.x} y="36" width="66" height="48" rx="4" fill={well} stroke={accent} strokeWidth="1.6" />
              <text x={item.x + 33} y="57" textAnchor="middle" fontSize="11" fontWeight="700" fill={accent}>{item.code}</text>
              <text x={item.x + 33} y="73" textAnchor="middle" fontSize="7.5" fill={ink}>{item.label}</text>
            </motion.g>
          ))}
        </svg>
      );

    case "feat-ezlearn-sales":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="28" y="26" width="84" height="68" rx="5" fill={panel} stroke={accent} strokeWidth="1.5" />
          <text x="70" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill={ink}>COURSE</text>
          <rect x="44" y="60" width="52" height="16" rx="3" fill={accent} fillOpacity="0.24" stroke={accent} />
          <text x="70" y="71" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={accent}>BUY NOW</text>
          <path d="M116 60h26" stroke={accent} strokeWidth="2" strokeDasharray="3 3" />
          <motion.g
            animate={animateNow ? { scale: [0.95, 1.05, 0.95] } : { scale: 1 }}
            transition={{ duration: 1.7 * speed, repeat: animateNow ? Infinity : 0 }}
            style={{ transformOrigin: "178px 60px" }}
          >
            <rect x="146" y="34" width="64" height="52" rx="5" fill={well} stroke="#16A34A" strokeWidth="1.6" />
            <circle cx="178" cy="52" r="9" fill="#16A34A" />
            <path d="M174 52l3 3 5-5" stroke="#FFF" strokeWidth="1.7" />
            <text x="178" y="74" textAnchor="middle" fontSize="7.5" fontWeight="700" fill={ink}>PAID ALERT</text>
          </motion.g>
        </svg>
      );

    // =========================================================================
    // H. EZAttendance (6 features)
    // =========================================================================
    case "feat-ezatt-tracking":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="84" y="14" width="72" height="94" rx="10" fill={panel} stroke={accent} strokeWidth="1.7" />
          <circle cx="120" cy="48" r="14" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.6" />
          <path d="M120 40v8l5 4" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <motion.rect
            x="96"
            y="74"
            width="48"
            height="18"
            rx="4"
            fill={accent}
            animate={animateNow ? { opacity: [0.75, 1, 0.75] } : { opacity: 0.95 }}
            transition={{ duration: 1.6 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          <text x="120" y="86" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#FFF">CHECK IN</text>
        </svg>
      );

    case "feat-ezatt-monitoring":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="18" width="188" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          <path d="M36 44h168M36 74h168M88 26v68M152 26v68" stroke={muted} strokeOpacity="0.2" />
          <motion.circle
            cx="120"
            cy="58"
            r="22"
            stroke={accent}
            strokeOpacity="0.5"
            fill={accent}
            fillOpacity="0.1"
            animate={animateNow ? { r: [12, 26, 12], opacity: [0.8, 0.2, 0.8] } : { r: 20 }}
            transition={{ duration: 2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          <path d="M120 40a11 11 0 0 1 11 11c0 8-11 19-11 19s-11-11-11-19a11 11 0 0 1 11-11z" fill={accent} />
          <circle cx="120" cy="51" r="4" fill="#FFF" />
        </svg>
      );

    case "feat-ezatt-zones":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <motion.circle
            cx="120"
            cy="60"
            r="42"
            fill={accent}
            fillOpacity="0.08"
            stroke={accent}
            strokeDasharray="5 4"
            strokeWidth="1.6"
            animate={animateNow ? { r: [36, 44, 36] } : { r: 40 }}
            transition={{ duration: 2.2 * speed, repeat: animateNow ? Infinity : 0 }}
          />
          <circle cx="120" cy="60" r="24" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.5" />
          <rect x="106" y="48" width="28" height="24" rx="3" fill={panel} stroke={accent} strokeWidth="1.5" />
          <text x="120" y="63" textAnchor="middle" fontSize="7" fontWeight="700" fill={ink}>ZONE</text>
        </svg>
      );

    case "feat-ezatt-schedules":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          <rect x="26" y="18" width="188" height="84" rx="5" fill={panel} stroke={muted} strokeOpacity="0.35" />
          {[
            { y: 32, lbl: "SHIFT A · 08:00", x: 38, x2: 76 },
            { y: 54, lbl: "SHIFT B · 10:00", x: 76, x2: 112 },
            { y: 76, lbl: "FLEX · CUSTOM", x: 56, x2: 92 },
          ].map((sh, i) => (
            <g key={sh.lbl}>
              <text x="38" y={sh.y + 10} fontSize="7" fontWeight="600" fill={ink}>{sh.lbl}</text>
              <motion.rect
                x={124}
                y={sh.y}
                width="74"
                height="14"
                rx="3"
                fill={accent}
                fillOpacity={0.3 + i * 0.25}
                animate={animateNow ? { x: [sh.x + 86, sh.x2 + 64, sh.x + 86] } : { x: 132 }}
                transition={{ duration: 2.3 * speed, delay: i * 0.25, repeat: animateNow ? Infinity : 0 }}
              />
            </g>
          ))}
        </svg>
      );

    case "feat-ezatt-rbac":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {[
            { y: 24, role: "SUPERVISOR", w: 72 },
            { y: 66, role: "EMPLOYEE", w: 40 },
          ].map((row, idx) => (
            <g key={row.role}>
              <rect x="24" y={row.y} width="192" height="30" rx="4" fill={panel} stroke={accent} strokeOpacity="0.6" />
              <circle cx="42" cy={row.y + 15} r="7" fill={accent} fillOpacity="0.22" stroke={accent} />
              <text x="58" y={row.y + 18} fontSize="8" fontWeight="700" fill={ink}>{row.role}</text>
              <motion.rect
                x="132"
                y={row.y + 10}
                width={row.w}
                height="10"
                rx="2.5"
                fill={accent}
                animate={animateNow ? { opacity: [0.55, 1, 0.55] } : { opacity: 0.95 }}
                transition={{ duration: 1.7 * speed, delay: idx * 0.4, repeat: animateNow ? Infinity : 0 }}
              />
            </g>
          ))}
        </svg>
      );

    case "feat-ezatt-reporting":
      return (
        <svg viewBox="0 0 240 120" className="w-full h-full" fill="none" aria-hidden="true">
          {[0, 1, 2].map((r) => (
            <rect key={r} x="24" y={28 + r * 24} width="64" height="16" rx="3" fill={well} stroke={muted} strokeOpacity="0.35" />
          ))}
          <path d="M92 60h26" stroke={accent} strokeWidth="2" strokeDasharray="3 3" />
          <rect x="122" y="20" width="94" height="80" rx="5" fill={panel} stroke={accent} strokeWidth="1.6" />
          {[28, 48, 38, 54].map((h, i) => (
            <motion.rect
              key={i}
              x={136 + i * 18}
              y={88 - h}
              width="12"
              height={h}
              rx="2"
              fill={accent}
              fillOpacity={0.4 + i * 0.16}
              animate={animateNow ? { height: [h * 0.65, h, h * 0.85], y: [88 - h * 0.65, 88 - h, 88 - h * 0.85] } : undefined}
              transition={{ duration: 1.9 * speed, delay: i * 0.2, repeat: animateNow ? Infinity : 0 }}
            />
          ))}
        </svg>
      );

    default:
      return null;
  }
};
