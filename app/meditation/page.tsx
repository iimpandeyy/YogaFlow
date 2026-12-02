import type { Metadata } from "next";
import { connection } from "next/server";
import { MeditationIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { PracticeLibrary } from "@/components/practice/practice-library";
import { TYPE_TONE } from "@/components/practice/type-theme";
import { listPractices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Meditation | YogaFlow",
};

/** Meditation Library (US-06): every Meditation practice from the data-access layer, as cards. */
export default async function MeditationPage() {
  // Per-request rendering for Supabase-backed routes (owner decision; ARCHITECTURE §10 item 1).
  await connection();
  const result = await listPractices("Meditation");

  return (
    <div>
      <PageHeader
        title="Meditation"
        intro="Read guided meditation practice descriptions."
        tone={TYPE_TONE.Meditation}
        icon={<MeditationIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        <PracticeLibrary
          type="Meditation"
          result={result}
          basePath="/meditation"
          selectHint="Select a practice to see its details."
        />
      </div>
    </div>
  );
}
