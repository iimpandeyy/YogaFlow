import type { Metadata } from "next";
import { connection } from "next/server";
import { pageContainer } from "@/components/layout/page-header";
import { breathContainer } from "@/components/practice/breathwork-decor";
import { MeditationBrowser } from "@/components/practice/meditation-browser";
import { MeditationLibraryHero } from "@/components/practice/meditation-library-hero";
import { MeditationPanels } from "@/components/practice/meditation-panels";
import { PracticeLibrary } from "@/components/practice/practice-library";
import { listPractices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meditation | YogaFlow",
};

/** Meditation Library (US-06): every Meditation practice from the data-access layer, as cards. */
export default async function MeditationPage() {
  // Per-request rendering for Supabase-backed routes (owner decision; ARCHITECTURE §10 item 1).
  await connection();
  const result = await listPractices("Meditation");
  const hasPractices = result.ok && result.data.length > 0;

  return (
    <div className="bg-[#fbf8f1]">
      <MeditationLibraryHero count={result.ok ? result.data.length : null} />
      {hasPractices ? (
        // The search panel floats over the hero's lower edge.
        <div className={`${breathContainer} relative z-10 -mt-4 pb-10 sm:pb-14 md:-mt-12`}>
          <MeditationBrowser
            practices={result.data}
            basePath="/meditation"
            hint="Choose a meditation practice for your current state."
          />
          <MeditationPanels />
        </div>
      ) : (
        // The failure and empty states stay with the shared library body.
        <div className={`${pageContainer} py-8 sm:py-12`}>
          <PracticeLibrary type="Meditation" result={result} basePath="/meditation" />
        </div>
      )}
    </div>
  );
}
