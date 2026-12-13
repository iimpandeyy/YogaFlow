import Link from "next/link";
import type { ReactNode, Ref } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { LogoMark } from "@/components/layout/icons";

type EmptyStateLink = { href: string; label: string };

type EmptyStateProps = {
  title: string;
  message?: string;
  /**
   * Optional path back to discovery, for example from an empty Favorites list (US-07). Pass a list
   * to offer several paths (for example Yoga, Breathwork, and Meditation).
   */
  action?: EmptyStateLink | readonly EmptyStateLink[];
  /** Level of the title in the page outline. Defaults to 2. */
  headingLevel?: 2 | 3;
  /**
   * Optional ref to the title. When given, the title is programmatically focusable
   * (`tabIndex={-1}`) so a caller can move focus to it, for example after the last item is removed.
   */
  headingRef?: Ref<HTMLHeadingElement>;
  /** Optional decorative icon shown in the illustration. */
  icon?: ReactNode;
};

/** Decorative illustration: soft circles and leaves around an optional icon. */
function EmptyArt({ icon }: { icon?: ReactNode }) {
  return (
    <div aria-hidden="true" className="relative mx-auto h-28 w-36 sm:scale-110">
      <svg viewBox="0 0 144 112" focusable="false" className="absolute inset-0 h-full w-full">
        <ellipse cx="72" cy="100" rx="52" ry="6" fill="#EFE6D8" />
        <circle cx="72" cy="52" r="44" fill="#E6EFE9" />
        <circle cx="114" cy="22" r="10" fill="#F2D9CC" />
        <path d="M24 96c-2-14 4-24 16-28 2 13-4 23-16 28z" fill="#3B7058" opacity="0.55" />
        <path d="M120 96c2-14-4-24-16-28-2 13 4 23 16 28z" fill="#2F6670" opacity="0.45" />
      </svg>
      <span className="absolute top-[52px] left-1/2 inline-flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl bg-white text-sage-700 shadow-card">
        {icon ?? <LogoMark className="h-8 w-8" />}
      </span>
    </div>
  );
}

const linkClass = `inline-flex min-h-11 items-center gap-2 rounded-full border border-sage-200 bg-white px-5 py-2.5 font-semibold text-sage-800 shadow-sm transition-colors duration-200 hover:border-sage-700 hover:bg-sage-50 ${focusRing}`;

/**
 * Reusable empty state for libraries and saved views (RC-09): never a blank interface.
 * Callers supply the copy.
 */
export function EmptyState({
  title,
  message,
  action,
  headingLevel = 2,
  headingRef,
  icon,
}: EmptyStateProps) {
  const Heading = `h${headingLevel}` as const;
  const links = action === undefined ? [] : Array.isArray(action) ? action : [action];
  return (
    <div
      data-state="empty"
      className="relative overflow-hidden rounded-[2rem] border border-sand-200 bg-white px-5 py-12 text-center shadow-card sm:px-10 sm:py-16 lg:py-20 motion-safe:animate-enter"
    >
      <EmptyArt icon={icon} />
      <Heading
        ref={headingRef}
        tabIndex={headingRef ? -1 : undefined}
        className="mt-6 font-serif text-2xl font-semibold break-words text-ink sm:mt-8 sm:text-3xl focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-800"
      >
        {title}
      </Heading>
      {message ? (
        <p className="mx-auto mt-3 max-w-prose leading-relaxed break-words text-muted">{message}</p>
      ) : null}
      {links.length === 1 ? (
        <Link href={links[0].href} className={`mt-6 ${linkClass}`}>
          {links[0].label}
        </Link>
      ) : null}
      {links.length > 1 ? (
        <ul role="list" className="mt-7 flex flex-wrap justify-center gap-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkClass}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
