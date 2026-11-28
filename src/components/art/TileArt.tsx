import { A, LINE, SW } from "./palette";

/**
 * Cohesive icon set for the home stamps: same 120×150 canvas, same outline weight,
 * same print inks, zari-gold detail lines. All South Indian subjects.
 */

type Props = { className?: string };
const svg = (className?: string) => ({ viewBox: "0 0 120 150", className, "aria-hidden": true as const });
const line = { stroke: LINE, strokeWidth: SW, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Must-visit — painted gopuram */
export function Gopuram({ className }: Props) {
  const tiers = [A.indigo, A.rani, A.mayil, A.turmeric, A.brick];
  const figs = [A.turmeric, A.mayilLt, A.cream, A.rani, A.zariLt];
  return (
    <svg {...svg(className)}>
      {tiers.map((col, i) => {
        const x0 = 12 + i * 7;
        const x1 = 108 - i * 7;
        const y = 140 - 18 * (i + 1);
        const w = x1 - x0;
        const n = 3 - Math.floor(i / 2);
        return (
          <g key={i}>
            <rect x={x0} y={y} width={w} height={18} rx="5" fill={col} {...line} />
            <path d={`M${x0 + 1} ${y + 1} H${x1 - 1}`} stroke={A.zariLt} strokeWidth="3" strokeLinecap="round" />
            {Array.from({ length: n }, (_, k) => {
              const nx = x0 + ((k + 0.5) * w) / n;
              return (
                <g key={k}>
                  <path d={`M${nx - 4} ${y + 15} V${y + 8} Q${nx} ${y + 2} ${nx + 4} ${y + 8} V${y + 15} Z`} fill={LINE} opacity="0.28" />
                  <circle cx={nx} cy={y + 8} r="1.9" fill={figs[(k + i) % 5]} />
                  <rect rx="3" x={nx - 1.8} y={y + 10} width="3.6" height="4.5" fill={figs[(k + i + 2) % 5]} />
                </g>
              );
            })}
          </g>
        );
      })}
      <path d="M36 50 V41 Q36 31 46 31 H74 Q84 31 84 41 V50 Z" fill={A.brick} {...line} />
      <path d="M40 38 H80 M40 44 H80" stroke={A.zariLt} strokeWidth="1.3" strokeDasharray="2 3" />
      <path d="M36 43 Q25 39 27 27 Q32 33 37 35" fill={A.mayil} {...line} strokeWidth={1.6} />
      <path d="M84 43 Q95 39 93 27 Q88 33 83 35" fill={A.mayil} {...line} strokeWidth={1.6} />
      {[46, 53, 60, 67, 74].map((x) => (
        <path key={x} d={`M${x} 31 q-3 -4 0 -9 q3 5 0 9 Z M${x} 22 v-4`} fill={A.zariLt} stroke={LINE} strokeWidth="1.1" />
      ))}
      <path d="M52 140 V123 Q60 113 68 123 V140 Z" fill={A.ink} />
      <path d="M47 140 V121 Q60 106 73 121 V140" fill="none" stroke={A.zariLt} strokeWidth="1.6" />
    </svg>
  );
}

/** Food — banana-leaf meal (saapadu) */
export function BananaLeafMeal({ className }: Props) {
  const veins = [24, 36, 48, 60, 72, 84, 96, 108, 120];
  return (
    <svg {...svg(className)}>
      <path d="M60 6 C94 22 106 70 94 108 C86 130 71 142 60 146 C49 142 34 130 26 108 C14 70 26 22 60 6 Z" fill={A.leaf} {...line} />
      <path d="M60 6 C94 22 106 70 94 108 C86 130 71 142 60 146" fill="none" stroke={A.leafDk} strokeWidth="5" opacity="0.5" />
      <path d="M60 10 V144" stroke={A.leafDk} strokeWidth="2" />
      {veins.map((y) => (
        <path key={y} d={`M60 ${y} L${60 - 24 + Math.abs(70 - y) / 5} ${y - 12} M60 ${y} L${60 + 24 - Math.abs(70 - y) / 5} ${y - 12}`} stroke={A.leafDk} strokeWidth="1.2" strokeLinecap="round" opacity="0.35" />
      ))}
      {/* rice + sambar */}
      <ellipse cx="60" cy="98" rx="20" ry="14" fill={A.white} {...line} />
      <path d="M48 96 h2 M56 102 h2 M64 104 h2 M70 96 h2 M52 106 h2" stroke={LINE} strokeWidth="1" opacity="0.35" />
      <ellipse cx="60" cy="92" rx="10" ry="5" fill="#C9661E" />
      {/* vada */}
      <circle cx="40" cy="64" r="10" fill="#A0621F" {...line} />
      <circle cx="40" cy="64" r="3" fill={A.leaf} />
      {/* appalam */}
      <circle cx="78" cy="58" r="13" fill="#F1D78C" {...line} />
      <path d="M72 54 h.1 M80 52 h.1 M84 60 h.1 M75 63 h.1 M79 66 h.1" stroke="#B07A2A" strokeWidth="2.4" strokeLinecap="round" />
      {/* pickle, poriyal, payasam */}
      <path d="M52 36 q4 -5 8 0 q-4 5 -8 0 Z" fill={A.brick} />
      <path d="M64 30 l2 3 M68 32 l-1 3 M71 29 l2 2 M66 36 l2 1" stroke={A.turmeric} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="80" cy="118" r="7" fill={A.cream} {...line} />
      <circle cx="80" cy="118" r="3.5" fill={A.turmeric} opacity="0.6" />
      {/* banana */}
      <path d="M33 116 Q38 128 50 128 Q40 122 38 112 Z" fill={A.autoYellow} {...line} strokeWidth={1.6} />
    </svg>
  );
}

/** Culture — brass kuthuvilakku with jasmine */
export function Kuthuvilakku({ className }: Props) {
  return (
    <svg {...svg(className)}>
      {/* flames */}
      {[
        [26, 52],
        [43, 56],
        [60, 57],
        [77, 56],
        [94, 52],
      ].map(([x, y]) => (
        <g key={x}>
          <path d={`M${x} ${y} q-5 -7 0 -15 q5 8 0 15 Z`} fill={A.turmeric} stroke={A.brick} strokeWidth="1.2" />
          <path d={`M${x} ${y - 1} q-2 -4 0 -8 q2 4 0 8 Z`} fill={A.white} />
        </g>
      ))}
      {/* bowl */}
      <path d="M20 58 Q60 82 100 58 Z" fill={A.zari} {...line} />
      <ellipse cx="60" cy="58" rx="40" ry="5" fill={A.zariLt} {...line} />
      {/* finial */}
      <path d="M58 52 V32 H62 V52" fill={A.zari} {...line} strokeWidth={1.6} />
      <path d="M60 32 q-9 -4 -6 -14 q3 6 8 6 q4 -6 1 -12 q8 6 3 16 Z" fill={A.zariLt} {...line} strokeWidth={1.6} />
      {/* stem with rings */}
      <rect rx="3" x="56" y="70" width="8" height="52" fill={A.zari} {...line} />
      {[80, 96, 110].map((y) => (
        <ellipse key={y} cx="60" cy={y} rx="8" ry="3" fill={A.zariLt} {...line} strokeWidth={1.6} />
      ))}
      {/* jasmine garland */}
      <path d="M50 74 Q60 92 70 74" fill="none" stroke={A.leafDk} strokeWidth="1" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
        const t = i / 6;
        const x = 50 + 20 * t;
        const y = 74 + 36 * t * (1 - t); // on the quadratic curve above
        return <circle key={i} cx={x} cy={y} r="2.3" fill={A.white} stroke={LINE} strokeWidth="0.7" />;
      })}
      {/* base */}
      <path d="M28 140 Q30 122 60 120 Q90 122 92 140 Z" fill={A.zari} {...line} />
      <path d="M36 132 Q60 126 84 132" fill="none" stroke={A.zariLt} strokeWidth="2" />
      <rect x="24" y="139" width="72" height="5" rx="1.5" fill={A.zari} {...line} strokeWidth={1.6} />
    </svg>
  );
}

/** Hidden gems — old Madras house door with a kolam at the threshold */
export function HeritageDoor({ className }: Props) {
  return (
    <svg {...svg(className)}>
      {/* wall + arch frame */}
      <path d="M18 120 V40 Q18 12 60 10 Q102 12 102 40 V120 Z" fill="#8A4B22" {...line} />
      <path d="M26 120 V44 Q26 20 60 18 Q94 20 94 44 V120" fill="none" stroke={A.zariLt} strokeWidth="1.6" strokeDasharray="1 4" />
      {/* doors */}
      <path d="M32 120 V46 Q32 28 60 26 V120 Z" fill={A.mayil} {...line} />
      <path d="M88 120 V46 Q88 28 60 26 V120 Z" fill={A.mayil} {...line} />
      <rect rx="3" x="38" y="52" width="16" height="26" fill="none" stroke={A.mayilLt} strokeWidth="1.6" />
      <rect rx="3" x="66" y="52" width="16" height="26" fill="none" stroke={A.mayilLt} strokeWidth="1.6" />
      <rect rx="3" x="38" y="86" width="16" height="26" fill="none" stroke={A.mayilLt} strokeWidth="1.6" />
      <rect rx="3" x="66" y="86" width="16" height="26" fill="none" stroke={A.mayilLt} strokeWidth="1.6" />
      {[46, 74].map((x) => [65, 99].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" fill={A.zariLt} stroke={LINE} strokeWidth="0.8" />))}
      <circle cx="56" cy="82" r="2.6" fill={A.zariLt} stroke={LINE} strokeWidth="1" />
      <circle cx="64" cy="82" r="2.6" fill={A.zariLt} stroke={LINE} strokeWidth="1" />
      {/* mango-leaf thoranam */}
      <path d="M30 34 Q60 44 90 34" fill="none" stroke={A.leafDk} strokeWidth="1.2" />
      {[36, 44, 52, 60, 68, 76, 84].map((x, i) => (
        <path key={x} d={`M${x} ${36 + (i === 3 ? 2 : Math.abs(3 - i) < 2 ? 1.5 : 0)} q-3 6 0 11 q3 -5 0 -11 Z`} fill={A.leaf} stroke={LINE} strokeWidth="0.7" />
      ))}
      {/* step */}
      <rect rx="3" x="12" y="120" width="96" height="8" fill="#C79A6A" {...line} />
      {/* kolam */}
      <g fill="none" stroke={A.white} strokeWidth="1.6">
        <path d="M60 130 Q72 136 60 146 Q48 136 60 130 Z" />
        <path d="M44 138 Q60 128 76 138 Q60 148 44 138 Z" />
      </g>
      {[[52, 138], [68, 138], [60, 133], [60, 143]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.4" fill={A.white} />
      ))}
    </svg>
  );
}

/** Cinema — film reel and a single-screen ticket */
export function CinemaReel({ className }: Props) {
  return (
    <svg {...svg(className)}>
      {/* film unspooling */}
      <path d="M58 70 Q96 76 104 120 L84 128 Q80 96 52 90 Z" fill={A.ink} />
      <path d="M62 78 Q90 84 96 120" fill="none" stroke={A.cream} strokeWidth="2.4" strokeDasharray="3 5" />
      {/* reel */}
      <circle cx="46" cy="62" r="36" fill={A.ink} />
      <circle cx="46" cy="62" r="31" fill="#3D2B1B" />
      {[0, 72, 144, 216, 288].map((a) => {
        const r = (a * Math.PI) / 180;
        return <circle key={a} cx={(46 + 17 * Math.cos(r)).toFixed(2)} cy={(62 + 17 * Math.sin(r)).toFixed(2)} r="8" fill={A.turmeric} stroke={LINE} strokeWidth="1.5" />;
      })}
      <circle cx="46" cy="62" r="5" fill={A.zariLt} stroke={LINE} strokeWidth="1.5" />
      {/* ticket */}
      <g transform="rotate(-10 70 124)">
        <path d="M30 108 H110 V116 a5 5 0 0 0 0 10 V134 H30 V126 a5 5 0 0 0 0 -10 Z" fill={A.rani} {...line} />
        <path d="M44 108 V134" stroke={A.cream} strokeWidth="1.4" strokeDasharray="2 2.5" />
        <text x="76" y="125" textAnchor="middle" fontFamily="var(--font-big-shoulders), sans-serif" fontWeight="800" fontSize="10" letterSpacing="1.2" fill={A.cream}>
          ADMIT ONE
        </text>
        <text x="37" y="124" textAnchor="middle" fontFamily="var(--font-big-shoulders), sans-serif" fontWeight="800" fontSize="7" fill={A.cream} transform="rotate(-90 37 121)">
          No. 1937
        </text>
      </g>
      {/* star */}
      <path d="M100 18 l3 7 7 .8 -5.2 4.8 1.4 7 -6.2 -3.5 -6.2 3.5 1.4 -7 -5.2 -4.8 7 -.8 Z" fill={A.zariLt} stroke={LINE} strokeWidth="1.2" />
    </svg>
  );
}
