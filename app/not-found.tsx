import type { Metadata } from "next";
import Link from "next/link";
import { focusRing } from "@/components/layout/focus-ring";

export const metadata: Metadata = {
  title: "Page not found | YogaFlow",
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted">
        We couldn&rsquo;t find the page you were looking for.
      </p>
      <Link
        href="/"
        className={`mt-8 inline-flex min-h-11 items-center rounded-full bg-sage-700 px-5 py-2.5 font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-sage-800 ${focusRing}`}
      >
        Go to Home
      </Link>
    </div>
  );
}
