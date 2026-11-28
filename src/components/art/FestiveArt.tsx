import { A, LINE } from "./palette";

type P = { className?: string };
const svg = (vb: string, className?: string) => ({ viewBox: vb, className, "aria-hidden": true as const });

/** Christmas: paper nakshatra star lantern, the kind hung on Chennai balconies. */
export function StarLantern({ className }: P) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 15 : 34;
    const a = (Math.PI / 5) * i - Math.PI / 2;
    return `${(50 + r * Math.cos(a)).toFixed(2)},${(70 + r * Math.sin(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <svg {...svg("0 0 100 140", className)}>
      <path d="M50 0 V34" stroke={LINE} strokeWidth="1.6" />
      <polygon points={pts} fill="#C8202B" stroke={LINE} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points={pts} fill="none" stroke={A.zariLt} strokeWidth="1.4" strokeDasharray="2 3" transform="translate(50 70) scale(0.72) translate(-50 -70)" />
      <circle cx="50" cy="70" r="7" fill={A.zariLt} stroke={LINE} strokeWidth="1.6" />
      {[38, 50, 62].map((x, i) => (
        <path key={x} d={`M${x} ${100 - Math.abs(i - 1) * 4} q${(i - 1) * 3} 16 0 ${30 - Math.abs(i - 1) * 6}`} stroke={i === 1 ? A.zariLt : "#C8202B"} strokeWidth="3" strokeLinecap="round" fill="none" />
      ))}
    </svg>
  );
}

/** Pongal: sugarcane stalk with leaves. */
export function Sugarcane({ className }: P) {
  return (
    <svg {...svg("0 0 60 200", className)}>
      <path d="M24 200 L30 22" stroke={LINE} strokeWidth="13" strokeLinecap="round" />
      <path d="M24 200 L30 22" stroke="#6E8F2E" strokeWidth="9" strokeLinecap="round" />
      {[44, 76, 108, 140, 172].map((y) => (
        <path key={y} d={`M${22 + (200 - y) * 0.03} ${y} h${12}`} stroke="#3F5A1A" strokeWidth="3" strokeLinecap="round" />
      ))}
      <path d="M30 26 Q8 10 2 24 Q16 16 30 30 Z" fill={A.leaf} stroke={LINE} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M30 24 Q50 2 58 14 Q44 10 31 30 Z" fill={A.leafDk} stroke={LINE} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M30 22 Q32 4 26 0" fill="none" stroke={A.leaf} strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/** Pongal: clay pot overflowing, turmeric plant tied at the neck. */
export function PongalPot({ className }: P) {
  return (
    <svg {...svg("0 0 120 120", className)}>
      {/* foam boiling over */}
      <path d="M28 40 Q22 24 36 22 Q40 10 54 16 Q62 6 74 16 Q88 12 88 26 Q100 30 92 42 Z" fill={A.white} stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
      <path d="M30 40 Q26 54 34 58 M90 40 Q96 52 88 58" stroke={A.white} strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* pot */}
      <path d="M26 42 H94 Q92 50 86 54 Q104 70 96 92 Q86 114 60 114 Q34 114 24 92 Q16 70 34 54 Q28 50 26 42 Z" fill="#B85A2A" stroke={LINE} strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M30 78 Q60 90 90 78" stroke={A.white} strokeWidth="3" fill="none" strokeLinecap="round" />
      {[40, 52, 64, 76].map((x) => (
        <circle key={x} cx={x + 2} cy={86} r="2.2" fill={A.white} />
      ))}
      {/* turmeric plant */}
      <path d="M86 54 Q100 40 110 44 Q100 46 90 58 Z" fill={A.leaf} stroke={LINE} strokeWidth="1.4" />
      <path d="M86 54 Q96 30 108 30 Q98 38 90 56 Z" fill={A.leafDk} stroke={LINE} strokeWidth="1.4" />
      <path d="M34 54 H86" stroke={A.turmeric} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Margazhi: dot kolam with loops. */
export function Kolam({ className, color = "#F6ECD6" }: P & { color?: string }) {
  const dots = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) if (Math.abs(r - 2) + Math.abs(c - 2) <= 2) dots.push([20 + c * 15, 20 + r * 15]);
  return (
    <svg {...svg("0 0 100 100", className)}>
      <g fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round">
        <path d="M50 8 Q72 28 92 50 Q72 72 50 92 Q28 72 8 50 Q28 28 50 8 Z" />
        <path d="M50 22 Q64 36 78 50 Q64 64 50 78 Q36 64 22 50 Q36 36 50 22 Z" />
        <circle cx="50" cy="50" r="9" />
      </g>
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill={color} />
      ))}
    </svg>
  );
}

/** Margazhi: a pair of music notes. */
export function MusicNotes({ className, color = LINE }: P & { color?: string }) {
  return (
    <svg {...svg("0 0 80 80", className)}>
      <path d="M26 58 V18 L66 10 V50" fill="none" stroke={color} strokeWidth="4" strokeLinejoin="round" />
      <path d="M26 18 L66 10 V20 L26 28 Z" fill={color} />
      <ellipse cx="19" cy="60" rx="9" ry="7" fill={A.rani} stroke={color} strokeWidth="2" transform="rotate(-18 19 60)" />
      <ellipse cx="59" cy="52" rx="9" ry="7" fill={A.turmeric} stroke={color} strokeWidth="2" transform="rotate(-18 59 52)" />
    </svg>
  );
}

/** New Year: firework burst. */
export function Burst({ className, color = A.zariLt }: P & { color?: string }) {
  return (
    <svg {...svg("0 0 100 100", className)}>
      {Array.from({ length: 12 }, (_, i) => {
        const a = (Math.PI / 6) * i;
        const x1 = (50 + 14 * Math.cos(a)).toFixed(2);
        const y1 = (50 + 14 * Math.sin(a)).toFixed(2);
        const x2 = (50 + (i % 2 ? 34 : 44) * Math.cos(a)).toFixed(2);
        const y2 = (50 + (i % 2 ? 34 : 44) * Math.sin(a)).toFixed(2);
        return <path key={i} d={`M${x1} ${y1} L${x2} ${y2}`} stroke={i % 3 === 0 ? A.rani : i % 3 === 1 ? color : A.mayilLt} strokeWidth="3.5" strokeLinecap="round" />;
      })}
      <circle cx="50" cy="50" r="5" fill={color} />
    </svg>
  );
}

/** New Year: a hand sparkler. */
export function Sparkler({ className }: P) {
  return (
    <svg {...svg("0 0 60 140", className)}>
      <path d="M30 140 L30 50" stroke="#8A8A8A" strokeWidth="3" strokeLinecap="round" />
      <path d="M30 50 L30 36" stroke={A.ink} strokeWidth="4" strokeLinecap="round" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (Math.PI / 5) * i;
        return (
          <path
            key={i}
            d={`M${(30 + 6 * Math.cos(a)).toFixed(2)} ${(30 + 6 * Math.sin(a)).toFixed(2)} L${(30 + 22 * Math.cos(a)).toFixed(2)} ${(30 + 22 * Math.sin(a)).toFixed(2)}`}
            stroke={i % 2 ? A.zariLt : A.white}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="30" cy="30" r="5" fill={A.white} />
    </svg>
  );
}
