import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowLeftIcon } from "@/components/layout/icons";
import { SAFETY_STOP_NOTICE } from "@/components/layout/wellness-copy";
import { FailureState } from "@/components/states/failure-state";
import { LoadingState } from "@/components/states/loading-state";
import { getPracticeBySlug, type PracticeResult, type PracticeType } from "@/lib/content";
import { PracticeActions } from "./practice-actions";
import { PracticeDetailLayout } from "./practice-detail-layout";
import { YogaDetailBackdrop } from "./yoga-detail-decor";

/**
 * Shared Practice Details route logic for `/yoga/[slug]`, `/breathwork/[slug]`, and
 * `/meditation/[slug]` (US-04; DD-04; Issue #13). Server-side only.
 *
 * - The route's practice type is fixed by its folder. A slug that exists under another type is
 *   treated as not found, so a practice is only ever shown under its own library.
 * - The pages export `dynamic = "force-dynamic"` (ARCHITECTURE §10 item 1, owner decision).
 * - User-facing copy is chosen from `reason` / `error.kind` only; `error.message` is logged on the
 *   server and never rendered.
 */

/** Library each practice type belongs to (labels per RC-10 / POLICY §5). */
export const PRACTICE_LIBRARIES: Record<PracticeType, { href: string; label: string }> = {
  Yoga: { href: "/yoga", label: "Yoga" },
  Breathwork: { href: "/breathwork", label: "Breathwork" },
  Meditation: { href: "/meditation", label: "Meditation" },
};

export type PracticeDetailsParams = { params: Promise<{ slug: string }> };

/**
 * Mirrors the `practices_slug_format` database constraint. A slug outside this shape can never
 * exist, so it is not found without a content read.
 */
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Loads one practice for a route of the given type. Deduplicated per request, so the page and
 * `generateMetadata` share a single content read.
 */
const loadPractice = cache(async (type: PracticeType, slug: string): Promise<PracticeResult> => {
  if (!SLUG_PATTERN.test(slug)) return { ok: false, reason: "not-found" };
  const result = await getPracticeBySlug(slug);
  if (result.ok && result.data.type !== type) return { ok: false, reason: "not-found" };
  return result;
});

function libraryLinkLabel(type: PracticeType): string {
  return `Back to ${PRACTICE_LIBRARIES[type].label}`;
}

export async function generatePracticeMetadata(
  type: PracticeType,
  { params }: PracticeDetailsParams,
): Promise<Metadata> {
  const { slug } = await params;
  const result = await loadPractice(type, slug);
  if (result.ok) return { title: `${result.data.title} | YogaFlow` };
  if (result.reason === "not-found") return { title: "Practice not found | YogaFlow" };
  return { title: "Practice could not be loaded | YogaFlow", robots: { index: false } };
}

function BackToLibraryLink({ type, premium = false }: { type: PracticeType; premium?: boolean }) {
  const look = premium
    ? "border-[#e6dfcf] bg-[#fdfbf6] text-[#143b2f] shadow-[0_6px_16px_-10px_rgb(20_59_47/0.4)] hover:border-[#275743] hover:bg-white"
    : "border-sand-200 bg-white text-sage-800 shadow-sm hover:border-sage-700 hover:bg-sage-50";
  return (
    <Link
      href={PRACTICE_LIBRARIES[type].href}
      className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 ${look} ${focusRing}`}
    >
      <ArrowLeftIcon className="h-4 w-4" />
      {libraryLinkLabel(type)}
    </Link>
  );
}

/** Renders the Practice Details page body, or calls `notFound()` for an unknown slug. */
export async function renderPracticeDetailsPage(
  type: PracticeType,
  { params }: PracticeDetailsParams,
) {
  const { slug } = await params;
  const result = await loadPractice(type, slug);

  if (!result.ok && result.reason === "not-found") notFound();

  if (!result.ok) {
    console.error(
      `Practice details (${type}) failed: ${result.error.kind}: ${result.error.message}`,
    );
    return (
      <div className="mx-auto max-w-3xl min-w-0 px-4 py-10 sm:px-6 sm:py-14">
        <FailureState
          title="This practice could not be loaded"
          message="Something went wrong while loading this practice. Please try again."
          action={{ href: PRACTICE_LIBRARIES[type].href, label: libraryLinkLabel(type) }}
        />
      </div>
    );
  }

  // Yoga details use the reference-matched "premium" look (bridge-pose-detail-reference.png);
  // Breathwork and Meditation keep the standard look. Content and section order are the same.
  if (type === "Yoga") {
    return (
      <div className="relative isolate bg-[#faf6ee]">
        <YogaDetailBackdrop />
        <div className="mx-auto max-w-[80rem] min-w-0 px-4 pt-6 sm:px-6 sm:pt-7 lg:px-8">
          <BackToLibraryLink type={type} premium />
        </div>
        <PracticeDetailLayout
          practice={result.data}
          safetyNotice={<p>{SAFETY_STOP_NOTICE}</p>}
          actions={<PracticeActions practice={result.data} tone="forest" />}
          variant="premium"
        />
      </div>
    );
  }

  return (
    <>
      <div className="mx-auto max-w-7xl min-w-0 px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <BackToLibraryLink type={type} />
      </div>
      {/* actions: Favorites (#16) and Routine (#17), inside PracticeActions. */}
      <PracticeDetailLayout
        practice={result.data}
        safetyNotice={<p>{SAFETY_STOP_NOTICE}</p>}
        actions={<PracticeActions practice={result.data} />}
      />
    </>
  );
}

/** Not-found body for a practice type's detail routes, with a path back to its library. */
export function PracticeNotFound({ type }: { type: PracticeType }) {
  return (
    <div data-state="not-found" className="mx-auto max-w-3xl min-w-0 px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Practice not found
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        We couldn&rsquo;t find this {PRACTICE_LIBRARIES[type].label} practice.
      </p>
      <Link
        href={PRACTICE_LIBRARIES[type].href}
        className={`mt-8 inline-flex min-h-11 items-center rounded-full bg-sage-700 px-5 py-2.5 font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-sage-800 ${focusRing}`}
      >
        {libraryLinkLabel(type)}
      </Link>
    </div>
  );
}

/** Loading body for the detail routes (RC-09). */
export function PracticeDetailsLoading() {
  return (
    <div className="mx-auto max-w-7xl min-w-0 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <LoadingState label="Loading practice" variant="detail" />
    </div>
  );
}
