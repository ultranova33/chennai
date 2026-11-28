import { A } from "./palette";

type Props = { className?: string; crop?: "full" | "head"; wave?: boolean };

const VB = { full: "0 0 120 210", head: "36 12 48 48" } as const;
const o = { stroke: A.ink, strokeWidth: 1.8, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** Anna — young local in a crisp white shirt and gold-bordered veshti. */
export function Anna({ className, crop = "full", wave = false }: Props) {
  return (
    <svg viewBox={VB[crop]} className={className} aria-hidden="true">
      {/* veshti */}
      <path d="M38 118 L34 196 Q60 200 86 196 L82 118 Z" fill="#FBF7EE" {...o} />
      <path d="M34.6 187 Q60 191 85.4 187 L86 196 Q60 200 34 196 Z" fill={A.zari} />
      <path d="M66 122 L70 196" stroke={A.zari} strokeWidth="3" />
      {/* feet + chappals */}
      <ellipse cx="48" cy="202" rx="9" ry="3.5" fill="#6B3E22" />
      <ellipse cx="73" cy="202" rx="9" ry="3.5" fill="#6B3E22" />
      <ellipse cx="48" cy="199" rx="6" ry="2.6" fill={A.skin} />
      <ellipse cx="73" cy="199" rx="6" ry="2.6" fill={A.skin} />
      {/* resting arm */}
      <path d="M34 88 L31 110" stroke={A.skin} strokeWidth="8" strokeLinecap="round" />
      <circle cx="31" cy="113" r="4.6" fill={A.skin} />
      <path d="M40 62 L30 86 L40 90 L47 70 Z" fill="#FFFFFF" {...o} />
      {/* shirt */}
      <path d="M38 62 Q46 54 60 54 Q74 54 82 62 L84 126 Q60 130 36 126 Z" fill="#FFFFFF" {...o} />
      <path d="M60 66 V124" stroke={A.ink} strokeWidth="1" opacity="0.5" />
      {[78, 92, 106].map((y) => (
        <circle key={y} cx="62.5" cy={y} r="1.1" fill={A.ink} opacity="0.55" />
      ))}
      <path d="M66 74 h11 v9 h-11 Z" fill="none" stroke={A.ink} strokeWidth="1" opacity="0.5" />
      {/* neck + collar */}
      <rect x="55" y="45" width="10" height="11" fill={A.skinDk} />
      <path d="M51 55 L60 67 L69 55 L64 52 L60 58 L56 52 Z" fill="#FFFFFF" {...o} strokeWidth={1.4} />
      {/* waving arm */}
      <path d="M80 62 L94 76 L88 84 L76 72 Z" fill="#FFFFFF" {...o} />
      <g className={wave ? "mascot-wave" : undefined}>
        <path d="M91 80 L100 57" stroke={A.skin} strokeWidth="8" strokeLinecap="round" />
        <ellipse cx="101" cy="51" rx="5.2" ry="6.4" fill={A.skin} />
        <path d="M97.5 46 v-4 M100.5 45 v-5 M103.5 46 v-4" stroke={A.skin} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      {/* head */}
      <circle cx="45" cy="37" r="3.2" fill={A.skin} />
      <circle cx="75" cy="37" r="3.2" fill={A.skin} />
      <circle cx="60" cy="36" r="15" fill={A.skin} stroke={A.ink} strokeWidth="1.4" />
      <path d="M44 35 Q41 15 60 15 Q81 15 76 35 Q74 25 66 24 Q61 30 52 26 Q47 28 44 35 Z" fill={A.hair} />
      <path d="M52.5 33 h4 M63.5 33 h4" stroke={A.hair} strokeWidth="1.6" strokeLinecap="round" />
      <ellipse cx="54.5" cy="37.5" rx="1.7" ry="2.2" fill={A.ink} />
      <ellipse cx="65.5" cy="37.5" rx="1.7" ry="2.2" fill={A.ink} />
      <path d="M53 42.5 Q60 39.8 67 42.5 Q60 41.6 53 42.5 Z" fill={A.hair} />
      <path d="M54.5 44.5 Q60 49.5 65.5 44.5" fill="none" stroke={A.ink} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="60" cy="28.5" r="1.7" fill="#F1D78C" />
      <circle cx="60" cy="28.5" r="0.7" fill={A.brick} />
    </svg>
  );
}

/** Akka — young local in a rani-pink Kanjeevaram with a peacock border and jasmine in her braid. */
export function Akka({ className, crop = "full", wave = false }: Props) {
  return (
    <svg viewBox={VB[crop]} className={className} aria-hidden="true">
      {/* braid behind */}
      <path d="M47 40 Q38 62 41 98" fill="none" stroke={A.hair} strokeWidth="7" strokeLinecap="round" />
      <path d="M43 52 l5 2 M41 62 l5 2 M40 72 l5 2 M40 82 l5 2" stroke="#3A2614" strokeWidth="1.2" />
      {/* saree skirt */}
      <path d="M38 116 Q60 110 82 116 L90 198 Q60 202 30 198 Z" fill={A.rani} {...o} />
      <path d="M31 186 Q60 190 89 186 L90 198 Q60 202 30 198 Z" fill={A.mayil} />
      <path d="M31 186 Q60 190 89 186" fill="none" stroke={A.zariLt} strokeWidth="2.4" />
      <path d="M56 124 L50 196 M62 124 L60 196 M68 124 L70 196" stroke="#7E1640" strokeWidth="1.3" />
      {[[44, 140], [78, 150], [46, 170], [76, 128], [84, 176]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="1.3" fill={A.zariLt} />
      ))}
      {/* feet */}
      <ellipse cx="49" cy="202" rx="8" ry="3.2" fill={A.zari} />
      <ellipse cx="72" cy="202" rx="8" ry="3.2" fill={A.zari} />
      <ellipse cx="49" cy="199.5" rx="5.5" ry="2.4" fill={A.skin} />
      <ellipse cx="72" cy="199.5" rx="5.5" ry="2.4" fill={A.skin} />
      {/* resting arm */}
      <path d="M38 80 L34 108" stroke={A.skin} strokeWidth="7" strokeLinecap="round" />
      <path d="M33 100 l7 1 M33 103.5 l7 1" stroke={A.zariLt} strokeWidth="2" />
      <circle cx="34" cy="111" r="4.2" fill={A.skin} />
      <path d="M42 62 L35 78 L42 81 L47 68 Z" fill={A.mayil} {...o} />
      {/* midriff + blouse */}
      <path d="M44 90 H76 L80 116 H40 Z" fill={A.skin} />
      <path d="M42 62 Q50 55 60 55 Q70 55 78 62 L78 92 H42 Z" fill={A.mayil} {...o} />
      {/* pallu over the shoulder */}
      <path d="M38 118 L44 92 L73 57 L84 63 L80 82 L52 120 Z" fill={A.rani} {...o} />
      <path d="M44 96 L75 58" stroke={A.zariLt} strokeWidth="2.6" />
      <path d="M47 100 L78 62" stroke={A.mayil} strokeWidth="2" />
      <path d="M80 62 L90 66 L92 120 L84 118 Z" fill={A.mayil} {...o} />
      <path d="M86 70 L88 116" stroke={A.zariLt} strokeWidth="1.6" />
      {/* neck + necklace */}
      <rect x="55.5" y="45" width="9" height="11" fill={A.skinDk} />
      <path d="M54 54 Q60 63 66 54" fill="none" stroke={A.zariLt} strokeWidth="2" />
      <circle cx="60" cy="60.5" r="1.6" fill={A.brick} />
      {/* waving arm */}
      <path d="M78 62 L90 72 L85 79 L75 70 Z" fill={A.mayil} {...o} />
      <g className={wave ? "mascot-wave" : undefined}>
        <path d="M88 76 L98 54" stroke={A.skin} strokeWidth="7" strokeLinecap="round" />
        <path d="M89.5 68 l6 2.6 M88.3 71 l6 2.6" stroke={A.zariLt} strokeWidth="2" />
        <ellipse cx="99" cy="49" rx="4.8" ry="6" fill={A.skin} />
        <path d="M95.8 44.5 v-3.6 M98.8 43.5 v-4.6 M101.8 44.5 v-3.6" stroke={A.skin} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* head */}
      <circle cx="60" cy="36" r="14.5" fill={A.skin} stroke={A.ink} strokeWidth="1.4" />
      <path d="M45 37 Q43 17 60 17 Q77 17 75 37 Q73 25 61 23.5 L60 26 L59 23.5 Q48 25 45 37 Z" fill={A.hair} />
      {/* jasmine */}
      {[[45, 23], [43, 28], [42.5, 33], [43.5, 38], [45.5, 42.5]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="2.4" fill={A.white} stroke={A.ink} strokeWidth="0.6" />
      ))}
      {/* jhumkas */}
      <path d="M74 41 q-2.5 4 0 6 q2.5 -2 0 -6 Z" fill={A.zariLt} stroke={A.ink} strokeWidth="0.6" />
      <path d="M53 33.5 q2 -1.2 4 0 M63 33.5 q2 -1.2 4 0" stroke={A.hair} strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <ellipse cx="55" cy="37.5" rx="1.7" ry="2.2" fill={A.ink} />
      <ellipse cx="65" cy="37.5" rx="1.7" ry="2.2" fill={A.ink} />
      <path d="M55 43.5 Q60 48 65 43.5" fill="none" stroke={A.ink} strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="60" cy="29" r="1.6" fill={A.brick} />
      <circle cx="63.4" cy="41" r="0.8" fill={A.zariLt} />
    </svg>
  );
}
