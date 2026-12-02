// @vitest-environment node
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { PracticeRow } from "@/lib/content/types";
import { readSeedRows } from "@/scripts/generate-seed";

/**
 * Checks the original practice illustrations and their alt text (Issue #40, YF-20). Reads local
 * repository files only; never connects to Supabase.
 */

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const rows: PracticeRow[] = readSeedRows();
const MAX_BYTES = 6 * 1024;
const ALT_MIGRATION = join(ROOT, "supabase", "migrations", "20261202000000_practice_image_alt.sql");

// The 12 practices that existed when the alt-text migration (Issue #40) was written. Practices
// added later carry their alt text in their own content migration.
const ALT_MIGRATION_SLUGS = [
  "mountain-pose",
  "childs-pose",
  "cat-cow",
  "downward-facing-dog",
  "warrior-ii",
  "plank-pose",
  "belly-breathing",
  "box-breathing",
  "extended-exhale-breathing",
  "breath-awareness-meditation",
  "body-scan-meditation",
  "loving-kindness-meditation",
];

// Anything that could embed text, run code, or load a remote resource inside an SVG.
const FORBIDDEN_SVG_CONTENT: [string, RegExp][] = [
  ["<script", /<script/i],
  ["<text", /<text\b/i],
  ["<image", /<image\b/i],
  ["<foreignObject", /<foreignObject/i],
  ["remote href", /(?:xlink:)?href\s*=\s*["']\s*(?:https?:|\/\/|data:)/i],
  ["remote url()", /url\(\s*["']?\s*(?:https?:|\/\/|data:)/i],
  ["@import", /@import/i],
  ["event attribute", /\son[a-z]+\s*=/i],
  ["<title>", /<title\b/i],
  ["aria-label", /aria-label/i],
];

function sqlText(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

describe("practice illustrations", () => {
  it.each(rows.map((row) => [row.slug, row] as const))(
    "%s has a small, self-contained SVG with no text, scripts, or external references",
    (_slug, row) => {
      const path = join(ROOT, "public", row.image_path);
      expect(existsSync(path), row.image_path).toBe(true);
      expect(statSync(path).size).toBeLessThanOrEqual(MAX_BYTES);

      const svg = readFileSync(path, "utf8");
      expect(svg).toMatch(/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
      expect(svg).toContain('viewBox="0 0 640 480"');
      expect(svg.trim().endsWith("</svg>")).toBe(true);
      for (const [label, pattern] of FORBIDDEN_SVG_CONTENT) {
        expect(pattern.test(svg), `${row.image_path} contains ${label}`).toBe(false);
      }
    },
  );

  it("uses a distinct illustration for every practice", () => {
    const contents = rows.map((row) => readFileSync(join(ROOT, "public", row.image_path), "utf8"));
    expect(new Set(contents).size).toBe(rows.length);
  });
});

describe("practice image alt text", () => {
  it.each(rows.map((row) => [row.slug, row] as const))(
    "%s has meaningful alt text without placeholder wording",
    (_slug, row) => {
      expect(row.image_alt.trim().length).toBeGreaterThan(20);
      expect(row.image_alt).not.toMatch(/placeholder/i);
    },
  );

  it("is applied by a content-only migration that matches the seed for the 12 original practices", () => {
    const sql = readFileSync(ALT_MIGRATION, "utf8").replaceAll("\r\n", "\n");
    const altRows = rows.filter((row) => ALT_MIGRATION_SLUGS.includes(row.slug));
    expect(altRows).toHaveLength(ALT_MIGRATION_SLUGS.length);
    for (const row of altRows) {
      expect(sql).toContain(
        `update public.practices\n  set image_alt = ${sqlText(row.image_alt)}\n  where slug = ${sqlText(row.slug)};`,
      );
    }
    const statements = sql
      .split("\n")
      .filter((line) => line.trim() !== "" && !line.trim().startsWith("--"))
      .join("\n")
      .toLowerCase();
    expect(statements.match(/update public\.practices/g)).toHaveLength(ALT_MIGRATION_SLUGS.length);
    expect(statements).not.toMatch(
      /\b(create|drop|alter|truncate|delete|insert|grant|revoke|policy)\b/,
    );
    expect(statements).not.toMatch(/is_placeholder/);
  });
});
