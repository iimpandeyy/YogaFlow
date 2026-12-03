import { connection } from "next/server";
import { listPractices, type PracticeType } from "@/lib/content";

/** Visible count, for example "1 practice" or "30 practices". */
export function practiceCountLabel(count: number): string {
  return `${count} ${count === 1 ? "practice" : "practices"}`;
}

/**
 * Number of practices in one library, read through the data-access layer (Home category cards).
 *
 * Home renders this inside `<Suspense fallback={null}>`, so the page shell and every entry point
 * render at once and the count streams in when the read finishes. Best effort only: a failed read
 * renders nothing, never an error.
 */
export async function PracticeCount({ type }: { type: PracticeType }) {
  // Per-request read of Supabase-backed content (ARCHITECTURE §10 item 1). Only this streamed
  // part waits for it.
  await connection();
  let count: number;
  try {
    const result = await listPractices(type);
    if (!result.ok) return null;
    count = result.data.length;
  } catch {
    return null;
  }
  return <span className="text-sm font-medium text-muted">{practiceCountLabel(count)}</span>;
}
