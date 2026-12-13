import { LeafBranch } from "@/components/favorites/favorites-decor";
import { BreathRings, MistyRange } from "./breathwork-decor";
import type { DetailAccent } from "./practice-detail-layout";

/**
 * Subtle page decoration behind the premium practice details page. One shared frame (soft organic
 * curves, a restrained gold flowing line at the upper right) with a category accent:
 *
 * - yoga: pale sage leaves (bridge-pose-detail-reference.png, approved);
 * - breathwork: mist-teal breath waves and soft breathing rings;
 * - meditation: faint meditation rings and a very faint misty mountain range.
 *
 * Everything is aria-hidden, non-interactive, and behind the content.
 */

/** Page background color per accent. */
export const DETAIL_PAGE_BG: Record<DetailAccent, string> = {
  yoga: "bg-[#faf6ee]",
  breathwork: "bg-[#f8f7f1]",
  meditation: "bg-[#f8f7f2]",
};

const CURVE_FILLS: Record<DetailAccent, readonly [string, string, string]> = {
  yoga: ["#f6efe2", "#f3efe2", "#e8dcc3"],
  breathwork: ["#ecf3f0", "#eef3ee", "#d2e3de"],
  meditation: ["#eef2ea", "#f0f2ea", "#d7e2d6"],
};

function OrganicCurves({ accent }: { accent: DetailAccent }) {
  const [top, bottom, line] = CURVE_FILLS[accent];
  return (
    <svg
      focusable="false"
      viewBox="0 0 1440 1600"
      preserveAspectRatio="none"
      fill="none"
      className="absolute inset-0 h-full w-full"
    >
      <path
        d="M0 520C260 470 420 560 700 520C980 480 1180 380 1440 420V0H0Z"
        fill={top}
        opacity="0.6"
      />
      <path
        d="M0 1180C300 1120 520 1220 820 1160C1080 1110 1260 1150 1440 1120V1600H0Z"
        fill={bottom}
        opacity="0.55"
      />
      <path
        d="M0 610C320 560 520 660 860 600C1100 556 1280 600 1440 560"
        stroke={line}
        strokeWidth="1.2"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function GoldLines() {
  return (
    <svg
      focusable="false"
      viewBox="0 0 520 120"
      fill="none"
      className="absolute top-2 right-[4%] hidden w-[34rem] md:block"
    >
      <path
        d="M0 96C120 70 230 104 340 70C410 48 460 30 520 14"
        stroke="#d9b56e"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M40 112C160 86 260 116 360 86C430 64 480 46 520 32"
        stroke="#d9b56e"
        strokeOpacity="0.35"
        strokeWidth="1"
      />
    </svg>
  );
}

/** Thin, flowing mist-teal breath lines (visible on cream, unlike the white library waves). */
function TealBreathLines({ className = "" }: { className?: string }) {
  const lines = [
    { d: "M0 60C120 20 240 20 360 60S600 100 720 60S960 20 1080 60", o: 0.5, w: 1.4 },
    { d: "M0 74C130 36 250 34 370 74S610 112 730 72S970 34 1080 72", o: 0.35, w: 1.1 },
    { d: "M0 46C110 8 235 8 350 46S590 88 710 50S950 10 1080 48", o: 0.28, w: 1 },
  ];
  return (
    <svg
      focusable="false"
      viewBox="0 0 1080 120"
      preserveAspectRatio="none"
      fill="none"
      className={className}
    >
      {lines.map((line, index) => (
        <path
          key={index}
          d={line.d}
          stroke="#8fbab1"
          strokeOpacity={line.o}
          strokeWidth={line.w}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}

/** Soft concentric meditation rings (sage, teal and a single restrained gold ring). */
function MeditationRings({ className = "" }: { className?: string }) {
  return (
    <svg focusable="false" viewBox="0 0 240 240" fill="none" className={className}>
      <circle cx="120" cy="120" r="116" stroke="#b7cfc4" strokeOpacity="0.5" strokeWidth="1" />
      <circle cx="120" cy="120" r="96" stroke="#c8a45a" strokeOpacity="0.35" strokeWidth="0.9" />
      <circle cx="120" cy="120" r="76" stroke="#a9c7c0" strokeOpacity="0.45" strokeWidth="0.9" />
      <circle cx="120" cy="120" r="56" stroke="#b7cfc4" strokeOpacity="0.4" strokeWidth="0.8" />
      <circle cx="120" cy="120" r="36" fill="#e3eee8" fillOpacity="0.5" />
    </svg>
  );
}

export function DetailBackdrop({ accent = "yoga" }: { accent?: DetailAccent }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <OrganicCurves accent={accent} />
      <GoldLines />
      {accent === "yoga" ? (
        <>
          <LeafBranch className="absolute -top-6 -right-6 w-48 opacity-40 saturate-[0.55] md:w-64" />
          <LeafBranch className="absolute top-[52%] -left-20 hidden w-60 scale-x-[-1] rotate-[24deg] opacity-30 saturate-[0.5] lg:block" />
          <LeafBranch className="absolute -right-12 bottom-6 hidden w-64 rotate-[-62deg] opacity-30 saturate-[0.5] lg:block" />
        </>
      ) : null}
      {accent === "breathwork" ? (
        <>
          <div className="absolute -top-24 -right-24 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,#dcebe7_0%,rgba(220,235,231,0)_70%)]" />
          <BreathRings className="absolute -top-16 -right-16 w-56 opacity-80 md:w-80" />
          <TealBreathLines className="absolute top-[42%] left-0 hidden h-24 w-[46%] lg:block" />
          <BreathRings className="absolute top-[58%] -left-24 hidden w-64 opacity-60 lg:block" />
          <TealBreathLines className="absolute right-0 bottom-10 hidden h-28 w-[52%] md:block" />
        </>
      ) : null}
      {accent === "meditation" ? (
        <>
          <div className="absolute -top-28 -right-20 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,#e1ece4_0%,rgba(225,236,228,0)_70%)]" />
          <MeditationRings className="absolute -top-14 -right-14 w-56 opacity-80 md:w-80" />
          <MeditationRings className="absolute top-[55%] -left-28 hidden w-72 opacity-55 lg:block" />
          <MistyRange gold className="absolute inset-x-0 bottom-0 h-56 w-full opacity-45 md:h-72" />
        </>
      ) : null}
    </div>
  );
}
