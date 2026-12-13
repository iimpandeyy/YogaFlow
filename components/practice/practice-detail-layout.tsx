import Image from "next/image";
import type { ReactNode } from "react";
import { WELLNESS_DISCLAIMER } from "@/components/layout/wellness-copy";
import type { Practice } from "@/lib/content";
import { instructionalIllustration } from "@/lib/content/instructional-illustrations";
import { BreathworkIcon, MeditationIcon } from "@/components/layout/icons";
import { LotusGlyph } from "./breathwork-decor";
import { PracticeImage } from "./practice-image";
import { BodyFocusList, DifficultyLabel, TypeLabel } from "./practice-labels";

/**
 * Decorative "info" mark beside the Safety & Caution heading. The heading text carries the
 * meaning, so the section never relies on color or the icon alone (POLICY §3; WCAG 1.4.1).
 */
function SafetyIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="11" x2="12" y2="16" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  );
}

/** Decorative document mark for the premium Source & attribution panel. */
function SourceIcon() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-7 w-7"
    >
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4.5" />
    </svg>
  );
}

/** Soft sage waves at the right of the premium Benefits panel (decorative). */
function BenefitWaves({ colors }: { colors: readonly [string, string] }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 120"
      preserveAspectRatio="none"
      fill="none"
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-1/2"
    >
      <path
        d="M0 120C90 100 160 62 250 56C320 52 360 34 400 18V120Z"
        fill={colors[0]}
        opacity="0.45"
      />
      <path
        d="M60 120C150 104 220 84 300 82C350 80 380 70 400 60V120Z"
        fill={colors[1]}
        opacity="0.4"
      />
    </svg>
  );
}

type Variant = "standard" | "premium";

/**
 * Class names per variant. "standard" is the shared look used by every practice type;
 * "premium" is the reference-matched look of the Yoga details page. Structure, order, headings,
 * and content are identical in both.
 */
const STYLES: Record<
  Variant,
  {
    article: string;
    header: string;
    text: string;
    title: string;
    summary: string;
    bodyFocus: string;
    actions: string;
    image: string;
    imageSizes: string;
    body: string;
    caution: string;
    cautionHeading: string;
    cautionIcon: string;
    notice: string;
    cautionText: string;
    disclaimer: string;
    instructions: string;
    instructionsHeading: string;
    steps: string;
    step: string;
    stepText: string;
    benefits: string;
    benefitsHeading: string;
    benefitsText: string;
    attribution: string;
    attributionHeading: string;
    attributionText: string;
  }
> = {
  standard: {
    article: "mx-auto max-w-7xl min-w-0 px-4 pt-6 pb-4 sm:px-6 sm:pt-8 lg:px-8",
    header:
      "grid items-center gap-8 motion-safe:animate-enter md:rounded-[2rem] md:border md:border-sand-200 md:bg-white md:p-6 md:shadow-card lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:p-8 xl:gap-16 xl:p-10",
    text: "min-w-0",
    title:
      "mt-4 font-serif text-4xl font-semibold tracking-tight break-words text-ink sm:text-5xl xl:text-6xl",
    summary:
      "mt-4 max-w-prose text-lg leading-relaxed break-words text-muted lg:mt-5 lg:text-xl lg:leading-relaxed",
    bodyFocus: "mt-6 border-t border-sand-200 pt-5",
    actions: "mt-6 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-3",
    image: "w-full min-w-0 md:mx-auto md:max-w-xl lg:order-first lg:max-w-none",
    imageSizes: "(min-width: 1024px) 560px, (min-width: 768px) 576px, 100vw",
    body: "mx-auto mt-12 max-w-3xl min-w-0 sm:mt-16 lg:max-w-4xl",
    caution:
      "rounded-[1.5rem] border-2 border-l-[6px] border-amber-200 border-l-amber-700 bg-amber-50 p-5 text-ink shadow-card sm:p-8",
    cautionHeading: "flex items-center gap-3 font-serif text-2xl font-semibold text-ink",
    cautionIcon:
      "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-amber-800 ring-1 ring-amber-200",
    notice: "mt-4 text-lg leading-relaxed font-semibold break-words",
    cautionText: "mt-3 leading-relaxed break-words text-ink",
    disclaimer: "mt-5 border-t border-amber-200 pt-4 text-sm leading-relaxed break-words text-ink",
    instructions: "mt-14",
    instructionsHeading: "font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl",
    steps:
      "relative mt-7 space-y-3 [counter-reset:step] before:absolute before:top-6 before:bottom-6 before:left-[2.125rem] before:w-px before:bg-sage-200 sm:before:left-[2.375rem]",
    step: "relative flex gap-4 rounded-2xl border border-sand-200 bg-white p-4 text-[1.0625rem] leading-relaxed break-words text-ink shadow-card transition-[border-color,box-shadow] duration-200 [counter-increment:step] before:inline-flex before:h-9 before:w-9 before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-sage-700 before:font-serif before:text-lg before:font-semibold before:text-white before:ring-4 before:ring-white before:content-[counter(step)] hover:border-sage-200 sm:gap-5 sm:p-5",
    stepText: "min-w-0 self-center",
    benefits: "mt-14 rounded-[1.5rem] border border-sage-200 bg-sage-50 p-5 sm:p-8",
    benefitsHeading: "font-serif text-2xl font-semibold tracking-tight text-ink",
    benefitsText: "mt-3 leading-relaxed break-words text-ink",
    attribution:
      "mt-14 rounded-[1.5rem] border border-sand-200 bg-sand-100/70 p-5 text-sm text-muted sm:p-7",
    attributionHeading: "text-base font-semibold text-ink",
    attributionText: "mt-2",
  },
  premium: {
    article: "mx-auto max-w-[80rem] min-w-0 px-4 pt-5 pb-6 sm:px-6 sm:pt-6 lg:px-8",
    header:
      "grid items-center gap-6 rounded-[1.75rem] border border-[#ebe5d6] bg-[#fdfbf6]/95 p-3 shadow-[0_2px_4px_rgb(20_59_47/0.04),0_24px_50px_-30px_rgb(20_59_47/0.45)] motion-safe:animate-enter sm:p-4 md:grid-cols-2 md:gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-12 lg:p-5",
    text: "min-w-0 px-3 pb-4 md:px-0 md:py-4 md:pr-4 lg:pr-10",
    title:
      "mt-4 font-serif text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-balance break-words text-[#143b2f] sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]",
    summary:
      "mt-4 max-w-[34rem] text-[1.0625rem] leading-relaxed break-words text-[#173229]/85 lg:text-lg",
    bodyFocus: "mt-6 border-t border-[#dcc79c]/70 pt-5",
    actions: "mt-6 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-4",
    image: "w-full min-w-0 order-first",
    imageSizes: "(min-width: 1024px) 620px, (min-width: 768px) 50vw, 100vw",
    body: "mx-auto mt-10 max-w-[72.5rem] min-w-0 sm:mt-12",
    caution:
      "relative rounded-[1.5rem] border-2 border-l-[6px] border-[#ecdcb2] border-l-[#c58a2c] bg-[linear-gradient(135deg,#fdf8ea_0%,#fbf1d9_100%)] p-5 text-[#173229] shadow-[0_14px_32px_-24px_rgb(107_85_48/0.55)] sm:px-9 sm:py-7 lg:mx-6",
    cautionHeading:
      "flex items-center gap-3.5 font-serif text-[1.75rem] leading-tight font-semibold text-[#143b2f] sm:text-[2rem]",
    cautionIcon:
      "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#c99a45] bg-[#fdf8ea] text-[#9a6b2a]",
    notice:
      "mt-3 font-serif text-[1.2rem] leading-snug font-semibold break-words text-[#143b2f] sm:text-[1.3rem]",
    cautionText: "mt-2.5 leading-relaxed break-words text-[#173229] sm:text-[1.0625rem]",
    disclaimer:
      "mt-5 border-t border-[#dcc79c]/80 pt-4 text-sm leading-relaxed break-words text-[#173229]/90",
    instructions: "mt-12 lg:mx-6",
    instructionsHeading:
      "flex items-center gap-6 font-serif text-[2.4rem] leading-tight font-semibold tracking-tight text-[#143b2f] sm:text-[2.8rem]",
    steps:
      "relative mt-6 space-y-3 [counter-reset:step] before:absolute before:top-6 before:bottom-6 before:left-[1.375rem] before:w-0.5 before:bg-[#afc1aa] sm:before:left-[1.5rem]",
    step: "relative flex items-center gap-3 [counter-increment:step] before:relative before:z-10 before:inline-flex before:h-11 before:w-11 before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-[#1f4a3a] before:font-serif before:text-xl before:font-semibold before:text-white before:shadow-[0_6px_14px_-6px_rgb(13_31_25/0.6)] before:ring-4 before:ring-[#faf6ee] before:content-[counter(step)] sm:gap-3.5 sm:before:h-12 sm:before:w-12",
    stepText:
      "min-w-0 flex-1 rounded-[1.1rem] border border-[#ebe5d6] bg-[#fdfbf6] px-5 py-3.5 text-[1.0625rem] leading-relaxed break-words text-[#173229] shadow-[0_8px_20px_-16px_rgb(20_59_47/0.45)] sm:px-7 sm:py-4",
    benefits:
      "relative isolate mt-12 overflow-hidden rounded-[1.5rem] border p-5 shadow-[0_12px_30px_-24px_rgb(20_59_47/0.45)] sm:px-9 sm:py-7",
    benefitsHeading:
      "font-serif text-[1.85rem] leading-tight font-semibold tracking-tight text-[#143b2f] sm:text-[2rem]",
    benefitsText: "mt-1.5 leading-relaxed break-words text-[#173229] sm:text-[1.0625rem]",
    attribution:
      "relative isolate mt-6 overflow-hidden rounded-[1.5rem] border border-[#e3d2ab] bg-[#fdfbf6] p-5 text-sm text-[#173229]/90 shadow-[0_12px_30px_-24px_rgb(107_85_48/0.45)] sm:px-9 sm:py-7",
    attributionHeading:
      "font-serif text-[1.6rem] leading-tight font-semibold tracking-tight text-[#143b2f] sm:text-[1.75rem]",
    attributionText: "mt-1 text-[0.9375rem]",
  },
};

/**
 * Category accents for the premium look. Everything else (structure, card, safety panel, steps,
 * attribution) is shared; an accent only tints the Benefits panel and picks its icon.
 */
export type DetailAccent = "yoga" | "breathwork" | "meditation";

const ACCENTS: Record<
  DetailAccent,
  { benefits: string; waves: readonly [string, string]; icon: ReactNode }
> = {
  yoga: {
    benefits: "border-[#d5e0cb] bg-[linear-gradient(100deg,#eef2e6_0%,#f3f4ea_55%,#e7eedf_100%)]",
    waves: ["#cbd9c2", "#b9ccb0"],
    icon: <LotusGlyph className="h-9 w-9 sm:h-10 sm:w-10" />,
  },
  breathwork: {
    benefits: "border-[#cfe0dc] bg-[linear-gradient(100deg,#eaf2f0_0%,#f1f5f0_55%,#e2ede9_100%)]",
    waves: ["#bdd8d2", "#a9cbc4"],
    icon: <BreathworkIcon className="h-8 w-8 sm:h-9 sm:w-9" />,
  },
  meditation: {
    benefits: "border-[#d3e1d6] bg-[linear-gradient(100deg,#edf2ea_0%,#f2f4ee_55%,#e4ede6_100%)]",
    waves: ["#c6d9cb", "#b2cbbb"],
    icon: <MeditationIcon className="h-8 w-8 sm:h-9 sm:w-9" />,
  },
};

/** Premium panels: a round icon, a thin vertical divider, then the heading and text. */
function IconRow({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-start gap-4 sm:items-center sm:gap-7">
      <span
        aria-hidden="true"
        className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#e6dcc4] bg-[#fdfbf6] text-[#b0812f] shadow-[0_6px_16px_-10px_rgb(107_85_48/0.5)] sm:h-[4.5rem] sm:w-[4.5rem]"
      >
        {icon}
      </span>
      <span aria-hidden="true" className="hidden w-px self-stretch bg-[#c99a45]/55 sm:block" />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

type PracticeDetailLayoutProps = {
  practice: Practice;
  /**
   * Slot for the practice's actions (Favorites / Routine buttons, #15–#17). Rendered in the
   * header. Nothing is built behind it here.
   */
  actions?: ReactNode;
  /**
   * Line rendered directly under the Safety & Caution heading, before the practice's own caution
   * (#14). The detail routes always pass the owner-approved stop-on-pain line, so the section
   * always renders there, even when `caution` is null.
   */
  safetyNotice?: ReactNode;
  /**
   * Visual style only. "premium" is the Yoga details look (bridge-pose-detail-reference.png);
   * the default "standard" look is used by Breathwork and Meditation. Section order, headings,
   * and content do not depend on it.
   */
  variant?: Variant;
  /** Category tint for the premium look (Benefits panel and icon). Defaults to "yoga". */
  accent?: DetailAccent;
};

/**
 * Shared Practice Details layout for every practice type (DD-04; US-04; SDD §6.3).
 *
 * Section order is fixed and is not configurable:
 *   header (title, type, difficulty) → Safety & Caution → Instructions → Benefits → attribution.
 * Safety & Caution therefore always comes before the instructions (POLICY §3). Reads the shared
 * `Practice` type only; there are no per-type forks of this layout, only a visual variant.
 */
export function PracticeDetailLayout({
  practice,
  actions,
  safetyNotice,
  variant = "standard",
  accent = "yoga",
}: PracticeDetailLayoutProps) {
  const s = STYLES[variant];
  const a = ACCENTS[accent];
  const premium = variant === "premium";
  const { attribution } = practice;
  const hasCautionSection = practice.caution !== null || safetyNotice !== undefined;
  const illustration = instructionalIllustration(practice.slug);
  const credits = [
    { label: "Source", value: attribution.source },
    { label: "License", value: attribution.license },
    { label: "Image credit", value: attribution.imageAttribution },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));
  const hasAttributionSection = attribution.isPlaceholder || credits.length > 0;

  const benefitsContent = (
    <>
      <h2 id="practice-benefits" className={s.benefitsHeading}>
        Benefits
      </h2>
      <p className={s.benefitsText}>{practice.benefits}</p>
    </>
  );

  const attributionContent = (
    <>
      <h2 id="practice-attribution" className={s.attributionHeading}>
        Source &amp; attribution
      </h2>
      {attribution.isPlaceholder ? (
        <p className={s.attributionText}>
          This practice&apos;s text and visual were created with AI and have not yet been reviewed
          by a person.
        </p>
      ) : null}
      {credits.length > 0 ? (
        <dl className={premium ? "mt-3 space-y-1" : "mt-2 space-y-1"}>
          {credits.map((item) => (
            <div key={item.label} className="flex flex-wrap gap-x-1">
              <dt className={premium ? "font-semibold text-[#143b2f]" : "font-semibold text-ink"}>
                {item.label}:
              </dt>{" "}
              <dd className="min-w-0 break-words">{item.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </>
  );

  return (
    <article aria-labelledby="practice-title" className={s.article}>
      <header data-section="header" className={s.header}>
        <div className={s.text}>
          <div className="flex flex-wrap gap-2">
            <TypeLabel type={practice.type} />
            {practice.difficulty ? <DifficultyLabel difficulty={practice.difficulty} /> : null}
          </div>
          <h1 id="practice-title" className={s.title}>
            {practice.title}
          </h1>
          <p className={s.summary}>{practice.summary}</p>
          {practice.bodyFocus.length > 0 ? (
            <div className={s.bodyFocus}>
              <BodyFocusList values={practice.bodyFocus} size="md" />
            </div>
          ) : null}
          {actions ? (
            <div
              data-slot="practice-actions"
              className={
                premium && practice.bodyFocus.length === 0
                  ? `${s.actions} border-t border-[#dcc79c]/70 pt-6`
                  : s.actions
              }
            >
              {actions}
            </div>
          ) : null}
        </div>
        {/* After the text in reading order (the h1 comes first); shown first visually. */}
        <div className={s.image}>
          <PracticeImage practice={practice} sizes={s.imageSizes} preload variant="detail" />
        </div>
      </header>

      <div className={s.body}>
        {hasCautionSection ? (
          <section
            data-section="safety-caution"
            aria-labelledby="practice-caution"
            className={s.caution}
          >
            <h2 id="practice-caution" className={s.cautionHeading}>
              <span className={s.cautionIcon}>
                <SafetyIcon className={premium ? "h-6 w-6" : "h-5 w-5"} />
              </span>
              Safety &amp; Caution
            </h2>
            {safetyNotice !== undefined ? (
              <div data-slot="safety-notice" className={s.notice}>
                {safetyNotice}
              </div>
            ) : null}
            {practice.caution !== null ? (
              <p data-slot="practice-caution" className={s.cautionText}>
                {practice.caution}
              </p>
            ) : null}
            <p data-slot="detail-wellness-disclaimer" className={s.disclaimer}>
              {WELLNESS_DISCLAIMER}
            </p>
          </section>
        ) : null}

        <section
          data-section="instructions"
          aria-labelledby="practice-instructions"
          className={hasCautionSection ? s.instructions : premium ? "lg:mx-6" : undefined}
        >
          <h2 id="practice-instructions" className={s.instructionsHeading}>
            Instructions
            {premium ? (
              <span
                aria-hidden="true"
                className="mt-2 h-px flex-1 bg-[linear-gradient(90deg,#c99a45_0%,rgb(201_154_69/0.25)_100%)]"
              />
            ) : null}
          </h2>
          {illustration ? (
            <figure data-slot="instructional-illustration" className="mt-6 max-w-sm">
              <Image
                src={illustration.src}
                alt={illustration.alt}
                width={640}
                height={480}
                className="block aspect-[4/3] w-full rounded-2xl object-cover ring-1 ring-black/5"
              />
              <figcaption className="mt-2 text-sm text-[#173229]/80">
                Follow this illustration for the position described in the steps.
              </figcaption>
            </figure>
          ) : null}
          {/* Numbers come from a CSS counter, so each step's text stays exactly the step. */}
          <ol role="list" className={s.steps}>
            {practice.instructions.map((step, index) => (
              <li key={index} className={s.step}>
                <span className={s.stepText}>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section
          data-section="benefits"
          aria-labelledby="practice-benefits"
          className={premium ? `${s.benefits} ${a.benefits}` : s.benefits}
        >
          {premium ? (
            <>
              <BenefitWaves colors={a.waves} />
              <IconRow icon={a.icon}>{benefitsContent}</IconRow>
            </>
          ) : (
            benefitsContent
          )}
        </section>

        {hasAttributionSection ? (
          <section
            data-section="attribution"
            aria-labelledby="practice-attribution"
            className={s.attribution}
          >
            {premium ? (
              <IconRow icon={<SourceIcon />}>{attributionContent}</IconRow>
            ) : (
              attributionContent
            )}
          </section>
        ) : null}
      </div>
    </article>
  );
}
