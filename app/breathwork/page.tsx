import type { Metadata } from "next";
import { connection } from "next/server";
import { BreathworkIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { PracticeLibrary } from "@/components/practice/practice-library";
import { TYPE_TONE } from "@/components/practice/type-theme";
import { listPractices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Breathwork | YogaFlow",
};

/** Breathwork Library (US-05): every Breathwork practice from the data-access layer, as cards. */
export default async function BreathworkPage() {
  // Per-request rendering for Supabase-backed routes (owner decision; ARCHITECTURE §10 item 1).
  await connection();
  const result = await listPractices("Breathwork");

  return (
    <div>
      <PageHeader
        title="Breathwork"
        intro="Explore beginner-friendly breathing exercises."
        tone={TYPE_TONE.Breathwork}
        icon={<BreathworkIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        <PracticeLibrary
          type="Breathwork"
          result={result}
          basePath="/breathwork"
          selectHint="Select an exercise to see its instructions."
        />
      </div>
    </div>
  );
}
