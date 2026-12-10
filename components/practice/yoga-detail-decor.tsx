import { LeafBranch } from "@/components/favorites/favorites-decor";

/**
 * Subtle page decoration behind the Yoga details page (bridge-pose-detail-reference.png): faint
 * organic cream curves, a warm-gold flowing line at the upper right, and pale sage leaves at the
 * upper right, middle left, and lower right. All decorative and behind the content.
 */
export function YogaDetailBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Faint organic curves across the page. */}
      <svg
        focusable="false"
        viewBox="0 0 1440 1600"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full"
      >
        <path
          d="M0 520C260 470 420 560 700 520C980 480 1180 380 1440 420V0H0Z"
          fill="#f6efe2"
          opacity="0.6"
        />
        <path
          d="M0 1180C300 1120 520 1220 820 1160C1080 1110 1260 1150 1440 1120V1600H0Z"
          fill="#f3efe2"
          opacity="0.55"
        />
        <path
          d="M0 610C320 560 520 660 860 600C1100 556 1280 600 1440 560"
          stroke="#e8dcc3"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {/* Warm-gold flowing lines at the upper right. */}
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
      <LeafBranch className="absolute -top-6 -right-6 w-48 opacity-40 saturate-[0.55] md:w-64" />
      <LeafBranch className="absolute top-[52%] -left-20 hidden w-60 scale-x-[-1] rotate-[24deg] opacity-30 saturate-[0.5] lg:block" />
      <LeafBranch className="absolute -right-12 bottom-6 hidden w-64 rotate-[-62deg] opacity-30 saturate-[0.5] lg:block" />
    </div>
  );
}
