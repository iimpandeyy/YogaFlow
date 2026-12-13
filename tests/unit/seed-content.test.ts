// @vitest-environment node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { mapPracticeRow } from "@/lib/content/mapping";
import {
  BODY_FOCUS_VALUES,
  DIFFICULTY_LEVELS,
  PRACTICE_TYPES,
  type PracticeRow,
} from "@/lib/content/types";
import {
  buildSeedSql,
  buildUpdateSql,
  buildUpsertSql,
  readSeedRows,
  SEED_SQL_PATH,
} from "@/scripts/generate-seed";
import {
  beforeContentCorrections,
  CONTENT_CORRECTIONS_MIGRATION,
  CONTENT_CORRECTIONS_ROLLBACK,
  PRE_CORRECTION_VALUES,
} from "../fixtures/content-corrections";
import { isPracticeImageSlug, PRE_WEBP_IMAGE_VALUES } from "../fixtures/practice-images";

/**
 * Validates the seed content (Issue #8) from its single source, supabase/seed/practices.json, and
 * checks that supabase/seed.sql and the migration stay consistent with it. Reads local files only.
 */

const ROOT = fileURLToPath(new URL("../../", import.meta.url));
const rows: PracticeRow[] = readSeedRows();

const MIGRATIONS_DIR = join(ROOT, "supabase", "migrations");
const migrationFiles = readdirSync(MIGRATIONS_DIR).filter((name) => name.endsWith(".sql"));
const migrationSql = migrationFiles
  .map((name) => readFileSync(join(MIGRATIONS_DIR, name), "utf8"))
  .join("\n");

// Medical-claim wording that must never appear in seed content (RC-01; POLICY §2).
const BANNED_WORDING = [
  /\bdiagnos\w*/i,
  /\btreat(s|ed|ing|ment|ments)?\b/i,
  /\bcur(e|es|ed|ing|ative)\b/i,
  /\bprevent\w*/i,
  /\bheal(s|ed|ing)?\b/i,
  /\btherap\w*/i,
  /\bremed(y|ies|ial)\b/i,
  /\bmedic(al|ine|ation)\w*/i,
  /\bdisease\w*/i,
  /\bdisorder\w*/i,
  /\banxiety\b/i,
  /\bdepression\b/i,
  /\binsomnia\b/i,
  /\bblood pressure\b/i,
  /\brehab\w*/i,
];

function allText(row: PracticeRow): string[] {
  return [
    row.title,
    row.summary,
    row.benefits,
    row.caution ?? "",
    row.image_alt,
    ...row.instructions,
  ];
}

describe("seed content", () => {
  it("contains exactly 30 Yoga, 8 Breathwork, and 3 Meditation practices (owner decision 2026-12-03)", () => {
    const counts = Object.fromEntries(
      PRACTICE_TYPES.map((type) => [type, rows.filter((row) => row.type === type).length]),
    );
    expect(counts).toEqual({ Yoga: 30, Breathwork: 8, Meditation: 3 });
    expect(rows).toHaveLength(41);
  });

  it("uses unique, URL-safe slugs", () => {
    const slugs = rows.map((row) => row.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it.each(rows.map((row) => [row.slug, row] as const))(
    "%s satisfies the content contract",
    (_slug, row) => {
      // The same runtime validation the data-access layer applies to Supabase rows.
      expect(mapPracticeRow(row)).not.toBeNull();

      expect(PRACTICE_TYPES).toContain(row.type);
      if (row.difficulty !== null) expect(DIFFICULTY_LEVELS).toContain(row.difficulty);
      for (const focus of row.body_focus) expect(BODY_FOCUS_VALUES).toContain(focus);
      expect(new Set(row.body_focus).size).toBe(row.body_focus.length);

      if (row.type === "Yoga") {
        expect(row.difficulty).not.toBeNull();
        expect(row.body_focus.length).toBeGreaterThan(0);
      }

      expect(row.title.trim()).not.toBe("");
      expect(row.summary.trim()).not.toBe("");
      expect(row.benefits.trim()).not.toBe("");
      expect(row.instructions.length).toBeGreaterThanOrEqual(3);
      for (const step of row.instructions) expect(step.trim()).not.toBe("");
      expect(row.image_alt.trim()).not.toBe("");

      // Every seed practice is relevant to beginners, so each carries caution text that tells
      // users to stop (POLICY §3).
      expect(row.caution).toBeTruthy();
      expect(row.caution).toMatch(/\bstop\b/i);

      // AI-written, unreviewed draft content: placeholder until a human reviews it.
      expect(row.is_placeholder).toBe(true);
      expect(row.source).toBeTruthy();
      expect(row.license).toBeTruthy();
      expect(row.image_attribution).toBeTruthy();
    },
  );

  it("references an existing static image in the repository for every practice", () => {
    for (const row of rows) {
      // SVG illustrations today; WebP images once the owner applies the YF-26 migration (#56).
      expect(row.image_path).toMatch(/^\/images\/practices\/[a-z0-9-]+\.(svg|webp)$/);
      expect(existsSync(join(ROOT, "public", row.image_path)), row.image_path).toBe(true);
    }
  });

  it("uses no diagnose/treat/cure/prevent or other medical-claim wording", () => {
    const hits: string[] = [];
    for (const row of rows) {
      for (const text of allText(row)) {
        for (const pattern of BANNED_WORDING) {
          if (pattern.test(text)) hits.push(`${row.slug}: ${pattern} in "${text}"`);
        }
      }
    }
    expect(hits).toEqual([]);
  });
});

describe("seed.sql", () => {
  it("is up to date with supabase/seed/practices.json (run `npm run seed:generate`)", () => {
    const committed = readFileSync(SEED_SQL_PATH, "utf8").replaceAll("\r\n", "\n");
    expect(committed).toBe(buildSeedSql(rows));
  });

  it("inserts into public.practices only and contains no destructive or privilege statements", () => {
    const sql = readFileSync(SEED_SQL_PATH, "utf8").toLowerCase();
    expect(sql).toContain("insert into public.practices");
    expect(sql).not.toMatch(/\b(drop|truncate|delete|grant|revoke|alter)\b/);
  });
});

describe("migration", () => {
  it("exists as a versioned SQL file", () => {
    expect(migrationFiles.some((name) => /^\d{14}_practice_content\.sql$/.test(name))).toBe(true);
  });

  it("enforces the same vocabularies as the TypeScript types", () => {
    const quoted = (values: readonly string[]) => values.map((value) => `'${value}'`).join(", ");
    expect(migrationSql).toContain(`type in (${quoted(PRACTICE_TYPES)})`);
    expect(migrationSql).toContain(`difficulty in (${quoted(DIFFICULTY_LEVELS)})`);
    expect(migrationSql).toContain(`body_focus <@ array[${quoted(BODY_FOCUS_VALUES)}]::text[]`);
  });

  it("enables RLS with a SELECT-only public policy and no write policies or grants", () => {
    const sql = migrationSql.toLowerCase();
    expect(sql).toContain("alter table public.practices enable row level security");
    expect(sql).toMatch(
      /create policy[^;]*on public\.practices\s+for select\s+to anon, authenticated/,
    );
    expect(sql).not.toMatch(/for\s+(insert|update|delete|all)\b/);
    expect(sql).toContain("revoke all on table public.practices from anon, authenticated");
    expect(sql).toMatch(/grant select on table public\.practices to anon, authenticated;/);
    expect(sql).not.toMatch(/grant\s+(insert|update|delete|all|truncate)/);
  });

  it("constrains the array columns: one-dimensional, no blank steps, no duplicate body focus", () => {
    const sql = migrationSql.toLowerCase();
    expect(sql).toContain("check (array_ndims(body_focus) = 1 or cardinality(body_focus) = 0)");
    expect(sql).toContain("check (array_ndims(instructions) = 1 or cardinality(instructions) = 0)");
    expect(sql).toContain("check (public.practices_text_array_is_distinct(body_focus))");
    expect(sql).toContain("check (public.practices_text_array_has_no_blanks(instructions))");
    // The helper functions are not callable through the public API.
    for (const fn of ["practices_text_array_is_distinct", "practices_text_array_has_no_blanks"]) {
      expect(sql).toMatch(
        new RegExp(
          `revoke execute on function public\\.${fn}\\(text\\[\\]\\)\\s+from public, anon, authenticated;`,
        ),
      );
    }
  });

  it("uses no Supabase Storage or Authentication objects", () => {
    expect(migrationSql.toLowerCase()).not.toMatch(/\b(storage|auth)\.[a-z_]+/);
  });
});

describe("Yoga Library expansion migration (Issue #50)", () => {
  const NEW_YOGA_SLUGS = [
    "warrior-i",
    "triangle-pose",
    "extended-side-angle",
    "tree-pose",
    "chair-pose",
    "high-lunge",
    "low-lunge",
    "garland-pose",
    "half-split",
    "gate-pose",
    "puppy-pose",
    "cobra-pose",
    "sphinx-pose",
    "locust-pose",
    "bridge-pose",
    "staff-pose",
    "easy-pose",
    "butterfly-pose",
    "seated-forward-fold",
    "supine-twist",
    "figure-four-stretch",
    "happy-baby",
    "reclined-bound-angle",
    "legs-up-the-wall",
  ];
  const sql = readFileSync(
    join(MIGRATIONS_DIR, "20261203000000_yoga_library_expansion.sql"),
    "utf8",
  ).replaceAll("\r\n", "\n");
  const statements = sql
    .split("\n")
    .filter((line) => !line.trim().startsWith("--"))
    .join("\n")
    .trim();
  const newRows = rows.filter((row) => NEW_YOGA_SLUGS.includes(row.slug));

  it("covers exactly the 24 new Yoga practices, all placeholder drafts", () => {
    expect(new Set(NEW_YOGA_SLUGS).size).toBe(24);
    expect(newRows.map((row) => row.slug).sort()).toEqual([...NEW_YOGA_SLUGS].sort());
    for (const row of newRows) {
      expect(row.type).toBe("Yoga");
      expect(row.is_placeholder).toBe(true);
    }
    const slugsInSql = [...statements.matchAll(/^ {2}\(\n {4}'([a-z0-9-]+)',/gm)].map((m) => m[1]);
    expect(slugsInSql.sort()).toEqual([...NEW_YOGA_SLUGS].sort());
  });

  it("inserts values identical to the seed rows and nothing else, in one transaction", () => {
    // tree-pose's image columns were later moved to its WebP image by the practice-image migration
    // (Issue #56), and some text by the content-corrections migration; this migration still
    // carries the earlier values.
    const expectedRows = newRows
      .map(beforeContentCorrections)
      .map((row) =>
        isPracticeImageSlug(row.slug) ? { ...row, ...PRE_WEBP_IMAGE_VALUES[row.slug] } : row,
      );
    expect(statements).toBe(`begin;\n\n${buildUpsertSql(expectedRows)}\n\ncommit;`);
  });

  it("contains no DDL, grants, RLS, or delete statements", () => {
    const lower = statements.toLowerCase();
    expect(lower.match(/insert into public\.practices/g)).toHaveLength(1);
    expect(lower).not.toMatch(
      /\b(create|drop|alter|truncate|delete|grant|revoke|policy|security)\b/,
    );
  });
});

describe("content corrections migration (owner approved 2026-12-13)", () => {
  const read = (folder: string, name: string) =>
    readFileSync(join(ROOT, "supabase", folder, name), "utf8").replaceAll("\r\n", "\n");
  const sql = read("migrations", CONTENT_CORRECTIONS_MIGRATION);
  const rollback = read("rollbacks", CONTENT_CORRECTIONS_ROLLBACK);
  const bySlug = new Map(rows.map((row) => [row.slug, row]));
  const slugs = rows.map((row) => row.slug).filter((slug) => slug in PRE_CORRECTION_VALUES);
  const body = (text: string) => text.slice(text.indexOf("begin;"));
  const TEXT_COLUMNS = ["summary", "caution", "instructions", "benefits", "source", "license"];

  it("is marked as proposed and not applied, and keeps every practice a placeholder", () => {
    expect(sql).toMatch(/PROPOSED\. NOT APPLIED\./);
    expect(rollback).toMatch(/PROPOSED\. NOT APPLIED\./);
    for (const row of rows) expect(row.is_placeholder).toBe(true);
  });

  it("sets exactly the changed columns to the seed values, and the rollback restores them", () => {
    const forward = slugs.map((slug) => {
      const row = bySlug.get(slug) as PracticeRow;
      const columns = Object.keys(PRE_CORRECTION_VALUES[slug]) as (keyof PracticeRow)[];
      return { slug, values: Object.fromEntries(columns.map((column) => [column, row[column]])) };
    });
    const back = slugs.map((slug) => ({ slug, values: PRE_CORRECTION_VALUES[slug] }));
    expect(body(sql)).toBe(`begin;\n\n${buildUpdateSql(forward)}\n\ncommit;\n`);
    expect(body(rollback)).toBe(`begin;\n\n${buildUpdateSql(back)}\n\ncommit;\n`);
    for (const slug of slugs) {
      const row = bySlug.get(slug) as PracticeRow;
      for (const [column, before] of Object.entries(PRE_CORRECTION_VALUES[slug])) {
        expect(TEXT_COLUMNS).toContain(column);
        expect(row[column as keyof PracticeRow], `${slug}.${column}`).not.toEqual(before);
      }
    }
  });

  it("is content-only: text-column updates in one transaction, nothing else", () => {
    for (const text of [sql, rollback]) {
      const statements = body(text)
        .replace(/'(?:[^']|'')*'/g, "''")
        .toLowerCase();
      expect(statements.match(/update public\.practices/g)).toHaveLength(slugs.length);
      expect(statements).not.toMatch(
        /\b(create|drop|alter|truncate|delete|insert|grant|revoke|policy|security|storage|auth|is_placeholder)\b/,
      );
    }
  });

  it("claims no human review, professional approval, or release permission", () => {
    for (const row of rows) {
      expect(row.source).toBe("Created for the YogaFlow course project with AI assistance.");
      expect(row.license).toMatch(/^Not yet approved for public release/);
      expect(`${row.source} ${row.license}`).not.toMatch(
        /\b(is licensed|licensed under|has been reviewed|reviewed by|approved by|cleared)\b/i,
      );
      // Review status stays accurate: the page says the content is not yet reviewed while it is a
      // placeholder.
      expect(row.is_placeholder).toBe(true);
    }
  });
});

describe("application runtime", () => {
  it("never imports the local seed data, test fixtures, or scripts", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      if (!existsSync(dir)) return;
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(ts|tsx|js|jsx|mjs)$/.test(name)) {
          const source = readFileSync(path, "utf8");
          if (/practices\.json|supabase\/seed|tests\/fixtures|scripts\//.test(source)) {
            offenders.push(relative(ROOT, path));
          }
        }
      }
    };
    for (const dir of ["app", "components", "lib"]) walk(join(ROOT, dir));
    expect(offenders).toEqual([]);
  });

  it("references no service-role key", () => {
    const offenders: string[] = [];
    const walk = (dir: string) => {
      if (!existsSync(dir)) return;
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/SERVICE_ROLE|service_role/.test(readFileSync(path, "utf8"))) {
          offenders.push(relative(ROOT, path));
        }
      }
    };
    for (const dir of ["app", "components", "lib", "scripts", "supabase"]) walk(join(ROOT, dir));
    expect(offenders).toEqual([]);
  });
});
