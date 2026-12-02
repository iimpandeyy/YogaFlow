import Link from "next/link";
import { focusRing } from "@/components/layout/focus-ring";
import { RetryButton } from "./retry-button";

type FailureStateProps = {
  title: string;
  message: string;
  /** Path back to discovery, for example the practice type's library. */
  action?: { href: string; label: string };
  /** Level of the title in the page outline. Defaults to 1 (the state replaces the page body). */
  headingLevel?: 1 | 2;
};

/**
 * Reusable failure state for content that could not be loaded (RC-09): never a blank interface,
 * always a retry option. Callers supply neutral copy; raw error messages are never rendered.
 */
export function FailureState({ title, message, action, headingLevel = 1 }: FailureStateProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <div data-state="failure" className="motion-safe:animate-enter">
      <Heading
        className={`font-serif font-semibold tracking-tight break-words text-ink ${
          headingLevel === 1 ? "text-4xl sm:text-5xl" : "text-2xl"
        }`}
      >
        {title}
      </Heading>
      <p
        role="alert"
        className="mt-4 max-w-prose text-base leading-relaxed break-words text-muted sm:text-lg"
      >
        {message}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <RetryButton />
        {action ? (
          <Link
            href={action.href}
            className={`inline-flex min-h-11 items-center rounded-full border border-sage-200 bg-white px-5 py-2.5 font-semibold text-sage-800 shadow-sm transition-colors duration-150 hover:border-sage-700 hover:bg-sage-50 ${focusRing}`}
          >
            {action.label}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
