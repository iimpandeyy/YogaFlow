/**
 * Decorative layered hill silhouettes for the dark Home bands (hero and closing band).
 * Pure SVG, no image asset; hidden from assistive tech. Stretches to its container's width.
 */
export function Landscape({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute inset-x-0 bottom-0 w-full ${className}`}
    >
      <path
        d="M0 120 C 160 60 300 70 430 110 S 700 40 860 90 S 1160 30 1440 100 V220 H0 Z"
        fill="#24443a"
        fillOpacity="0.55"
      />
      <path
        d="M0 160 C 200 110 340 130 520 150 S 820 100 1000 140 S 1260 120 1440 150 V220 H0 Z"
        fill="#1d3a30"
        fillOpacity="0.8"
      />
      <path
        d="M0 195 C 240 170 420 185 640 190 S 1040 170 1240 185 S 1380 190 1440 186 V220 H0 Z"
        fill="#0d1f19"
      />
    </svg>
  );
}

/** Soft sunrise glow (decorative). Position it with `className`. */
export function SunriseGlow({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full bg-[radial-gradient(circle,rgb(236_210_155/0.55)_0%,rgb(220_180_106/0.22)_38%,transparent_70%)] blur-2xl ${className}`}
    />
  );
}
