import { connection } from "next/server";
import { cache } from "react";
import { listPractices, type PracticeType } from "@/lib/content";

/** Visible count, for example "1 practice" or "30 practices" ("30 Practices" in title case). */
export function practiceCountLabel(count: number, titleCase = false): string {
  const noun = count === 1 ? "practice" : "practices";
  return `${count} ${titleCase ? noun[0].toUpperCase() + noun.slice(1) : noun}`;
}

/** One read per library per request, although Home shows each count twice (hero and card). */
const countPractices = cache(async (type: PracticeType): Promise<number | null> => {
  try {
    const result = await listPractices(type);
    return result.ok ? result.data.length : null;
  } catch {
    return null;
  }
});

/**
 * Number of practices in one library, read through the data-access layer (Home category cards).
 *
 * Home renders this inside `<Suspense fallback={null}>`, so the page shell and every entry point
 * render at once and the count streams in when the read finishes. Best effort only: a failed read
 * renders nothing, never an error.
 */
export async function PracticeCount({
  type,
  className = "text-sm font-medium text-muted",
  titleCase = false,
}: {
  type: PracticeType;
  className?: string;
  titleCase?: boolean;
}) {
  // Per-request read of Supabase-backed content (ARCHITECTURE §10 item 1). Only this streamed
  // part waits for it.
  await connection();
  const count = await countPractices(type);
  if (count === null) return null;
  return <span className={className}>{practiceCountLabel(count, titleCase)}</span>;
}
