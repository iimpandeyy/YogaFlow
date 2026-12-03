// @vitest-environment node
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import type { PracticeRow } from "@/lib/content/types";
import { readSeedRows } from "@/scripts/generate-seed";

/**
 * Checks the practice image prompt manifest (Issue #52, YF-25; extended to Meditation, the Home
 * hero, and the owner intake guide by Issues #56 and #57) against the seed. Reads local
 * repository files only; never connects to Supabase or any external service.
 */

const MANIFEST_PATH = fileURLToPath(
  new URL("../../docs/PRACTICE_IMAGE_PROMPTS.md", import.meta.url),
);
const manifest = readFileSync(MANIFEST_PATH, "utf8");
const rows: PracticeRow[] = readSeedRows();

// Practice entries are level-3 headings of the form: ### `slug` · Title
const ENTRY_HEADING = /^### `([^`]+)` · (.+)$/gm;

interface Entry {
  slug: string;
  title: string;
  section: string;
  body: string;
}

function parseEntries(markdown: string): Entry[] {
  const lines = markdown.split(/\r?\n/);
  const entries: Entry[] = [];
  let section = "";
  let current: Entry | undefined;
  for (const line of lines) {
    if (line.startsWith("## ")) {
      section = line.slice(3).trim();
      current = undefined;
      continue;
    }
    const match = /^### `([^`]+)` · (.+)$/.exec(line);
    if (match) {
      current = { slug: match[1], title: match[2].trim(), section, body: "" };
      entries.push(current);
      continue;
    }
    if (current) current.body += `${line}\n`;
  }
  return entries;
}

const entries = parseEntries(manifest);
// Owner decision 2026-12-03: all 41 practices are covered, including the 3 Meditation practices.
const covered = rows.filter(
  (row) => row.type === "Yoga" || row.type === "Breathwork" || row.type === "Meditation",
);
const coveredSlugs = new Set(covered.map((row) => row.slug));

// Medical-claim wording that must never appear in a practice entry (RC-01; POLICY §2).
const BANNED_WORDING = [
  /\bdiagnos\w*/i,
  /\btreat(s|ed|ing|ment|ments)?\b/i,
  /\bcur(e|es|ed|ing|ative)\b/i,
  /\bprevent\w*/i,
  /\bheal(s|ed|ing)?\b/i,
  /\btherap\w*/i,
  /\bmedic(al|ine|ation)\w*/i,
  /\brehab\w*/i,
];

describe("practice image prompt manifest", () => {
  it("has the shared art direction and negative prompt sections", () => {
    expect(manifest).toMatch(/^## \d+\. Shared art direction$/m);
    expect(manifest).toMatch(/^## \d+\. Shared negative prompt$/m);
  });

  it("parses one entry per practice heading", () => {
    expect(entries.length).toBe([...manifest.matchAll(ENTRY_HEADING)].length);
    expect(entries.length).toBeGreaterThan(0);
  });

  it.each(covered.map((row) => [row.slug, row] as const))(
    "%s appears exactly once, with its seed title, in its type's section",
    (slug, row) => {
      const matches = entries.filter((entry) => entry.slug === slug);
      expect(matches).toHaveLength(1);
      expect(matches[0].title).toBe(row.title);
      expect(matches[0].section).toMatch(new RegExp(`\\b${row.type} practices$`));
    },
  );

  it("covers every practice in the seed: 30 Yoga, 8 Breathwork, and 3 Meditation", () => {
    expect(covered).toHaveLength(rows.length);
    expect(entries).toHaveLength(41);
    const count = (type: string) =>
      entries.filter((entry) => entry.section.endsWith(`${type} practices`)).length;
    expect([count("Yoga"), count("Breathwork"), count("Meditation")]).toEqual([30, 8, 3]);
  });

  it("contains no slug that is not a Yoga, Breathwork, or Meditation practice in the seed", () => {
    const extra = entries.map((entry) => entry.slug).filter((slug) => !coveredSlugs.has(slug));
    expect(extra).toEqual([]);
  });

  it.each(entries.map((entry) => [entry.slug, entry] as const))(
    "%s has a prompt, framing note, and draft alt text with no medical wording",
    (_slug, entry) => {
      expect(entry.body).toMatch(/^- \*\*Prompt:\*\* \S/m);
      expect(entry.body).toMatch(/^- \*\*Framing:\*\* \S/m);
      expect(entry.body).toMatch(/^- \*\*Alt text \(draft\):\*\* \S/m);
      for (const pattern of BANNED_WORDING) {
        expect(entry.body).not.toMatch(pattern);
      }
    },
  );

  it("keeps Breathwork scenes seated or resting, without arrows or diagrams", () => {
    const breathwork = entries.filter((entry) => /Breathwork practices$/.test(entry.section));
    for (const entry of breathwork) {
      expect(entry.body).toMatch(/\b(sits|sitting|lies|lying)\b/);
      expect(entry.body).not.toMatch(/\b(arrows?|diagrams?|overlays?)\b/i);
    }
  });

  it("keeps Meditation scenes seated or reclined, without symbols, arrows, or diagrams", () => {
    const meditation = entries.filter((entry) => /Meditation practices$/.test(entry.section));
    expect(meditation).toHaveLength(3);
    for (const entry of meditation) {
      expect(entry.body).toMatch(/\b(sits|sitting|lies|lying)\b/);
      expect(entry.body).not.toMatch(
        /\b(arrows?|diagrams?|overlays?|hearts?|halos?|glow\w*|candles?|beads?|altars?)\b/i,
      );
    }
  });

  it("has a Home hero section, outside the practice entries, with both required crops", () => {
    const hero = /^## \d+\. Home hero$([\s\S]*?)(?=^## )/m.exec(manifest);
    expect(hero).not.toBeNull();
    const body = hero?.[1] ?? "";
    expect(body).not.toMatch(/^### `/m);
    expect(body).toContain("home-hero-desktop");
    expect(body).toContain("home-hero-mobile");
    expect(body).toContain("1920×1080");
    expect(body).toContain("1200×1500");
    expect(body).toMatch(/contrast/i);
  });

  it("has an owner intake guide covering the folder, names, sizes, and provenance", () => {
    const guide = /^## \d+\. Owner intake guide$([\s\S]*?)(?=^## )/m.exec(manifest);
    expect(guide).not.toBeNull();
    const body = guide?.[1] ?? "";
    expect(body).toContain("image-intake/");
    expect(body).toContain("provenance.json");
    expect(body).toContain("1600×1200");
    expect(body).toContain("C2PA");
    expect(body).toContain("docs/image-provenance.json");
  });

  it("records the owner decisions of 2026-12-03", () => {
    expect(manifest).toMatch(/^## \d+\. Owner decisions \(2026-12-03\)$/m);
    expect(manifest).toContain("Route A");
  });
});
