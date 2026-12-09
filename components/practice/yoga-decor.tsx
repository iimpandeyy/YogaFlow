/**
 * Decorative line art for the Yoga Library (hidden from assistive tech, never interactive).
 * Everything is inline SVG or CSS: no raster decoration.
 */

/** Wider content width for the Yoga Library (about 1360px), matching its reference layout. */
export const yogaContainer = "mx-auto w-full max-w-[85rem] min-w-0 px-4 sm:px-6 lg:px-10";

/** Gold lotus outline with a dotted stem above and below, for the forest panel. */
export function LotusLine({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 80 150"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`pointer-events-none ${className}`}
    >
      <circle cx="40" cy="8" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="40" cy="20" r="1.8" fill="currentColor" stroke="none" />
      <path d="M40 40c-6 7-8.5 14.5-7 22.5 1 6 3.4 10 7 13.5 3.6-3.5 6-7.5 7-13.5 1.5-8-1-15.5-7-22.5z" />
      <path d="M33.5 73c-7-2.3-11.8-7.5-14-15.6 6.2-.9 11.4.6 15.4 4" />
      <path d="M46.5 73c7-2.3 11.8-7.5 14-15.6-6.2-.9-11.4.6-15.4 4" />
      <path d="M31.5 75c-8.4.4-15-2.1-19.6-7.9 4.7-3 9.8-3.9 15.4-3" />
      <path d="M48.5 75c8.4.4 15-2.1 19.6-7.9-4.7-3-9.8-3.9-15.4-3" />
      <circle cx="40" cy="100" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="40" cy="112" r="1.8" fill="currentColor" stroke="none" />
      <circle cx="40" cy="124" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A soft sprig of leaves (decorative edge foliage). "light" is pale sage for soft edges. */
export function LeafSprig({
  className = "",
  tone = "deep",
}: {
  className?: string;
  tone?: "deep" | "light";
}) {
  const [stem, a, b] =
    tone === "light" ? ["#8fa78d", "#9fb59a", "#b7c8b1"] : ["#2f5f49", "#3b7058", "#5f8a6f"];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 160 200"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M10 10 C 60 60 90 110 120 195"
        fill="none"
        stroke={stem}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      {[
        [34, 38, -35],
        [52, 62, 40],
        [66, 86, -30],
        [82, 112, 35],
        [94, 138, -25],
        [106, 164, 30],
      ].map(([x, y, r], index) => (
        <ellipse
          key={index}
          cx={x}
          cy={y}
          rx="9"
          ry="22"
          transform={`rotate(${r} ${x} ${y})`}
          fill={index % 2 === 0 ? a : b}
          opacity={0.75 - index * 0.06}
        />
      ))}
    </svg>
  );
}

/**
 * Layered, very faint misty hills (decorative, behind the practice-count heading). Each layer
 * fades out toward its base, and the whole shape fades in from the left, so it has no hard edge.
 */
export function MistHills({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 600 200"
      preserveAspectRatio="none"
      className={`pointer-events-none [mask-image:linear-gradient(to_right,transparent,black_45%)] ${className}`}
    >
      <defs>
        <linearGradient id="yoga-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fa78d" stopOpacity="0.28" />
          <stop offset="1" stopColor="#8fa78d" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 150 C 90 100 170 70 260 105 S 430 20 600 45 V200 H0 Z" fill="url(#yoga-mist)" />
      <path
        d="M40 175 C 150 125 240 120 330 145 S 490 80 600 100 V200 H40 Z"
        fill="url(#yoga-mist)"
      />
      <path
        d="M160 200 C 260 160 360 160 440 172 S 540 140 600 150 V200 H160 Z"
        fill="url(#yoga-mist)"
      />
    </svg>
  );
}
