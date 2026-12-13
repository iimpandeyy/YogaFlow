import type { ReactNode } from "react";
import { TONES, type Tone } from "@/components/practice/type-theme";

type PageHeaderProps = {
  title: string;
  /** Existing intro sentence for the page, if it has one. */
  intro?: string;
  /** Decorative icon shown beside the title. */
  icon: ReactNode;
  tone: Tone;
};

/** Shared container width for library, saved-practice, and Home content (Issue #41). */
export const pageContainer = "mx-auto w-full max-w-7xl min-w-0 px-4 sm:px-6 lg:px-8";

/**
 * Tinted page-header band used by the libraries and the Favorites and Routine pages (Issue #41).
 * The tint and the soft circles are decorative; the h1 names the page.
 */
export function PageHeader({ title, intro, icon, tone }: PageHeaderProps) {
  const theme = TONES[tone];
  return (
    <div className={`relative overflow-hidden border-b border-black/5 ${theme.band}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[6%] hidden h-72 w-72 -translate-y-1/2 rounded-full border border-black/5 bg-white/40 md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-[14%] hidden h-40 w-40 -translate-y-1/4 rounded-full bg-white/50 md:block"
      />
      <div
        className={`${pageContainer} relative py-10 sm:py-14 lg:py-16 motion-safe:animate-enter`}
      >
        <div className="flex items-center gap-4 sm:gap-5">
          <span
            className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-card sm:h-14 sm:w-14 lg:h-16 lg:w-16 ${theme.iconWrap}`}
          >
            {icon}
          </span>
          <h1 className="font-serif text-4xl font-semibold tracking-tight break-words text-ink sm:text-5xl lg:text-6xl">
            {title}
          </h1>
        </div>
        {intro ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted sm:mt-5 sm:text-xl">
            {intro}
          </p>
        ) : null}
      </div>
    </div>
  );
}
