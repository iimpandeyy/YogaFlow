"use client"; // Error boundaries must be Client Components.

import { useEffect } from "react";
import Link from "next/link";
import { focusRing } from "@/components/layout/focus-ring";
import { useFocusHeadingAfterRetry } from "@/components/states/retry-focus";

type ErrorProps = {
  error: unknown;
  retry: () => void;
};

export default function ErrorBoundary({ error, retry }: ErrorProps) {
  const markRetry = useFocusHeadingAfterRetry();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Something went wrong
      </h1>
      <p role="alert" className="mt-4 text-lg leading-relaxed text-muted">
        This page could not be loaded. Please try again.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            markRetry();
            retry();
          }}
          className={`inline-flex min-h-11 items-center rounded-full bg-sage-700 px-5 py-2.5 font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-sage-800 ${focusRing}`}
        >
          Try again
        </button>
        <Link
          href="/"
          className={`inline-flex min-h-11 items-center rounded-full border border-sage-200 bg-white px-5 py-2.5 font-semibold text-sage-800 shadow-sm transition-colors duration-150 hover:border-sage-700 hover:bg-sage-50 ${focusRing}`}
        >
          Go to Home
        </Link>
      </div>
    </div>
  );
}
