/**
 * Generates `supabase/seed.sql` from `supabase/seed/practices.json` (Issue #8).
 *
 * Library size: owner decision 2026-12-03 amends Plan §1.4 D4 (6 Yoga, 3 Breathwork, 3 Meditation)
 * to a curated library of 30 Yoga, 8 Breathwork, and 3 Meditation practices (Issues #50, #51).
 * DD-02 still applies: curated content with one consistent schema.
 *
 * Run with `npm run seed:generate`. The JSON file is the single editable source of the seed
 * content; a unit test fails if `seed.sql` is out of date. This script only writes a local file.
 * It never connects to Supabase. Only the project owner applies `seed.sql` (docs/SUPABASE_SETUP.md).
 */
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import type { PracticeRow } from "../lib/content/types";

export const SEED_JSON_PATH = fileURLToPath(
  new URL("../supabase/seed/practices.json", import.meta.url),
);
export const SEED_SQL_PATH = fileURLToPath(new URL("../supabase/seed.sql", import.meta.url));

const COLUMNS: (keyof PracticeRow)[] = [
  "slug",
  "title",
  "type",
  "difficulty",
  "body_focus",
  "summary",
  "instructions",
  "benefits",
  "caution",
  "image_path",
  "image_alt",
  "source",
  "license",
  "image_attribution",
  "is_placeholder",
];

function sqlText(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

function sqlValue(value: unknown): string {
  if (value === null) return "null";
  if (typeof value === "boolean") return value ? "true" : "false";
  if (typeof value === "string") return sqlText(value);
  if (Array.isArray(value)) {
    if (value.length === 0) return "'{}'::text[]";
    return `array[\n      ${value.map((item) => sqlText(String(item))).join(",\n      ")}\n    ]::text[]`;
  }
  throw new Error(`Unsupported seed value: ${JSON.stringify(value)}`);
}

/**
 * `update public.practices set … where slug = …;` statements that set only the given columns.
 * Content-correction migrations (for example
 * supabase/migrations/20261213000000_content_corrections.sql) embed exactly this text, so their
 * values and escaping match the seed.
 */
export function buildUpdateSql(changes: { slug: string; values: Partial<PracticeRow> }[]): string {
  return changes
    .map(({ slug, values }) => {
      const sets = Object.entries(values)
        .map(([column, value]) => `${column} = ${sqlValue(value)}`)
        .join(",\n    ");
      return `update public.practices\n  set ${sets}\n  where slug = ${sqlText(slug)};`;
    })
    .join("\n\n");
}

export function readSeedRows(path: string = SEED_JSON_PATH): PracticeRow[] {
  return JSON.parse(readFileSync(path, "utf8")) as PracticeRow[];
}

/**
 * The `insert … on conflict (slug) do update` statement for the given rows. Content migrations
 * (for example supabase/migrations/20261203000000_yoga_library_expansion.sql) embed exactly this
 * text for their rows, so their values and escaping match the seed.
 */
export function buildUpsertSql(rows: PracticeRow[]): string {
  const values = rows
    .map((row) => `  (\n    ${COLUMNS.map((column) => sqlValue(row[column])).join(",\n    ")}\n  )`)
    .join(",\n");
  const updates = COLUMNS.filter((column) => column !== "slug")
    .map((column) => `  ${column} = excluded.${column}`)
    .join(",\n");

  return [
    `insert into public.practices (\n  ${COLUMNS.join(",\n  ")}\n)`,
    "values",
    `${values}`,
    "on conflict (slug) do update set",
    `${updates};`,
  ].join("\n");
}

export function buildSeedSql(rows: PracticeRow[]): string {
  return [
    "-- YogaFlow seed practice content (Issue #8, YF-03; owner decision 2026-12-03 amends Plan §1.4 D4:",
    "-- 30 Yoga, 8 Breathwork, 3 Meditation).",
    "-- GENERATED from supabase/seed/practices.json by `npm run seed:generate`. Do not edit by hand.",
    "--",
    "-- Applied ONLY by the project owner, after review, in the Supabase SQL Editor, after the",
    "-- migration in supabase/migrations/. See docs/SUPABASE_SETUP.md. Safe to re-run (upsert by slug).",
    "-- All text is AI-written draft content and stays is_placeholder = true until a human reviews it.",
    "",
    "begin;",
    "",
    buildUpsertSql(rows),
    "",
    "commit;",
    "",
  ].join("\n");
}

const isMain =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  writeFileSync(SEED_SQL_PATH, buildSeedSql(readSeedRows()), "utf8");
  console.log("Wrote supabase/seed.sql");
}
