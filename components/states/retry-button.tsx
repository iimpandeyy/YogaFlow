"use client";

import { useRouter } from "next/navigation";
import { focusRing } from "@/components/layout/focus-ring";

type RetryButtonProps = {
  /** Visible button text. Defaults to "Try again". */
  label?: string;
};

/**
 * Asks the server to render the current route again (for example after a failed content read).
 * Dynamic routes re-run their data-access calls on refresh.
 */
export function RetryButton({ label = "Try again" }: RetryButtonProps) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => router.refresh()}
      className={`inline-flex min-h-11 items-center rounded-full bg-sage-700 px-5 py-2.5 font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-sage-800 ${focusRing}`}
    >
      {label}
    </button>
  );
}
