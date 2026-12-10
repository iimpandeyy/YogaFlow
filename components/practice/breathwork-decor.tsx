/**
 * Decorative artwork for the Breathwork Library (all aria-hidden, never interactive). Everything
 * is inline SVG: misty hills, flowing breath waves, soft breathing rings, and small line icons.
 */

/** Wide content width shared by the Breathwork Library sections (about 1360px). */
export const breathContainer = "mx-auto w-full max-w-[85rem] min-w-0 px-4 sm:px-6 lg:px-10";

/** Layered, low-contrast misty hills with a faint gold contour. Stretches to its box. */
export function MistyRange({
  className = "",
  gold = true,
}: {
  className?: string;
  gold?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1000 300"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id="breath-mist-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9d3cf" stopOpacity="0.55" />
          <stop offset="1" stopColor="#d9ebe8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="breath-mist-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fbfb8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#d9ebe8" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="breath-mist-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#afc1aa" stopOpacity="0.55" />
          <stop offset="1" stopColor="#dde8dd" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path
        d="M0 150 C 80 105 150 90 230 120 S 380 60 470 95 S 640 70 760 115 S 920 90 1000 110 V300 H0 Z"
        fill="url(#breath-mist-far)"
      />
      <path
        d="M0 200 C 90 150 180 140 270 175 S 420 125 520 165 S 700 140 820 180 S 950 160 1000 170 V300 H0 Z"
        fill="url(#breath-mist-mid)"
      />
      <path
        d="M0 250 C 110 215 210 210 320 235 S 520 200 640 230 S 860 215 1000 235 V300 H0 Z"
        fill="url(#breath-mist-near)"
      />
      {gold ? (
        <path
          d="M0 228 C 120 190 240 190 340 214 S 560 170 700 205 S 900 190 1000 200"
          fill="none"
          stroke="#c8a45a"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      ) : null}
    </svg>
  );
}

/** Several overlapping, thin sinusoidal breath lines (pale white/teal, low opacity). */
export function BreathWaves({ className = "" }: { className?: string }) {
  const lines = [
    {
      d: "M0 120 C 120 60 240 60 360 120 S 600 180 720 120 S 960 60 1080 120 S 1320 180 1440 120",
      o: 0.55,
      w: 1.6,
    },
    {
      d: "M0 132 C 130 80 250 76 370 132 S 610 186 730 128 S 970 74 1090 130 S 1330 182 1440 128",
      o: 0.4,
      w: 1.2,
    },
    {
      d: "M0 108 C 110 48 235 48 350 108 S 590 170 710 112 S 950 52 1070 110 S 1310 170 1440 112",
      o: 0.35,
      w: 1,
    },
    {
      d: "M0 146 C 140 104 260 100 380 146 S 620 192 740 142 S 980 96 1100 144 S 1340 190 1440 140",
      o: 0.28,
      w: 2.4,
    },
  ];
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 240"
      preserveAspectRatio="none"
      className={`pointer-events-none ${className}`}
    >
      <defs>
        <linearGradient id="breath-wave-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.3" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="0.8" stopColor="#e6f3f0" stopOpacity="1" />
          <stop offset="1" stopColor="#e6f3f0" stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((line, index) => (
        <path
          key={index}
          d={line.d}
          fill="none"
          stroke="url(#breath-wave-fade)"
          strokeOpacity={line.o}
          strokeWidth={line.w}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Two to three thin concentric rings: a calm rhythm, not a halo. */
export function BreathRings({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 200 200"
      fill="none"
      className={`pointer-events-none ${className}`}
    >
      <circle cx="100" cy="100" r="97" stroke="#fffdf6" strokeOpacity="0.55" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="86" stroke="#c8a45a" strokeOpacity="0.35" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="74" stroke="#afc1aa" strokeOpacity="0.35" strokeWidth="0.8" />
    </svg>
  );
}

type GlyphProps = { className?: string };

function Glyph({ className = "h-6 w-6", children }: GlyphProps & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {children}
    </svg>
  );
}

/** Calm: a small open lotus. */
export function LotusGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 6c-1.8 2-2.6 4.2-2.2 6.6.3 1.8 1 3 2.2 4 1.2-1 1.9-2.2 2.2-4 .4-2.4-.4-4.6-2.2-6.6z" />
      <path d="M9.9 16.4c-2.2-.6-3.7-2.2-4.3-4.6 1.9-.3 3.4.2 4.6 1.2" />
      <path d="M14.1 16.4c2.2-.6 3.7-2.2 4.3-4.6-1.9-.3-3.4.2-4.6 1.2" />
      <path d="M9.4 17c-2.6.2-4.6-.6-6-2.4 1.4-.9 3-1.2 4.7-.9" />
      <path d="M14.6 17c2.6.2 4.6-.6 6-2.4-1.4-.9-3-1.2-4.7-.9" />
    </Glyph>
  );
}

/** Focus: a target. */
export function FocusRingGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </Glyph>
  );
}

/** Reset: two circling arrows. */
export function ResetGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M19.5 9A8 8 0 0 0 5.2 7.2L4 8.5" />
      <path d="M4 4.5v4h4" />
      <path d="M4.5 15a8 8 0 0 0 14.3 1.8l1.2-1.3" />
      <path d="M20 19.5v-4h-4" />
    </Glyph>
  );
}

/** Level: rising bars (a level, never a time). */
export function LevelGlyph(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M5 19v-3M10 19v-7M15 19v-11" />
    </Glyph>
  );
}

/** A broad, soft leaf cluster entering from an edge (decorative). */
export function BroadLeaves({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 160 200"
      className={`pointer-events-none ${className}`}
    >
      <path d="M-10 190 C 40 150 70 110 95 40" fill="none" stroke="#4d7a5f" strokeWidth="2.5" />
      <path d="M95 40 C 60 30 30 60 30 100 C 60 100 90 75 95 40 Z" fill="#6f9a73" opacity="0.85" />
      <path
        d="M75 95 C 120 70 150 90 150 125 C 115 130 85 120 75 95 Z"
        fill="#5e8b67"
        opacity="0.8"
      />
      <path
        d="M45 140 C 20 105 -10 105 -20 130 C 0 155 30 155 45 140 Z"
        fill="#7fa682"
        opacity="0.75"
      />
      <path
        d="M55 125 C 75 150 105 160 125 175 C 95 182 65 165 55 125 Z"
        fill="#4f7d5c"
        opacity="0.7"
      />
    </svg>
  );
}
