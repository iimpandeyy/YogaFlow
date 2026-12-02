import type { Metadata } from "next";
import { HeartIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { FavoritesView, type FavoritesContent } from "@/components/favorites/favorites-view";
import { listPractices, PRACTICE_TYPES, type Practice } from "@/lib/content";

export const metadata: Metadata = {
  title: "Favorites | YogaFlow",
};

// Supabase-backed: render per request, never at build (ARCHITECTURE §10 item 1).
export const dynamic = "force-dynamic";

/**
 * Loads every practice through the data-access layer so the browser can resolve its saved slugs
 * (ARCHITECTURE Flow 2). Favorites themselves stay in the browser and never reach the server.
 */
async function loadFavoritesContent(): Promise<FavoritesContent> {
  const results = await Promise.all(PRACTICE_TYPES.map((type) => listPractices(type)));
  const practices: Practice[] = [];
  for (const result of results) {
    if (!result.ok) {
      console.error(`Favorites content failed: ${result.error.kind}: ${result.error.message}`);
      return { ok: false };
    }
    practices.push(...result.data);
  }
  return { ok: true, practices };
}

export default async function FavoritesPage() {
  const content = await loadFavoritesContent();
  return (
    <div>
      <PageHeader
        title="Favorites"
        tone="sand"
        icon={<HeartIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        <FavoritesView content={content} />
      </div>
    </div>
  );
}
