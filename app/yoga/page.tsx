import type { Metadata } from "next";
import { connection } from "next/server";
import { YogaIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { PracticeLibrary } from "@/components/practice/practice-library";
import { YogaBrowser } from "@/components/practice/yoga-browser";
import { TYPE_TONE } from "@/components/practice/type-theme";
import { listPractices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Yoga | YogaFlow",
};

/** Yoga Library (US-01): every Yoga practice from the data-access layer, as cards. */
export default async function YogaPage() {
  // Per-request rendering for Supabase-backed routes (owner decision; ARCHITECTURE §10 item 1).
  await connection();
  const result = await listPractices("Yoga");

  return (
    <div>
      <PageHeader
        title="Yoga"
        intro="Browse a curated set of yoga poses."
        tone={TYPE_TONE.Yoga}
        icon={<YogaIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        {result.ok && result.data.length > 0 ? (
          // Search and filters (#12) only when there is something to search; the failure and
          // empty states stay with the shared library body.
          <YogaBrowser
            practices={result.data}
            basePath="/yoga"
            selectHint="Select a pose to see its details."
          />
        ) : (
          <PracticeLibrary type="Yoga" result={result} basePath="/yoga" />
        )}
      </div>
    </div>
  );
}
