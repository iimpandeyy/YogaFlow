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

function leafPath(length: number, half: number) {
  return `M0 0C${length * 0.25} ${-half} ${length * 0.66} ${-half * 0.9} ${length} 0C${length * 0.66} ${half * 0.9} ${length * 0.25} ${half} 0 0Z`;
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
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={shadow ? "#93a08b" : "#3d6634"} />
          <stop offset="1" stopColor={shadow ? "#b4bea9" : "#7f9f5b"} />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={shadow ? "#a3ae9a" : "#55804a"} />
          <stop offset="1" stopColor={shadow ? "#c2cab8" : "#9db57a"} />
        </linearGradient>
      </defs>
      <path
        d="M400 106C322 118 222 166 92 250"
        stroke={shadow ? "#a3ae9a" : "#5b6e3f"}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {BRANCH_LEAVES.map(([x, y, angle, length, half, tone], index) => (
        <g key={index} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d={leafPath(length, half)} fill={`url(#${id}${tone === 0 ? "a" : "b"})`} />
          {shadow ? null : (
            <path
              d={`M2 0L${length * 0.9} 0`}
              stroke="#e7efd6"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
          )}
        </g>
      ))}
    </svg>
  );
}

const HEART =
  "M130 236C130 236 22 168 10 100C2 52 30 16 70 16C98 16 118 34 130 58C142 34 162 16 190 16C230 16 258 52 250 100C238 168 130 236 130 236Z";

/**
 * The hero's large pale "glass" heart with a warm gold contour, and the thin gold swoop that runs
 * into it from the middle of the hero. Laid out on a 1440 × 260 canvas anchored to the right edge.
 */
export function GlassHeart({ className = "" }: { className?: string }) {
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
        <linearGradient id={`${id}f`} x1="0.15" y1="0.05" x2="0.85" y2="0.95">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="0.55" stopColor="#e3eadb" stopOpacity="0.55" />
          <stop offset="1" stopColor="#c5d3b3" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3c27c" />
          <stop offset="1" stopColor="#c99a45" />
        </linearGradient>
      </defs>
      {/* Gold swoop running from mid-hero into the heart. */}
      <path
        d="M596 266C736 198 874 166 948 170C984 172 1004 198 1016 226"
        stroke={`url(#${id}g)`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <g transform="translate(946 24) rotate(-8 130 130) scale(1.12)">
        <path d={HEART} fill={`url(#${id}f)`} />
        <path d={HEART} stroke={`url(#${id}g)`} strokeWidth="2" strokeOpacity="0.85" />
        {/* Soft highlight on the upper-left lobe. */}
        <path
          d="M40 62C46 44 62 34 80 34"
          stroke="#ffffff"
          strokeOpacity="0.8"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}
