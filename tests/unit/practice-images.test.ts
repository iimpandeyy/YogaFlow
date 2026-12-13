// @vitest-environment node
import { createHash } from "node:crypto";
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { PracticeRow } from "@/lib/content/types";
import { buildUpsertSql, readSeedRows } from "@/scripts/generate-seed";
import {
  isWebp,
  parseWebpDimensions,
  WEBP_PRACTICE_TEST_MAX_BYTES,
} from "@/scripts/image-pipeline.mjs";
import { beforeContentCorrections } from "../fixtures/content-corrections";
import {
  isPracticeImageSlug,
  PRACTICE_IMAGE_COLUMNS,
  PRACTICE_IMAGE_MIGRATION,
  PRACTICE_IMAGE_SLUGS,
  PRE_WEBP_IMAGE_VALUES,
} from "../fixtures/practice-images";

/**
 * Checks the original practice illustrations and their alt text (Issue #40, YF-20). Reads local
 * repository files only; never connects to Supabase.
 *
 * A practice image is either an original SVG illustration (current rules) or, once the owner
 * applies the realistic-imagery migration (Issue #56, YF-26), a 4:3 WebP photo-style image (640 to 1280 px wide, at most 250 KB).
 */

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const rows: PracticeRow[] = readSeedRows();
const MAX_BYTES = 6 * 1024;
const ALT_MIGRATION = join(ROOT, "supabase", "migrations", "20261202000000_practice_image_alt.sql");
const BREATHWORK_MIGRATION = join(
  ROOT,
  "supabase",
  "migrations",
  "20261203000100_breathwork_library_expansion.sql",
);
// The 5 Breathwork practices added by Issue #51 (YF-24).
const NEW_BREATHWORK_SLUGS = [
  "coherent-breathing",
  "equal-breathing",
  "three-part-breath",
  "alternate-nostril-breathing",
  "humming-breath",
];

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

const SVG_PATH = /^\/images\/practices\/[a-z0-9-]+\.svg$/;
const WEBP_PATH = /^\/images\/practices\/[a-z0-9-]+\.webp$/;

describe("practice illustrations", () => {
  it("uses only an SVG or a WebP file under /images/practices", () => {
    for (const row of rows) {
      expect(SVG_PATH.test(row.image_path) || WEBP_PATH.test(row.image_path), row.image_path).toBe(
        true,
      );
    }
  });

  it.each(rows.map((row) => [row.slug, row] as const))(
    "%s has a small, self-contained SVG, or a valid 4:3 WebP within the size budget",
    (_slug, row) => {
      const path = join(ROOT, "public", row.image_path);
      expect(existsSync(path), row.image_path).toBe(true);

      if (WEBP_PATH.test(row.image_path)) {
        const bytes = readFileSync(path);
        expect(bytes.length, row.image_path).toBeLessThanOrEqual(WEBP_PRACTICE_TEST_MAX_BYTES);
        expect(isWebp(bytes), `${row.image_path} has a RIFF/WEBP header`).toBe(true);
        const dims = parseWebpDimensions(bytes);
        expect(dims, row.image_path).toBeDefined();
        const { width, height } = dims!;
        // 4:3 within 1 px, 640 to 1280 px wide (never upscaled; see scripts/image-crops.json).
        expect(Math.abs(height - (width * 3) / 4), row.image_path).toBeLessThanOrEqual(1);
        expect(width, row.image_path).toBeGreaterThanOrEqual(640);
        expect(width, row.image_path).toBeLessThanOrEqual(1280);
        return;
      }

      expect(row.image_path).toMatch(SVG_PATH);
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
    // Compare raw bytes so the check works for SVG text and binary WebP files alike.
    const contents = rows.map((row) =>
      readFileSync(join(ROOT, "public", row.image_path)).toString("base64"),
    );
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
      // The practice-image migration (Issue #56) later replaced these rows' alt text; this
      // migration still carries the SVG-era text.
      const alt = isPracticeImageSlug(row.slug)
        ? PRE_WEBP_IMAGE_VALUES[row.slug].image_alt
        : row.image_alt;
      expect(sql).toContain(
        `update public.practices\n  set image_alt = ${sqlText(alt)}\n  where slug = ${sqlText(row.slug)};`,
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

describe("Breathwork library expansion migration (Issue #51)", () => {
  const sql = readFileSync(BREATHWORK_MIGRATION, "utf8").replaceAll("\r\n", "\n");
  const newRows = rows.filter((row) => NEW_BREATHWORK_SLUGS.includes(row.slug));

  it("covers exactly the 5 new Breathwork practices in the seed", () => {
    expect(newRows.map((row) => row.slug).sort()).toEqual([...NEW_BREATHWORK_SLUGS].sort());
    for (const row of newRows) {
      expect(row.type).toBe("Breathwork");
      expect(row.is_placeholder).toBe(true);
    }
  });

  it("inserts exactly those 5 slugs with values identical to the seed rows", () => {
    // Everything after the header comment is the same upsert that seed.sql uses for these rows,
    // except the image columns, which the practice-image migration (Issue #56) later moved to WebP,
    // and the text that the content-corrections migration later changed.
    const expectedRows = newRows
      .map(beforeContentCorrections)
      .map((row) =>
        isPracticeImageSlug(row.slug) ? { ...row, ...PRE_WEBP_IMAGE_VALUES[row.slug] } : row,
      );
    expect(sql.slice(sql.indexOf("begin;"))).toBe(
      `begin;\n\n${buildUpsertSql(expectedRows)}\n\ncommit;\n`,
    );

    const inserted = [...sql.matchAll(/\n {2}\(\n {4}'([a-z0-9-]+)',/g)].map((match) => match[1]);
    expect(inserted.sort()).toEqual([...NEW_BREATHWORK_SLUGS].sort());
  });

  it("is content-only: one upsert into public.practices and no DDL, grant, RLS, or delete", () => {
    const statements = sql
      .split("\n")
      .filter((line) => line.trim() !== "" && !line.trim().startsWith("--"))
      .join("\n")
      // Ignore the quoted practice text itself; only the SQL keywords matter here.
      .replace(/'(?:[^']|'')*'/g, "''")
      .toLowerCase();
    expect(statements.match(/insert into public\.practices/g)).toHaveLength(1);
    expect(statements).toContain("on conflict (slug) do update set");
    expect(statements.trim().startsWith("begin;")).toBe(true);
    expect(statements.trim().endsWith("commit;")).toBe(true);
    expect(statements).not.toMatch(
      /\b(create|drop|alter|truncate|delete|grant|revoke|policy|security|storage|auth)\b/,
    );
    expect(statements).not.toMatch(/\bupdate public\./);
  });
});

describe("practice images migration (Issue #56)", () => {
  const sql = readFileSync(
    join(ROOT, "supabase", "migrations", PRACTICE_IMAGE_MIGRATION),
    "utf8",
  ).replaceAll("\r\n", "\n");
  const imageRows = rows.filter((row) => isPracticeImageSlug(row.slug));
  const record = JSON.parse(readFileSync(join(ROOT, "docs", "image-provenance.json"), "utf8"));

  it("is marked as proposed and not applied", () => {
    expect(sql).toMatch(/PROPOSED\. NOT APPLIED\./);
  });

  it("covers all 41 practices, each now on its own full-frame 4:3 WebP", () => {
    expect(imageRows.map((row) => row.slug).sort()).toEqual([...PRACTICE_IMAGE_SLUGS].sort());
    for (const row of imageRows) {
      expect(row.image_path).toBe(`/images/practices/${row.slug}.webp`);
      expect(row.image_attribution).toBe(
        "AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)",
      );
      expect(row.image_alt).toMatch(/^AI-generated image /);
      // Still unreviewed AI content.
      expect(row.is_placeholder).toBe(true);
      // The original SVG stays in the repository as a fallback.
      if (!isPracticeImageSlug(row.slug)) throw new Error(`not a practice-image slug: ${row.slug}`);
      const svgPath = PRE_WEBP_IMAGE_VALUES[row.slug].image_path;
      expect(existsSync(join(ROOT, "public", svgPath)), svgPath).toBe(true);
      // The provenance record shows the whole source frame was kept (no crop).
      const asset = record.assets.find((entry: { name: string }) => entry.name === row.slug);
      expect(asset, row.slug).toBeDefined();
      expect(asset.crop).toEqual({
        x: 0,
        y: 0,
        width: asset.source_width,
        height: asset.source_height,
      });
      const bytes = readFileSync(join(ROOT, "public", row.image_path));
      expect(bytes.length).toBe(asset.bytes);
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(asset.sha256);
    }
  });

  it("sets image_path, image_alt, and image_attribution to the seed values for every row", () => {
    for (const row of imageRows) {
      expect(sql).toContain(
        `update public.practices\n  set image_path = ${sqlText(row.image_path)},\n      image_alt = ${sqlText(row.image_alt)},\n      image_attribution = ${sqlText(row.image_attribution ?? "")}\n  where slug = ${sqlText(row.slug)};`,
      );
    }
  });

  it("is content-only: 41 updates of the image columns in one transaction, nothing else", () => {
    const statements = sql
      .split("\n")
      .filter((line) => line.trim() !== "" && !line.trim().startsWith("--"))
      .join("\n")
      // Ignore the quoted values; only the SQL keywords and column names matter here.
      .replace(/'(?:[^']|'')*'/g, "''")
      .toLowerCase();
    expect(statements.startsWith("begin;")).toBe(true);
    expect(statements.endsWith("commit;")).toBe(true);
    expect(statements.match(/update public\.practices/g)).toHaveLength(PRACTICE_IMAGE_SLUGS.length);
    const assigned = [...statements.matchAll(/\b([a-z_]+) = ''/g)].map((match) => match[1]);
    expect(new Set(assigned)).toEqual(new Set([...PRACTICE_IMAGE_COLUMNS, "slug"]));
    expect(statements).not.toMatch(
      /\b(create|drop|alter|truncate|delete|insert|grant|revoke|policy|security|storage|auth)\b/,
    );
    expect(statements).not.toMatch(/is_placeholder/);
  });
});

type HeroRecord = {
  name: string;
  kind: string;
  output: string;
  width: number;
  height: number;
  bytes: number;
  sha256: string;
};

describe("Home hero images (Issue #57)", () => {
  const record = JSON.parse(readFileSync(join(ROOT, "docs", "image-provenance.json"), "utf8"));
  const heroes = (record.assets as HeroRecord[]).filter((asset) => asset.kind === "hero");

  it("records both hero crops", () => {
    expect(heroes.map((asset) => asset.name).sort()).toEqual([
      "home-hero-desktop",
      "home-hero-mobile",
    ]);
  });

  it.each(heroes.map((asset) => [asset.name, asset] as const))(
    "%s is a WebP within 300 KB whose size and hash match the provenance record",
    (_name, asset) => {
      const bytes = readFileSync(join(ROOT, asset.output));
      expect(isWebp(bytes)).toBe(true);
      expect(bytes.length).toBeLessThanOrEqual(300 * 1024);
      expect(bytes.length).toBe(asset.bytes);
      expect(parseWebpDimensions(bytes)).toEqual({ width: asset.width, height: asset.height });
      expect(createHash("sha256").update(bytes).digest("hex")).toBe(asset.sha256);
    },
  );
});
