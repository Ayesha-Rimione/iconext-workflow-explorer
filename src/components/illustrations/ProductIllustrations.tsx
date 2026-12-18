import React from "react";
import {
  FileText,
  Car,
  CheckSquare,
  Users,
  Boxes,
  FileSpreadsheet,
  GraduationCap,
  MapPinCheck,
} from "lucide-react";
import type { ProductSlug } from "@/src/types/workflow";

export function ProductIcon({
  slug,
  className = "w-5 h-5",
  style,
}: {
  slug: ProductSlug;
  className?: string;
  style?: React.CSSProperties;
}) {
  switch (slug) {
    case "ezdocument":
      return <FileText className={className} style={style} />;
    case "ezbooking":
      return <Car className={className} style={style} />;
    case "ezapprove":
      return <CheckSquare className={className} style={style} />;
    case "ezhr":
      return <Users className={className} style={style} />;
    case "ezstock":
      return <Boxes className={className} style={style} />;
    case "ez-etax":
      return <FileSpreadsheet className={className} style={style} />;
    case "ezlearning":
      return <GraduationCap className={className} style={style} />;
    case "ezattendance":
      return <MapPinCheck className={className} style={style} />;
  }
}

export function ProductIllustration({
  slug,
  accent,
  active = true,
  className = "w-full h-full",
}: {
  slug: ProductSlug;
  accent: string;
  active?: boolean;
  className?: string;
}) {
  const anim = active ? "running" : "paused";
  const panel = "var(--svg-panel)";
  const well = "var(--svg-well)";
  const ink = "var(--svg-ink)";

  switch (slug) {
    case "ezdocument":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <path d="M52 54h46l10 10h68v64H52V54z" fill={well} stroke={accent} strokeWidth="1.5" />
          <rect x="66" y="76" width="96" height="40" rx="4" fill={panel} stroke={ink} strokeOpacity="0.16" />
          <g style={{ animation: active ? "floatGentle 3s ease-in-out infinite" : "none", animationPlayState: anim }}>
            <rect x="136" y="34" width="44" height="54" rx="4" fill={panel} stroke={accent} strokeWidth="1.6" />
            <line x1="145" y1="48" x2="170" y2="48" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
            <line x1="145" y1="57" x2="166" y2="57" stroke={ink} strokeOpacity="0.35" strokeWidth="2" />
            <line x1="145" y1="66" x2="162" y2="66" stroke={accent} strokeWidth="2" />
          </g>
          <path
            d="M214 54l22 8v18c0 15-9 26-22 32-13-6-22-17-22-32V62l22-8z"
            fill={accent}
            fillOpacity="0.16"
            stroke={accent}
            strokeWidth="1.6"
          />
          <rect x="207" y="78" width="14" height="11" rx="2" fill={accent} />
          <path d="M210 78v-4a4 4 0 0 1 8 0v4" stroke={ink} strokeWidth="1.5" />
          <circle cx="90" cy="96" r="10" stroke={accent} strokeWidth="1.8" />
          <line x1="97" y1="103" x2="105" y2="111" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <line x1="116" y1="92" x2="148" y2="92" stroke={ink} strokeOpacity="0.4" strokeWidth="2" />
          <line x1="116" y1="101" x2="140" y2="101" stroke={ink} strokeOpacity="0.25" strokeWidth="2" />
        </svg>
      );

    case "ezbooking":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <rect x="38" y="38" width="84" height="66" rx="5" fill={well} stroke={ink} strokeOpacity="0.18" />
          <rect x="38" y="38" width="84" height="16" rx="5" fill={accent} fillOpacity="0.25" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={46 + c * 18}
                y={62 + r * 13}
                width="12"
                height="8"
                rx="1.5"
                fill={r === 1 && c === 2 ? accent : panel}
                stroke={ink}
                strokeOpacity="0.12"
              />
            ))
          )}
          <path d="M40 132 H240" stroke={ink} strokeOpacity="0.18" strokeWidth="2" />
          <path d="M40 132 H240" stroke={accent} strokeWidth="2" className={active ? "workflow-edge-dash" : ""} />
          <g style={{ animation: active ? "floatGentle 2.8s ease-in-out infinite" : "none" }}>
            <path
              d="M150 112l12-16h44l14 16h12v14h-96v-14h14z"
              fill={well}
              stroke={accent}
              strokeWidth="1.8"
            />
            <path d="M166 100h34l8 12h-48l6-12z" fill={accent} fillOpacity="0.24" />
            <circle cx="164" cy="128" r="9" fill={panel} stroke={accent} strokeWidth="2" />
            <circle cx="212" cy="128" r="9" fill={panel} stroke={accent} strokeWidth="2" />
          </g>
          <rect x="148" y="42" width="90" height="32" rx="4" fill={well} stroke={accent} strokeOpacity="0.6" />
          <circle cx="164" cy="58" r="7" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.5" />
          <path d="M160.5 58l2.5 2.5 4.5-4.5" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="178" y1="54" x2="226" y2="54" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
          <line x1="178" y1="62" x2="214" y2="62" stroke={accent} strokeWidth="2" />
        </svg>
      );

    case "ezapprove":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <rect x="38" y="42" width="76" height="96" rx="5" fill={well} stroke={ink} strokeOpacity="0.2" />
          <line x1="48" y1="58" x2="96" y2="58" stroke={accent} strokeWidth="2.2" />
          <rect x="48" y="68" width="56" height="10" rx="2" fill={panel} stroke={ink} strokeOpacity="0.16" />
          <rect x="48" y="84" width="56" height="10" rx="2" fill={panel} stroke={ink} strokeOpacity="0.16" />
          <rect x="48" y="102" width="38" height="12" rx="3" fill={accent} />
          <path d="M114 90 H148" stroke={accent} strokeWidth="1.8" className={active ? "workflow-edge-dash" : ""} />
          <rect x="148" y="46" width="92" height="34" rx="4" fill={well} stroke={accent} strokeWidth="1.5" />
          <path d="M158 57l10 8 10-8" stroke={accent} strokeWidth="1.5" />
          <rect x="158" y="57" width="20" height="13" rx="1.5" stroke={ink} strokeOpacity="0.45" />
          <line x1="186" y1="60" x2="228" y2="60" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
          <line x1="186" y1="68" x2="216" y2="68" stroke={accent} strokeWidth="2" />

          <path d="M194 80 V98" stroke={accent} strokeWidth="1.8" />
          <rect x="148" y="98" width="92" height="38" rx="4" fill={well} stroke={accent} strokeOpacity="0.7" />
          <circle cx="166" cy="117" r="9" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.5" />
          <path d="M162 117l3 3 5-6" stroke={ink} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="184" y1="113" x2="228" y2="113" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
          <line x1="184" y1="122" x2="212" y2="122" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />
        </svg>
      );

    case "ezhr":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <rect x="38" y="42" width="92" height="96" rx="5" fill={well} stroke={accent} strokeWidth="1.4" />
          <circle cx="84" cy="70" r="14" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.6" />
          <circle cx="84" cy="66" r="5" fill={accent} />
          <path d="M74 79c2-4 18-4 20 0" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="52" y1="98" x2="116" y2="98" stroke={ink} strokeOpacity="0.65" strokeWidth="2" />
          <line x1="58" y1="108" x2="110" y2="108" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />
          <rect x="54" y="118" width="60" height="10" rx="2" fill={accent} fillOpacity="0.25" />
          <rect x="144" y="42" width="98" height="44" rx="4" fill={well} stroke={ink} strokeOpacity="0.18" />
          <rect x="156" y="64" width="10" height="14" fill={accent} fillOpacity="0.5" />
          <rect x="172" y="56" width="10" height="22" fill={accent} fillOpacity="0.75" />
          <rect x="188" y="50" width="10" height="28" fill={accent} />
          <rect x="204" y="60" width="10" height="18" fill={accent} fillOpacity="0.65" />
          <rect x="220" y="53" width="10" height="25" fill={accent} fillOpacity="0.9" />

          <rect x="144" y="94" width="98" height="44" rx="4" fill={well} stroke={accent} strokeOpacity="0.55" />
          <circle cx="164" cy="116" r="9" stroke={accent} strokeWidth="1.6" />
          <path d="M160 116l3 3 5-5" stroke={ink} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="182" y1="111" x2="230" y2="111" stroke={ink} strokeOpacity="0.6" strokeWidth="2" />
          <line x1="182" y1="121" x2="218" y2="121" stroke={accent} strokeWidth="2" />
        </svg>
      );

    case "ezstock":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <line x1="40" y1="122" x2="240" y2="122" stroke={ink} strokeOpacity="0.22" strokeWidth="2" />
          {[0, 1, 2].map((i) => (
            <g key={i} style={{ animation: active ? `floatGentle ${2.4 + i * 0.3}s ease-in-out infinite` : "none" }}>
              <rect
                x={48 + i * 62}
                y={74}
                width="46"
                height="42"
                rx="4"
                fill={well}
                stroke={i === 0 ? accent : ink}
                strokeOpacity={i === 0 ? 1 : 0.25}
                strokeWidth="1.6"
              />
              <rect x={54 + i * 62} y={82} width="22" height="6" rx="1" fill={accent} fillOpacity={1 - i * 0.25} />
              <line x1={54 + i * 62} y1={96} x2={86 + i * 62} y2={96} stroke={ink} strokeOpacity="0.4" strokeWidth="2" />
              <line x1={54 + i * 62} y1={104} x2={78 + i * 62} y2={104} stroke={ink} strokeOpacity="0.25" strokeWidth="2" />
            </g>
          ))}
          <path d="M52 52 H222" stroke={accent} strokeWidth="1.8" className={active ? "workflow-edge-dash" : ""} />
          <path d="M216 46l8 6-8 6" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="48" y="38" width="44" height="16" rx="2" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1" />
          <text x="70" y="49" textAnchor="middle" fill={ink} fontSize="9" fontFamily="JetBrains Mono">
            FIFO
          </text>
        </svg>
      );

    case "ez-etax":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <rect x="38" y="44" width="60" height="86" rx="4" fill={well} stroke={ink} strokeOpacity="0.24" />
          <line x1="48" y1="60" x2="86" y2="60" stroke={accent} strokeWidth="2" />
          <line x1="48" y1="72" x2="86" y2="72" stroke={ink} strokeOpacity="0.45" strokeWidth="2" />
          <line x1="48" y1="82" x2="80" y2="82" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />
          <rect x="48" y="98" width="38" height="16" rx="2" fill={accent} fillOpacity="0.22" />
          <rect x="118" y="46" width="46" height="34" rx="4" fill={well} stroke={accent} strokeWidth="1.5" />
          <text x="141" y="67" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
            PDF
          </text>
          <rect x="118" y="94" width="46" height="34" rx="4" fill={well} stroke={accent} strokeWidth="1.5" />
          <text x="141" y="115" textAnchor="middle" fill={ink} fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
            XML
          </text>
          <path d="M98 86 H118 M164 63 L192 86 M164 111 L192 86" stroke={accent} strokeWidth="1.6" className={active ? "workflow-edge-dash" : ""} />
          <rect x="192" y="54" width="52" height="66" rx="5" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.6" />
          <path d="M204 82l14-10 14 10" stroke={ink} strokeWidth="1.6" />
          <line x1="208" y1="84" x2="208" y2="102" stroke={accent} strokeWidth="2" />
          <line x1="218" y1="84" x2="218" y2="102" stroke={accent} strokeWidth="2" />
          <line x1="228" y1="84" x2="228" y2="102" stroke={accent} strokeWidth="2" />
          <line x1="204" y1="104" x2="232" y2="104" stroke={ink} strokeWidth="1.8" />
        </svg>
      );

    case "ezlearning":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <rect x="38" y="42" width="124" height="80" rx="5" fill={well} stroke={accent} strokeWidth="1.5" />
          <circle cx="100" cy="78" r="16" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.6" />
          <path d="M96 71l12 7-12 7V71z" fill={ink} />
          <rect x="48" y="106" width="104" height="5" rx="2.5" fill={panel} />
          <rect x="48" y="106" width="66" height="5" rx="2.5" fill={accent} />
          <rect x="174" y="42" width="68" height="96" rx="5" fill={well} stroke={ink} strokeOpacity="0.18" />
          <circle cx="208" cy="74" r="18" stroke={panel} strokeWidth="5" />
          <circle
            cx="208"
            cy="74"
            r="18"
            stroke={accent}
            strokeWidth="5"
            strokeDasharray="88 120"
            strokeLinecap="round"
          />
          <line x1="186" y1="106" x2="230" y2="106" stroke={ink} strokeOpacity="0.55" strokeWidth="2" />
          <line x1="186" y1="116" x2="220" y2="116" stroke={accent} strokeWidth="2" />
          <line x1="186" y1="126" x2="226" y2="126" stroke={ink} strokeOpacity="0.3" strokeWidth="2" />
        </svg>
      );

    case "ezattendance":
      return (
        <svg viewBox="0 0 280 180" className={className} fill="none" aria-hidden="true">
          <rect x="20" y="20" width="240" height="140" rx="8" fill={panel} stroke={accent} strokeOpacity="0.35" />
          <rect x="42" y="38" width="58" height="104" rx="8" fill={well} stroke={accent} strokeWidth="1.5" />
          <circle cx="71" cy="74" r="14" stroke={accent} strokeWidth="1.8" />
          <path d="M71 67v8l5 3" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
          <rect x="52" y="102" width="38" height="16" rx="3" fill={accent} />
          <rect x="116" y="38" width="126" height="104" rx="5" fill={well} stroke={ink} strokeOpacity="0.16" />
          <circle
            cx="179"
            cy="88"
            r="34"
            stroke={accent}
            strokeOpacity="0.4"
            strokeDasharray="4 4"
            fill={accent}
            fillOpacity="0.08"
          />
          {active && <circle cx="179" cy="88" r="18" stroke={accent} strokeWidth="1.5" className="radar-ping" />}
          <path
            d="M179 66c-9 0-16 7-16 16 0 11 16 26 16 26s16-15 16-26c0-9-7-16-16-16z"
            fill={accent}
          />
          <circle cx="179" cy="82" r="5" fill={panel} />
        </svg>
      );
  }
}
