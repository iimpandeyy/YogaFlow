import type { ReactNode } from "react";
import { WELLNESS_DISCLAIMER } from "@/components/layout/wellness-copy";
import type { Practice } from "@/lib/content";
import { PracticeImage } from "./practice-image";
import { AiVisualLabel, BodyFocusList, DifficultyLabel, TypeLabel } from "./practice-labels";

/**
 * Decorative "info" mark beside the Safety & Caution heading. The heading text carries the
 * meaning, so the section never relies on color or the icon alone (POLICY §3; WCAG 1.4.1).
 */
function SafetyIcon() {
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
      className="h-5 w-5 shrink-0"
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="11" x2="12" y2="16" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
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
};

/**
 * Shared Practice Details layout for every practice type (DD-04; US-04; SDD §6.3).
 *
 * Section order is fixed and is not configurable:
 *   header (title, type, difficulty) → Safety & Caution → Instructions → Benefits → attribution.
 * Safety & Caution therefore always comes before the instructions (POLICY §3). Reads the shared
 * `Practice` type only; there are no per-type forks of this layout.
 */
export function PracticeDetailLayout({
  practice,
  actions,
  safetyNotice,
}: PracticeDetailLayoutProps) {
  const { attribution } = practice;
  const hasCautionSection = practice.caution !== null || safetyNotice !== undefined;
  const credits = [
    { label: "Source", value: attribution.source },
    { label: "License", value: attribution.license },
    { label: "Image credit", value: attribution.imageAttribution },
  ].filter((item): item is { label: string; value: string } => Boolean(item.value));
  const hasAttributionSection = attribution.isPlaceholder || credits.length > 0;

  return (
    <article
      aria-labelledby="practice-title"
      className="mx-auto max-w-7xl min-w-0 px-4 pt-6 pb-4 sm:px-6 sm:pt-8 lg:px-8"
    >
      <header
        data-section="header"
        className="grid items-center gap-8 motion-safe:animate-enter md:rounded-[2rem] md:border md:border-sand-200 md:bg-white md:p-6 md:shadow-card lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:p-8 xl:gap-16 xl:p-10"
      >
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2">
            <TypeLabel type={practice.type} />
            {practice.difficulty ? <DifficultyLabel difficulty={practice.difficulty} /> : null}
          </div>
          <h1
            id="practice-title"
            className="mt-4 font-serif text-4xl font-semibold tracking-tight break-words text-ink sm:text-5xl xl:text-6xl"
          >
            {practice.title}
          </h1>
          <p className="mt-4 max-w-prose text-lg leading-relaxed break-words text-muted lg:mt-5 lg:text-xl lg:leading-relaxed">
            {practice.summary}
          </p>
          {practice.bodyFocus.length > 0 ? (
            <div className="mt-6 border-t border-sand-200 pt-5">
              <BodyFocusList values={practice.bodyFocus} size="md" />
            </div>
          ) : null}
          {actions ? (
            <div
              data-slot="practice-actions"
              className="mt-6 flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:gap-x-3"
            >
              {actions}
            </div>
          ) : null}
        </div>
        {/* After the text in reading order (the h1 comes first); shown on the left from lg. */}
        <div className="w-full min-w-0 md:mx-auto md:max-w-xl lg:order-first lg:max-w-none">
          <PracticeImage
            practice={practice}
            sizes="(min-width: 1024px) 560px, (min-width: 768px) 576px, 100vw"
            preload
            variant="detail"
          />
        </div>
      </header>

      <div className="mx-auto mt-12 max-w-3xl min-w-0 sm:mt-16 lg:max-w-4xl">
        {hasCautionSection ? (
          <section
            data-section="safety-caution"
            aria-labelledby="practice-caution"
            className="rounded-[1.5rem] border-2 border-l-[6px] border-amber-200 border-l-amber-700 bg-amber-50 p-5 text-ink shadow-card sm:p-8"
          >
            <h2
              id="practice-caution"
              className="flex items-center gap-3 font-serif text-2xl font-semibold text-ink"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-amber-800 ring-1 ring-amber-200">
                <SafetyIcon />
              </span>
              Safety &amp; Caution
            </h2>
            {safetyNotice !== undefined ? (
              <div
                data-slot="safety-notice"
                className="mt-4 text-lg leading-relaxed font-semibold break-words"
              >
                {safetyNotice}
              </div>
            ) : null}
            {practice.caution !== null ? (
              <p data-slot="practice-caution" className="mt-3 leading-relaxed break-words text-ink">
                {practice.caution}
              </p>
            ) : null}
            <p
              data-slot="detail-wellness-disclaimer"
              className="mt-5 border-t border-amber-200 pt-4 text-sm leading-relaxed break-words text-ink"
            >
              {WELLNESS_DISCLAIMER}
            </p>
          </section>
        ) : null}

        <section
          data-section="instructions"
          aria-labelledby="practice-instructions"
          className={hasCautionSection ? "mt-14" : undefined}
        >
          <h2
            id="practice-instructions"
            className="font-serif text-3xl font-semibold tracking-tight text-ink sm:text-4xl"
          >
            Instructions
          </h2>
          {/* Numbers come from a CSS counter, so each step's text stays exactly the step. */}
          <ol
            role="list"
            className="relative mt-7 space-y-3 [counter-reset:step] before:absolute before:top-6 before:bottom-6 before:left-[2.125rem] before:w-px before:bg-sage-200 sm:before:left-[2.375rem]"
          >
            {practice.instructions.map((step, index) => (
              <li
                key={index}
                className="relative flex gap-4 rounded-2xl border border-sand-200 bg-white p-4 text-[1.0625rem] leading-relaxed break-words text-ink shadow-card transition-[border-color,box-shadow] duration-200 [counter-increment:step] before:inline-flex before:h-9 before:w-9 before:shrink-0 before:items-center before:justify-center before:rounded-full before:bg-sage-700 before:font-serif before:text-lg before:font-semibold before:text-white before:ring-4 before:ring-white before:content-[counter(step)] hover:border-sage-200 sm:gap-5 sm:p-5"
              >
                <span className="min-w-0 self-center">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        <section
          data-section="benefits"
          aria-labelledby="practice-benefits"
          className="mt-14 rounded-[1.5rem] border border-sage-200 bg-sage-50 p-5 sm:p-8"
        >
          <h2
            id="practice-benefits"
            className="font-serif text-2xl font-semibold tracking-tight text-ink"
          >
            Benefits
          </h2>
          <p className="mt-3 leading-relaxed break-words text-ink">{practice.benefits}</p>
        </section>

        {hasAttributionSection ? (
          <section
            data-section="attribution"
            aria-labelledby="practice-attribution"
            className="mt-14 rounded-[1.5rem] border border-sand-200 bg-sand-100/70 p-5 text-sm text-muted sm:p-7"
          >
            <h2 id="practice-attribution" className="text-base font-semibold text-ink">
              Source &amp; attribution
            </h2>
            {attribution.isPlaceholder ? (
              <p className="mt-2 flex flex-wrap items-center gap-2">
                <AiVisualLabel />
                <span>
                  This practice&apos;s text and visual were created with AI and have not yet been
                  reviewed by a person.
                </span>
              </p>
            ) : null}
            {credits.length > 0 ? (
              <dl className="mt-2 space-y-1">
                {credits.map((item) => (
                  <div key={item.label} className="flex flex-wrap gap-x-1">
                    <dt className="font-semibold text-ink">{item.label}:</dt>{" "}
                    <dd className="min-w-0 break-words">{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </section>
        ) : null}
      </div>
    </article>
  );
}
