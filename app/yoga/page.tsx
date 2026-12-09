import type { Metadata } from "next";
import { connection } from "next/server";
import { pageContainer } from "@/components/layout/page-header";
import { yogaContainer } from "@/components/practice/yoga-decor";
import { PracticeLibrary } from "@/components/practice/practice-library";
import { YogaBrowser } from "@/components/practice/yoga-browser";
import { YogaLibraryHero } from "@/components/practice/yoga-library-hero";
import { listPractices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Yoga | YogaFlow",
};

/** Yoga Library (US-01): every Yoga practice from the data-access layer, as cards. */
export default async function YogaPage() {
  // Per-request rendering for Supabase-backed routes (owner decision; ARCHITECTURE §10 item 1).
  await connection();
  const result = await listPractices("Yoga");
  const hasPractices = result.ok && result.data.length > 0;

  return (
    <div>
      <YogaLibraryHero count={result.ok ? result.data.length : null} />
      {hasPractices ? (
        // Search and filters (#12) only when there is something to search. The filter panel
        // floats over the hero's lower edge.
        <div className={`${yogaContainer} relative z-10 -mt-14 pb-10 sm:-mt-12 sm:pb-14`}>
          <YogaBrowser
            practices={result.data}
            basePath="/yoga"
            selectHint="Find your next movement."
          />
        </div>
      ) : (
        // The failure and empty states stay with the shared library body.
        <div className={`${pageContainer} py-8 sm:py-12`}>
          <PracticeLibrary type="Yoga" result={result} basePath="/yoga" />
        </div>
      )}
    </div>
  );
}
