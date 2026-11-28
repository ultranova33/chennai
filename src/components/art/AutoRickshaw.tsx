/**
 * Auto-rickshaw traced from the reference: orange canopy, green body, dark-green
 * striped side panel, open doorway, mint windshield, red tail lamp, green fenders.
 * Drawn in the reference's own coordinate space. Faces right.
 */
const C = {
  roof: "#FF9A12",
  roofHi: "#FFC44D",
  roofShade: "#D96E00",
  body: "#1FBF5B",
  bodyHi: "#5BE08C",
  bodyDk: "#0B7A36",
  panelLine: "#22A350",
  fender: "#13B04E",
  fenderHi: "#6BF09B",
  glass: "#C2F5DE",
  glassHi: "#F0FFF7",
  pole: "#FFD08A",
  tail: "#FF2A2F",
  tyre: "#1C1C1C",
  hub: "#6E6E6E",
  hubHi: "#A3A3A3",
};

export default function AutoRickshaw({ className = "", title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="140 180 770 610"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {/* wheels (tops tucked under the fenders) */}
      {[258, 797].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="712" r="62" fill={C.tyre} />
          <circle cx={cx} cy="712" r="31" fill={C.hub} />
          <circle cx={cx} cy="712" r="24" fill="none" stroke={C.hubHi} strokeWidth="3" />
          <circle cx={cx} cy="712" r="9" fill="#2E2E2E" />
          {[0, 60, 120, 180, 240, 300].map((a) => {
            const r = (a * Math.PI) / 180;
            return <circle key={a} cx={(cx + 17 * Math.cos(r)).toFixed(2)} cy={(712 + 17 * Math.sin(r)).toFixed(2)} r="3" fill="#2E2E2E" />;
          })}
        </g>
      ))}

      {/* canopy: rear pillar + roof, with the rounded doorway arch */}
      <path
        d="M185 470 V300 Q185 200 292 200 H688 Q742 200 786 268 L790 290 H372 Q328 290 324 336 V470 Z"
        fill={C.roof}
      />
      <path d="M372 290 H790 L792 306 H380 Q340 306 338 340 V470 H324 V336 Q328 290 372 290 Z" fill={C.roofShade} />
      {[300, 340, 380, 420, 460, 500, 540, 580, 620, 660].map((x) => (
        <rect key={x} x={x} y="206" width="14" height="22" rx="7" fill={C.roofHi} />
      ))}
      <path d="M200 300 Q202 232 260 216" fill="none" stroke={C.roofHi} strokeWidth="10" strokeLinecap="round" opacity="0.8" />

      {/* grab pole */}
      <rect x="494" y="300" width="9" height="170" rx="4" fill={C.pole} />

      {/* front cabin + windshield */}
      <path d="M650 300 H792 Q820 316 830 392 L834 470 H650 Z" fill={C.body} />
      <path d="M695 312 H786 Q806 320 813 392 L816 458 H695 Z" fill={C.glass} stroke={C.bodyDk} strokeWidth="8" strokeLinejoin="round" />
      <path d="M712 330 Q740 324 760 334 L720 440 Q708 430 712 330 Z" fill={C.glassHi} opacity="0.8" />

      {/* body with open doorway */}
      <path
        fillRule="evenodd"
        d="M183 466 H834 Q842 476 842 520 V642 Q842 664 820 664 H205 Q183 664 183 642 Z
           M532 466 V604 Q532 624 552 624 H630 Q650 624 650 604 V466 Z"
        fill={C.body}
      />
      <path d="M552 624 H630 Q650 624 650 604 V600 H532 V604 Q532 624 552 624 Z" fill={C.bodyHi} opacity="0.7" />

      {/* dark striped panel */}
      <rect x="360" y="466" width="160" height="168" rx="14" fill={C.bodyDk} />
      {[486, 514, 542, 570, 598].map((y) => (
        <rect key={y} x="374" y={y} width="132" height="7" rx="3.5" fill={C.panelLine} />
      ))}

      {/* side stripes */}
      {[486, 510, 534, 558].map((y) => (
        <rect key={`l${y}`} x="226" y={y} width="118" height="5" rx="2.5" fill={C.bodyDk} opacity="0.55" />
      ))}
      {[486, 510, 534, 558].map((y) => (
        <rect key={`r${y}`} x="664" y={y} width="128" height="5" rx="2.5" fill={C.bodyDk} opacity="0.55" />
      ))}
      {[582, 604, 626].map((y) => (
        <rect key={`s${y}`} x="664" y={y} width="30" height="5" rx="2.5" fill={C.bodyDk} opacity="0.55" />
      ))}

      {/* sill + skirt */}
      <rect x="183" y="640" width="659" height="24" rx="12" fill={C.fender} />
      <rect x="372" y="660" width="304" height="26" rx="13" fill={C.bodyDk} />

      {/* fenders */}
      <path d="M160 684 Q160 580 256 578 Q352 580 354 684 Z" fill={C.fender} />
      <path d="M182 640 Q196 596 250 590" fill="none" stroke={C.fenderHi} strokeWidth="12" strokeLinecap="round" opacity="0.8" />
      <path d="M700 684 Q700 580 798 578 Q894 580 896 684 Z" fill={C.fender} />
      <path d="M722 640 Q736 596 790 590" fill="none" stroke={C.fenderHi} strokeWidth="12" strokeLinecap="round" opacity="0.8" />

      {/* tail lamp + headlamp */}
      <rect x="153" y="478" width="58" height="98" rx="29" fill={C.bodyDk} />
      <ellipse cx="176" cy="527" rx="13" ry="34" fill={C.tail} />
      <rect x="800" y="468" width="56" height="98" rx="28" fill={C.bodyDk} />
      <ellipse cx="834" cy="517" rx="13" ry="34" fill={C.glass} />
    </svg>
  );
}
