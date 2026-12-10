import type { Metadata } from "next";
import { connection } from "next/server";
import { pageContainer } from "@/components/layout/page-header";
import { BreathworkBrowser } from "@/components/practice/breathwork-browser";
import { breathContainer } from "@/components/practice/breathwork-decor";
import { BreathworkLibraryHero } from "@/components/practice/breathwork-library-hero";
import { BreathworkPanels } from "@/components/practice/breathwork-panels";
import { PracticeLibrary } from "@/components/practice/practice-library";
import { listPractices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Breathwork | YogaFlow",
};

/** Breathwork Library (US-05): every Breathwork practice from the data-access layer, as cards. */
export default async function BreathworkPage() {
  // Per-request rendering for Supabase-backed routes (owner decision; ARCHITECTURE §10 item 1).
  await connection();
  const result = await listPractices("Breathwork");
  const hasPractices = result.ok && result.data.length > 0;

  return (
    <div className="bg-[#fbf8f1]">
      <BreathworkLibraryHero count={result.ok ? result.data.length : null} />
      {hasPractices ? (
        // The search panel floats over the hero's lower edge.
        <div className={`${breathContainer} relative z-10 -mt-4 pb-10 md:-mt-12 sm:pb-14`}>
          <BreathworkBrowser
            practices={result.data}
            basePath="/breathwork"
            hint="Choose a breath practice for your current state."
          />
          <BreathworkPanels />
        </div>
      ) : (
        // The failure and empty states stay with the shared library body.
        <div className={`${pageContainer} py-8 sm:py-12`}>
          <PracticeLibrary type="Breathwork" result={result} basePath="/breathwork" />
        </div>
      )}
    </div>
  );
}
