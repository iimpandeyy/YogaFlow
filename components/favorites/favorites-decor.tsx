import { useId } from "react";

/** Decorative art for the Favorites page (all `aria-hidden`, never interactive). */

/** [base x, base y, angle in degrees (0 = pointing right), length, half-width, gradient 0|1] */
const BRANCH_LEAVES: readonly (readonly [number, number, number, number, number, 0 | 1])[] = [
  [398, 108, 248, 92, 24, 1],
  [362, 113, 232, 96, 26, 0],
  [350, 118, 122, 92, 24, 1],
  [302, 129, 218, 100, 28, 0],
  [288, 137, 136, 96, 26, 0],
  [238, 156, 212, 90, 25, 1],
  [224, 165, 142, 86, 24, 0],
  [174, 191, 204, 80, 22, 0],
  [162, 199, 150, 76, 21, 1],
  [96, 246, 166, 78, 22, 0],
];

const STEM = "M400 106C322 118 222 166 92 250";

function leafPath(length: number, half: number) {
  return `M0 0C${length * 0.25} ${-half} ${length * 0.66} ${-half * 0.9} ${length} 0C${length * 0.66} ${half * 0.9} ${length * 0.25} ${half} 0 0Z`;
}

/** The branch's stem and leaves on a 400 × 300 box, filled with the given paints. */
function BranchShapes({
  fillA,
  fillB,
  stem,
  veins = true,
}: {
  fillA: string;
  fillB: string;
  stem: string;
  veins?: boolean;
}) {
  return (
    <>
      <path d={STEM} stroke={stem} strokeWidth="3" strokeLinecap="round" />
      {BRANCH_LEAVES.map(([x, y, angle, length, half, tone], index) => (
        <g key={index} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d={leafPath(length, half)} fill={tone === 0 ? fillA : fillB} />
          {veins ? (
            <path
              d={`M2 0L${length * 0.9} 0`}
              stroke="#e7efd6"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
          ) : null}
        </g>
      ))}
    </>
  );
}

function LeafGradients({ id, shadow }: { id: string; shadow: boolean }) {
  return (
    <>
      <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={shadow ? "#93a08b" : "#3d6634"} />
        <stop offset="1" stopColor={shadow ? "#b4bea9" : "#7f9f5b"} />
      </linearGradient>
      <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={shadow ? "#a3ae9a" : "#55804a"} />
        <stop offset="1" stopColor={shadow ? "#c2cab8" : "#9db57a"} />
      </linearGradient>
    </>
  );
}

/**
 * A leafy branch entering from the right edge (upper-right of its box). `shadow` renders it as a
 * soft, blurred, desaturated silhouette for out-of-focus leaf shadows.
 */
export function LeafBranch({
  className = "",
  shadow = false,
}: {
  className?: string;
  shadow?: boolean;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 300"
      fill="none"
      className={`pointer-events-none ${shadow ? "blur-[5px]" : ""} ${className}`}
    >
      <defs>
        <LeafGradients id={id} shadow={shadow} />
      </defs>
      <BranchShapes
        fillA={`url(#${id}a)`}
        fillB={`url(#${id}b)`}
        stem={shadow ? "#a3ae9a" : "#5b6e3f"}
        veins={!shadow}
      />
    </svg>
  );
}

const HEART =
  "M130 236C130 236 22 168 10 100C2 52 30 16 70 16C98 16 118 34 130 58C142 34 162 16 190 16C230 16 258 52 250 100C238 168 130 236 130 236Z";

/** Places the 400 × 300 branch so it enters from the top-right and comes to rest on the heart. */
const BRANCH_ON_HEART = "translate(1452 -4) rotate(4) scale(0.74) translate(-400 -106)";

/**
 * The hero's right-hand composition on a 1440 × 260 canvas anchored to the right edge: a soft sage
 * glow, a subtle pale heart with a fine gold contour, a leafy branch resting on its right shoulder
 * (with its own soft shadow), and a thin gold line that rises from the middle of the hero into the
 * heart's lower curve.
 */
export function HeartComposition({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 260"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <radialGradient id={`${id}glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#dfe7d2" stopOpacity="0.9" />
          <stop offset="1" stopColor="#dfe7d2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}fill`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d3dec4" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`${id}gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2c27e" />
          <stop offset="1" stopColor="#c99a45" />
        </linearGradient>
        <linearGradient id={`${id}line`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c99a45" stopOpacity="0" />
          <stop offset="0.45" stopColor="#c99a45" stopOpacity="0.55" />
          <stop offset="1" stopColor="#c99a45" stopOpacity="0.8" />
        </linearGradient>
        <filter id={`${id}blur`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <LeafGradients id={`${id}l`} shadow={false} />
        <LeafGradients id={`${id}s`} shadow />
      </defs>

      <ellipse cx="1105" cy="134" rx="250" ry="150" fill={`url(#${id}glow)`} />

      {/* Thin gold line flowing into the heart's lower-left curve. */}
      <path
        d="M640 236C790 214 930 196 1046 196"
        stroke={`url(#${id}line)`}
        strokeWidth="1.25"
        strokeLinecap="round"
      />

      <g transform="translate(994 34) rotate(-6 130 130) scale(0.82)">
        <path d={HEART} fill={`url(#${id}fill)`} />
        <path
          d={HEART}
          stroke={`url(#${id}gold)`}
          strokeOpacity="0.8"
          strokeWidth="1.6"
          vectorEffect="non-scaling-stroke"
        />
        {/* A fine inner echo of the contour. */}
        <g transform="translate(130 126) scale(0.86) translate(-130 -126)">
          <path
            d={HEART}
            stroke="#a9bb98"
            strokeOpacity="0.45"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      </g>

      {/* The branch's soft shadow on the heart, then the branch itself. */}
      <g
        transform={`translate(14 20) ${BRANCH_ON_HEART}`}
        opacity="0.35"
        filter={`url(#${id}blur)`}
      >
        <BranchShapes
          fillA={`url(#${id}sa)`}
          fillB={`url(#${id}sb)`}
          stem="#a3ae9a"
          veins={false}
        />
      </g>
      <g transform={BRANCH_ON_HEART} opacity="0.95">
        <BranchShapes fillA={`url(#${id}la)`} fillB={`url(#${id}lb)`} stem="#5b6e3f" />
      </g>
    </svg>
  );
}

/** A soft organic edge that blends the hero into the page below. */
export function HeroBlend({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M0 22C260 6 520 4 760 16C1000 28 1220 30 1440 14V40H0Z"
        fill="#e9eddf"
        opacity="0.6"
      />
      <path d="M0 30C300 18 600 20 860 28C1080 35 1280 34 1440 26V40H0Z" fill="#fbf8f1" />
    </svg>
  );
}
