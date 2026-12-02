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
export const pageContainer = "mx-auto w-full max-w-6xl min-w-0 px-4 sm:px-6 lg:px-8";

/**
 * Tinted page-header band used by the libraries and the Favorites and Routine pages (Issue #41).
 * The tint is decorative; the h1 names the page.
 */
export function PageHeader({ title, intro, icon, tone }: PageHeaderProps) {
  const theme = TONES[tone];
  return (
    <div className={`border-b border-black/5 ${theme.band}`}>
      <div className={`${pageContainer} py-10 sm:py-14 motion-safe:animate-enter`}>
        <div className="flex items-center gap-4">
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl shadow-card sm:h-14 sm:w-14 ${theme.iconWrap}`}
          >
            {icon}
          </span>
          <h1 className="font-serif text-4xl font-semibold tracking-tight break-words text-ink sm:text-5xl">
            {title}
          </h1>
        </div>
        {intro ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
        ) : null}
      </div>
    </div>
  );
}
