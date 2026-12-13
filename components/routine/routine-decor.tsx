import { useId } from "react";

/** Decorative art for the Routine page (all `aria-hidden`, never interactive). */

/**
 * Pale sage mountain layers with two thin flowing gold lines, stretched across the hero
 * (soft shapes tolerate stretching; strokes stay hairline). The last layer blends into the page.
 */
export function RoutineMountains({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 330"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <path
        d="M0 170C90 150 160 120 250 132C330 142 380 110 460 96C540 82 600 118 680 128C760 138 820 96 900 80C980 64 1040 100 1110 118C1180 136 1250 92 1330 84C1390 78 1420 90 1440 96V330H0Z"
        fill="#e1e9e4"
        opacity="0.85"
      />
      <path
        d="M0 214C120 196 220 170 330 182C440 194 520 160 640 168C760 176 840 204 960 190C1080 176 1160 150 1260 162C1350 172 1400 186 1440 182V330H0Z"
        fill="#d4e0d6"
        opacity="0.8"
      />
      <path
        d="M0 236C240 212 520 250 800 226C1020 208 1220 240 1440 218"
        stroke="#c99a45"
        strokeOpacity="0.45"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M0 262C200 236 380 270 600 252C800 236 960 262 1140 254C1300 248 1380 262 1440 258V330H0Z"
        fill="#cbdac6"
        opacity="0.7"
      />
      <path
        d="M380 292C660 266 940 298 1440 256"
        stroke="#d9b56e"
        strokeOpacity="0.4"
        strokeWidth="1"
        vectorEffect="non-scaling-stroke"
      />
      <path d="M0 316C420 304 900 322 1440 308V330H0Z" fill="#fbf8f1" />
    </svg>
  );
}

/** A soft, warm, slightly blurred sun disc. */
export function RoutineSun({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none rounded-full bg-[radial-gradient(circle_at_50%_45%,#f7e6c0_0%,#f6e7c8_52%,rgb(246_231_200/0)_71%)] ${className}`}
    />
  );
}

function stone(cx: number, cy: number, rx: number, ry: number) {
  // A slightly flattened, asymmetric pebble outline.
  return `M${cx - rx} ${cy + ry * 0.1}C${cx - rx} ${cy - ry * 0.85} ${cx - rx * 0.35} ${cy - ry} ${cx + rx * 0.1} ${cy - ry}C${cx + rx * 0.7} ${cy - ry} ${cx + rx} ${cy - ry * 0.55} ${cx + rx} ${cy + ry * 0.05}C${cx + rx} ${cy + ry * 0.75} ${cx + rx * 0.45} ${cy + ry} ${cx - rx * 0.05} ${cy + ry}C${cx - rx * 0.6} ${cy + ry} ${cx - rx} ${cy + ry * 0.75} ${cx - rx} ${cy + ry * 0.1}Z`;
}

function leaf(length: number, half: number) {
  return `M0 0C${length * 0.25} ${-half} ${length * 0.66} ${-half * 0.9} ${length} 0C${length * 0.66} ${half * 0.9} ${length * 0.25} ${half} 0 0Z`;
}

/**
 * Three balanced stones on a flat rock over soft sand, with a leaf sprig at the left: the
 * "balance" motif of the Routine hero.
 */
export function StackedStones({ className = "" }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 420 220"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <radialGradient id={`${id}s`} cx="0.42" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#d9d0bd" />
          <stop offset="0.55" stopColor="#b8ad97" />
          <stop offset="1" stopColor="#8d8371" />
        </radialGradient>
        <radialGradient id={`${id}r`} cx="0.4" cy="0.25" r="0.85">
          <stop offset="0" stopColor="#cfc4ae" />
          <stop offset="0.6" stopColor="#ab9f88" />
          <stop offset="1" stopColor="#857a67" />
        </radialGradient>
        <radialGradient id={`${id}sand`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e4d8c2" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e4d8c2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4d7a3b" />
          <stop offset="1" stopColor="#93b46c" />
        </linearGradient>
        <radialGradient id={`${id}sh`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#5f574a" stopOpacity="0.35" />
          <stop offset="1" stopColor="#5f574a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Sand and contact shadows. */}
      <ellipse cx="256" cy="206" rx="200" ry="14" fill={`url(#${id}sand)`} />
      <ellipse cx="266" cy="202" rx="140" ry="7" fill={`url(#${id}sh)`} />

      {/* Flat base rock, then a medium and a small stone, each with a soft shadow beneath. */}
      <path
        d="M118 204C124 178 180 160 262 158C342 156 398 174 412 204C380 209 150 209 118 204Z"
        fill={`url(#${id}r)`}
      />
      <ellipse cx="262" cy="160" rx="94" ry="8" fill={`url(#${id}sh)`} />
      <path d={stone(262, 128, 94, 33)} fill={`url(#${id}s)`} />
      <ellipse cx="258" cy="98" rx="62" ry="6" fill={`url(#${id}sh)`} />
      <path d={stone(258, 74, 64, 25)} fill={`url(#${id}s)`} />
      {/* Highlights. */}
      <path
        d="M198 110C222 101 262 99 300 103"
        stroke="#efe8da"
        strokeOpacity="0.6"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M222 62C240 56 262 55 282 58"
        stroke="#efe8da"
        strokeOpacity="0.6"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M170 188C200 178 240 174 280 174"
        stroke="#e8dfcd"
        strokeOpacity="0.45"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Leaf sprig resting against the base rock. */}
      <path
        d="M44 196C88 186 128 178 166 172"
        stroke="#5b6e3f"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <g transform="translate(150 174) rotate(196)">
        <path d={leaf(104, 30)} fill={`url(#${id}l)`} />
        <path d="M3 0L94 0" stroke="#e7efd6" strokeOpacity="0.55" strokeWidth="1.2" />
      </g>
      <g transform="translate(140 175) rotate(-62)">
        <path d={leaf(80, 22)} fill={`url(#${id}l)`} />
        <path d="M3 0L72 0" stroke="#e7efd6" strokeOpacity="0.55" strokeWidth="1.2" />
      </g>
      <g transform="translate(112 182) rotate(-34)">
        <path d={leaf(66, 19)} fill={`url(#${id}l)`} opacity="0.9" />
      </g>
    </svg>
  );
}
