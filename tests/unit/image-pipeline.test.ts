// @vitest-environment node
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { readSeedRows } from "@/scripts/generate-seed";
import {
  aspectDeviation,
  buildTargets,
  centerCrop,
  classifyIntakeFiles,
  CROP_CONFIG_FILE,
  matchesAspect,
  normalizeProvenance,
  planOutput,
  validateCropConfig,
  extensionMatchesFormat,
  findSensitiveContent,
  findUnsafeOutputParent,
  isAllowedOutRoot,
  type OutputFs,
  HERO_TARGETS,
  isWebp,
  parseWebpDimensions,
  qualitySteps,
  readImageInfo,
  validateProvenanceEntry,
} from "@/scripts/image-pipeline.mjs";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

/**
 * Unit tests for the pure helpers of the realistic-image pipeline (Issues #56, #57). Uses only
 * synthetic header bytes built in memory; no image files, browser, network, or Supabase.
 */

function riff(chunk: string, payload: number[]): Uint8Array {
  const bytes = new Uint8Array(20 + Math.max(payload.length, 10) + 10);
  const ascii = (offset: number, text: string) => {
    for (let i = 0; i < text.length; i += 1) bytes[offset + i] = text.charCodeAt(i);
  };
  ascii(0, "RIFF");
  ascii(8, "WEBP");
  ascii(12, chunk);
  payload.forEach((value, index) => {
    bytes[20 + index] = value;
  });
  return bytes;
}

function vp8(width: number, height: number): Uint8Array {
  // 3-byte frame tag, start code 9d 01 2a, then 14-bit little-endian width and height.
  return riff("VP8 ", [
    0,
    0,
    0,
    0x9d,
    0x01,
    0x2a,
    width & 0xff,
    (width >> 8) & 0x3f,
    height & 0xff,
    (height >> 8) & 0x3f,
  ]);
}

function vp8l(width: number, height: number): Uint8Array {
  // Signature 0x2f, then a 32-bit little-endian field: 14 bits width-1, 14 bits height-1.
  const bits = ((width - 1) | ((height - 1) << 14)) >>> 0;
  return riff("VP8L", [0x2f, bits & 0xff, (bits >> 8) & 0xff, (bits >> 16) & 0xff, bits >>> 24]);
}

function vp8x(width: number, height: number): Uint8Array {
  // Flags byte, 3 reserved bytes, then 24-bit little-endian width-1 and height-1.
  const w = width - 1;
  const h = height - 1;
  return riff("VP8X", [
    0x10,
    0,
    0,
    0,
    w & 0xff,
    (w >> 8) & 0xff,
    (w >> 16) & 0xff,
    h & 0xff,
    (h >> 8) & 0xff,
    (h >> 16) & 0xff,
  ]);
}

function png(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(33);
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13]);
  bytes.set([0x49, 0x48, 0x44, 0x52], 12);
  new DataView(bytes.buffer).setUint32(16, width);
  new DataView(bytes.buffer).setUint32(20, height);
  return bytes;
}

function jpeg(width: number, height: number): Uint8Array {
  // SOI, an APP0 segment of length 16, then SOF0 with precision, height, and width.
  const bytes = new Uint8Array(2 + 18 + 19);
  bytes.set([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10]);
  const sof = 2 + 18;
  bytes.set([0xff, 0xc0, 0x00, 0x11, 0x08], sof);
  new DataView(bytes.buffer).setUint16(sof + 5, height);
  new DataView(bytes.buffer).setUint16(sof + 7, width);
  return bytes;
}

describe("WebP header parsing", () => {
  it("recognizes the RIFF/WEBP container", () => {
    expect(isWebp(vp8(1280, 960))).toBe(true);
    expect(isWebp(png(1280, 960))).toBe(false);
    expect(isWebp(new Uint8Array(4))).toBe(false);
  });

  it.each([
    ["VP8 (lossy)", vp8],
    ["VP8L (lossless)", vp8l],
    ["VP8X (extended)", vp8x],
  ] as const)("reads the canvas size from a %s header", (_label, build) => {
    expect(parseWebpDimensions(build(1280, 960))).toEqual({ width: 1280, height: 960 });
    expect(parseWebpDimensions(build(1200, 1500))).toEqual({ width: 1200, height: 1500 });
    expect(parseWebpDimensions(build(1, 1))).toEqual({ width: 1, height: 1 });
  });

  it("rejects a VP8 header without its start code and an unknown first chunk", () => {
    const broken = vp8(1280, 960);
    broken[23] = 0;
    expect(parseWebpDimensions(broken)).toBeUndefined();
    expect(parseWebpDimensions(riff("ALPH", [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]))).toBeUndefined();
    expect(parseWebpDimensions(png(1280, 960))).toBeUndefined();
  });
});

describe("source image header parsing", () => {
  it("reads PNG, JPEG, and WebP formats and sizes", () => {
    expect(readImageInfo(png(1600, 1200))).toEqual({ format: "png", width: 1600, height: 1200 });
    expect(readImageInfo(jpeg(2048, 1536))).toEqual({ format: "jpeg", width: 2048, height: 1536 });
    expect(readImageInfo(vp8x(2000, 2000))).toEqual({ format: "webp", width: 2000, height: 2000 });
    expect(readImageInfo(new TextEncoder().encode("<svg></svg>"))).toBeUndefined();
  });

  it("checks that the file extension matches the content", () => {
    expect(extensionMatchesFormat("tree-pose.jpg", "jpeg")).toBe(true);
    expect(extensionMatchesFormat("tree-pose.jpeg", "jpeg")).toBe(true);
    expect(extensionMatchesFormat("tree-pose.png", "png")).toBe(true);
    expect(extensionMatchesFormat("tree-pose.jpg", "png")).toBe(false);
    expect(extensionMatchesFormat("tree-pose.webp", "webp")).toBe(true);
  });
});

describe("output targets and intake names", () => {
  const targets = buildTargets(["mountain-pose", "tree-pose"]);
  const names = targets.map((target) => target.name);

  it("maps each practice slug to a 4:3 WebP of 640x480 to 1280x960 and adds the two hero images", () => {
    expect(targets.find((target) => target.name === "tree-pose")).toMatchObject({
      output: "public/images/practices/tree-pose.webp",
      aspect: { width: 4, height: 3 },
      maxWidth: 1280,
      maxHeight: 960,
      minWidth: 640,
      minHeight: 480,
      maxBytes: 180 * 1024,
    });
    expect(HERO_TARGETS.map((target) => [target.output, target.aspect, target.maxBytes])).toEqual([
      ["public/images/home/home-hero-desktop.webp", undefined, 300 * 1024],
      ["public/images/home/home-hero-mobile.webp", undefined, 300 * 1024],
    ]);
    for (const target of targets) expect(target.output.endsWith(".webp")).toBe(true);
  });

  it("refuses a slug that could escape the output folder", () => {
    expect(() => buildTargets(["../evil"])).toThrow();
    expect(() => buildTargets(["Tree Pose"])).toThrow();
  });

  it("classifies matched, unknown, duplicate, and missing intake files", () => {
    const result = classifyIntakeFiles(
      [
        "provenance.json",
        "mountain-pose.png",
        "tree-pose.png",
        "tree-pose.jpg",
        "home-hero-desktop.webp",
        "not-a-practice.png",
        "mountain-pose.svg",
        "Mountain-Pose.png",
      ],
      names,
    );
    expect([...result.matched]).toEqual([
      ["mountain-pose", "mountain-pose.png"],
      ["home-hero-desktop", "home-hero-desktop.webp"],
    ]);
    expect(result.duplicates).toEqual(["tree-pose"]);
    expect(result.unknown).toEqual([
      "Mountain-Pose.png",
      "mountain-pose.svg",
      "not-a-practice.png",
    ]);
    expect(result.missing).toEqual(["home-hero-mobile"]);
  });
});

describe("crop and encoding math", () => {
  it("center-crops to the target aspect ratio", () => {
    expect(centerCrop(1600, 1200, 1280, 960)).toEqual({ x: 0, y: 0, width: 1600, height: 1200 });
    expect(centerCrop(2000, 2000, 1280, 960)).toEqual({ x: 0, y: 250, width: 2000, height: 1500 });
    expect(centerCrop(2400, 1200, 1280, 960)).toEqual({ x: 400, y: 0, width: 1600, height: 1200 });
    expect(centerCrop(2400, 1350, 1920, 1080)).toEqual({ x: 0, y: 0, width: 2400, height: 1350 });
    expect(centerCrop(2400, 1350, 1200, 1500)).toEqual({ x: 660, y: 0, width: 1080, height: 1350 });
    expect(() => centerCrop(0, 10, 4, 3)).toThrow();
  });

  it("measures aspect deviation", () => {
    expect(aspectDeviation(1600, 1200, 4, 3)).toBe(0);
    expect(aspectDeviation(2000, 2000, 4, 3)).toBeCloseTo(0.25);
  });

  it("steps WebP quality down from 0.8 to 0.5", () => {
    expect(qualitySteps()).toEqual([0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.5]);
  });
});

describe("crop configuration", () => {
  const targets = buildTargets(["tree-pose"]);
  const tree = targets.find((target) => target.name === "tree-pose")!;
  const hero = targets.find((target) => target.name === "home-hero-desktop")!;

  it("accepts 4:3 practice crops within 1 px and hero crops of any aspect", () => {
    const { crops, problems } = validateCropConfig(
      {
        "tree-pose": { x: 10, y: 20, w: 701, h: 526 },
        "home-hero-desktop": { x: 820, y: 0, w: 852, h: 941 },
      },
      targets,
    );
    expect(problems).toEqual([]);
    expect(crops.get("tree-pose")).toEqual({ x: 10, y: 20, w: 701, h: 526 });
    expect(matchesAspect(700, 525, { width: 4, height: 3 })).toBe(true);
    expect(matchesAspect(700, 527, { width: 4, height: 3 })).toBe(false);
  });

  it("reports unknown names, wrong shapes, bad values, and practice crops that are not 4:3", () => {
    expect(validateCropConfig([], targets).problems).toEqual([
      "crop config must be an object keyed by image name",
    ]);
    const { crops, problems } = validateCropConfig(
      {
        "not-a-practice": { x: 0, y: 0, w: 4, h: 3 },
        "tree-pose": { x: 0, y: 0, w: 800, h: 800 },
        "home-hero-desktop": { x: -1, y: 0, w: 10, h: 10 },
        "home-hero-mobile": { x: 0, y: 0, w: 10 },
      },
      targets,
    );
    expect(crops.size).toBe(0);
    expect(problems).toEqual([
      "crop config names an unknown image: not-a-practice",
      "tree-pose: crop 800x800 is not 4:3 (within 1 px)",
      "home-hero-desktop: crop values must be integers (x, y >= 0; w, h > 0)",
      "home-hero-mobile: crop must have exactly the fields x, y, w, h",
    ]);
    expect(
      validateCropConfig({ "tree-pose": { x: 0.5, y: 0, w: 800, h: 600 } }, targets).problems,
    ).toEqual(["tree-pose: crop values must be integers (x, y >= 0; w, h > 0)"]);
  });

  it("keeps a small crop at its own size and scales a large one down to 1280x960", () => {
    expect(
      planOutput(tree, { width: 1448, height: 1086 }, { x: 100, y: 50, w: 700, h: 525 }),
    ).toEqual({
      plan: { crop: { x: 100, y: 50, width: 700, height: 525 }, width: 700, height: 525 },
      problems: [],
    });
    expect(planOutput(tree, { width: 1448, height: 1086 }).plan).toEqual({
      crop: { x: 0, y: 0, width: 1448, height: 1086 },
      width: 1280,
      height: 960,
    });
  });

  it("never upscales: refuses an output below the minimum size", () => {
    expect(
      planOutput(tree, { width: 1448, height: 1086 }, { x: 505, y: 10, w: 568, h: 426 }).problems,
    ).toEqual(["output 568x426 is below the minimum 640x480 (images are never upscaled)"]);
    expect(planOutput(tree, { width: 600, height: 450 }).problems).toHaveLength(1);
    expect(planOutput(hero, { width: 700, height: 941 }).problems).toEqual([
      "output 700x941 is below the minimum 720x720 (images are never upscaled)",
    ]);
  });

  it("refuses a crop outside the source and keeps the hero at its native or cropped size", () => {
    expect(
      planOutput(hero, { width: 1672, height: 941 }, { x: 900, y: 0, w: 852, h: 941 }).problems,
    ).toEqual(["crop 852x941 at 900,0 lies outside the 1672x941 source"]);
    expect(planOutput(hero, { width: 1672, height: 941 }).plan).toMatchObject({
      width: 1672,
      height: 941,
    });
    expect(
      planOutput(hero, { width: 1672, height: 941 }, { x: 820, y: 0, w: 852, h: 941 }).plan,
    ).toMatchObject({ width: 852, height: 941 });
  });

  it("the committed scripts/image-crops.json is valid for its targets", () => {
    const config = JSON.parse(readFileSync(join(ROOT, CROP_CONFIG_FILE), "utf8"));
    const all = buildTargets(readSeedRows().map((row) => row.slug));
    expect(validateCropConfig(config, all).problems).toEqual([]);
  });
});

describe("owner provenance file shapes", () => {
  const fields = {
    generator: "Example generator",
    model_version: "v1",
    generated_on: "2026-12-04",
    prompt: "manifest",
    terms: "Example terms",
    embedded_ai_provenance: "unknown",
  };

  it("accepts the documented files shape", () => {
    const { entries, problems } = normalizeProvenance({ files: { "tree-pose.png": fields } });
    expect(problems).toEqual([]);
    expect(entries.get("tree-pose.png")).toEqual(fields);
  });

  it("accepts the assets shape and validates each entry like the files shape", () => {
    const { entries, problems } = normalizeProvenance({
      schema_version: 1,
      assets: [
        { file: "tree-pose.png", ...fields, notes: "Second attempt" },
        { file: "home-hero-mobile.png", ...fields },
      ],
    });
    expect(problems).toEqual([]);
    expect([...entries.keys()]).toEqual(["tree-pose.png", "home-hero-mobile.png"]);
    expect(validateProvenanceEntry(entries.get("tree-pose.png"))).toEqual([]);
    expect(entries.get("tree-pose.png")).not.toHaveProperty("file");
  });

  it("reports bad shapes, duplicates, and file names that are paths without echoing them", () => {
    expect(normalizeProvenance([]).problems).toEqual(["provenance must be a JSON object"]);
    expect(normalizeProvenance({}).problems).toEqual([
      'provenance must have exactly one of "files" or "assets"',
    ]);
    expect(normalizeProvenance({ files: {}, assets: [] }).problems).toHaveLength(1);
    expect(normalizeProvenance({ assets: {} }).problems).toEqual(['"assets" must be an array']);
    const secretPath = "C:\\Users\\owner\\Pictures\\tree-pose.png";
    const { entries, problems } = normalizeProvenance({
      schema_version: "one",
      extra: true,
      assets: [
        { file: "tree-pose.png", ...fields },
        { file: "tree-pose.png", ...fields },
        { file: secretPath, ...fields },
        "not an object",
      ],
    });
    expect(entries.size).toBe(1);
    expect(problems).toEqual([
      'unexpected top-level field "extra"',
      '"schema_version" must be a positive integer',
      "assets[1] describes a file that is already described: tree-pose.png",
      "assets[2].file must be a plain file name",
      "assets[3] must be an object",
    ]);
    for (const problem of problems) expect(problem).not.toContain("Users");
    expect(normalizeProvenance({ files: { "../tree-pose.png": fields } }).problems).toEqual([
      '"files" has a key that is not a plain file name',
    ]);
  });

  it("keeps screening entry fields from the assets shape for personal data and secrets", () => {
    const { entries } = normalizeProvenance({
      assets: [{ file: "tree-pose.png", ...fields, notes: "by someone@example.com" }],
    });
    expect(validateProvenanceEntry(entries.get("tree-pose.png"))).toEqual([
      '"notes" looks like it contains an e-mail address',
    ]);
  });
});

describe("owner provenance entries", () => {
  const valid = {
    generator: "Example generator",
    model_version: "v1",
    generated_on: "2026-12-04",
    prompt: "manifest",
    terms: "https://example.com/terms",
    embedded_ai_provenance: "yes",
  };

  it("accepts a complete entry, with optional notes", () => {
    expect(validateProvenanceEntry(valid)).toEqual([]);
    expect(validateProvenanceEntry({ ...valid, notes: "Second attempt" })).toEqual([]);
  });

  it("reports missing fields, bad values, unexpected fields, and e-mail addresses", () => {
    expect(validateProvenanceEntry(null)).toEqual(["entry must be an object"]);
    expect(validateProvenanceEntry({ ...valid, generator: "" })).toEqual([
      'missing or empty "generator"',
    ]);
    expect(validateProvenanceEntry({ ...valid, generated_on: "4 Dec 2026" })).toEqual([
      '"generated_on" must be YYYY-MM-DD',
    ]);
    expect(validateProvenanceEntry({ ...valid, embedded_ai_provenance: "maybe" })).toEqual([
      '"embedded_ai_provenance" must be "yes", "no", or "unknown"',
    ]);
    expect(validateProvenanceEntry({ ...valid, api_key: "x" })).toEqual([
      'unexpected field "api_key"',
    ]);
    expect(validateProvenanceEntry({ ...valid, notes: "made by someone@example.com" })).toEqual([
      '"notes" looks like it contains an e-mail address',
    ]);
  });

  // Secret-shaped test values are assembled at runtime so no token-like literal is committed.
  const fakeOpenAiStyle = `sk-${"Ab3".repeat(8)}`;
  const fakeJwt = `eyJ${"hbGciOiJIUzI1NiJ9".repeat(2)}`;
  const fakeGithub = `ghp_${"A1b2".repeat(9)}`;
  const fakeHex = "0123456789abcdef".repeat(2);
  const fakeBase64 = "Qm9vazEyM0FiY2RFZmdo".repeat(2);

  it.each([
    ["prompt", "C:\\Users\\owner\\Pictures\\tree.png", "a local file path"],
    ["notes", "saved in D:/images/tree.png", "a local file path"],
    ["notes", "copied from /Users/owner/Downloads", "a local file path"],
    ["notes", "copied from /home/owner/images", "a local file path"],
    ["notes", "see share\\Users\\owner", "a local file path"],
    ["terms", "https://example.com/terms?session=abc", "a URL with a query string"],
    ["model_version", fakeOpenAiStyle, "a secret or token"],
    ["generator", fakeJwt, "a secret or token"],
    ["notes", `token ${fakeGithub}`, "a secret or token"],
    ["notes", `id ${fakeHex}`, "a secret or token"],
    ["prompt", `value ${fakeBase64}`, "a secret or token"],
  ])("rejects %s containing %s-like content without echoing it", (field, value, label) => {
    const problems = validateProvenanceEntry({ ...valid, [field]: value });
    expect(problems).toEqual([`"${field}" looks like it contains ${label}`]);
    for (const problem of problems) expect(problem).not.toContain(value);
  });

  it("allows ordinary free text, terms URLs without a query, and URL paths with home or Users", () => {
    expect(findSensitiveContent("https://example.com/legal/terms-of-use")).toEqual([]);
    expect(findSensitiveContent("https://example.com/home/terms")).toEqual([]);
    expect(findSensitiveContent("https://example.com/Users/guide")).toEqual([]);
    expect(
      findSensitiveContent(
        "A woman in her thirties with light skin stands tall on a mat with feet hip-width apart.",
      ),
    ).toEqual([]);
    expect(findSensitiveContent("Image model v3.1 (2026-11 release)")).toEqual([]);
  });
});

describe("--out root decision", () => {
  const repo = resolve("/yf-repo");
  const scratch = resolve("/yf-scratch");

  function fakeFs(existing: string[], real: Record<string, string> = {}) {
    return {
      exists: (path: string) => existing.includes(path),
      realpath: (path: string) => real[path] ?? path,
    };
  }

  it("allows the repository root and folders outside the repository", () => {
    expect(isAllowedOutRoot(repo, repo, fakeFs([repo]))).toBe(true);
    expect(isAllowedOutRoot(repo, scratch, fakeFs([repo, scratch]))).toBe(true);
    expect(isAllowedOutRoot(repo, join(scratch, "new", "out"), fakeFs([repo, scratch]))).toBe(true);
  });

  it("refuses a typed path inside the repository", () => {
    expect(isAllowedOutRoot(repo, join(repo, "public"), fakeFs([repo]))).toBe(false);
  });

  it("refuses a junction outside the repository whose real path is inside it", () => {
    const junction = join(scratch, "x");
    const fs = fakeFs([repo, scratch, junction], { [junction]: join(repo, ".next", "t") });
    expect(isAllowedOutRoot(repo, junction, fs)).toBe(false);
  });

  it("refuses a not-yet-created folder below such a junction", () => {
    const junction = join(scratch, "x");
    const fs = fakeFs([repo, scratch, junction], { [junction]: join(repo, ".next") });
    expect(isAllowedOutRoot(repo, join(junction, "new"), fs)).toBe(false);
  });

  it("refuses when a real path cannot be resolved, such as a dangling link", () => {
    const junction = join(scratch, "x");
    const fs = fakeFs([repo, scratch, junction]);
    fs.realpath = (path: string) => {
      if (path === junction) throw new Error("ENOENT");
      return path;
    };
    expect(isAllowedOutRoot(repo, junction, fs)).toBe(false);
  });

  it("allows a link outside the repository that points at the repository root itself", () => {
    const link = join(scratch, "repo-link");
    expect(isAllowedOutRoot(repo, link, fakeFs([repo, scratch, link], { [link]: repo }))).toBe(
      true,
    );
  });
});

describe("output folder safety", () => {
  const root = resolve("/yf-test-root");
  const target = join(root, "public", "images", "practices", "tree-pose.webp");

  function fakeFs(options: {
    existing: string[];
    links?: string[];
    real?: Record<string, string>;
    rootMissing?: boolean;
  }) {
    const fs: OutputFs = {
      exists: (path) => (path === root && !options.rootMissing) || options.existing.includes(path),
      isSymbolicLink: (path) => (options.links ?? []).includes(path),
      realpath: (path) => options.real?.[path] ?? path,
    };
    return fs;
  }

  it("accepts plain existing or not-yet-created folders inside the root", () => {
    const existing = [join(root, "public"), join(root, "public", "images")];
    expect(findUnsafeOutputParent(root, target, fakeFs({ existing }))).toBeUndefined();
    expect(findUnsafeOutputParent(root, target, fakeFs({ existing: [] }))).toBeUndefined();
    const realpathOfMissingRoot = fakeFs({ existing: [], rootMissing: true });
    realpathOfMissingRoot.realpath = () => {
      throw new Error("ENOENT");
    };
    expect(findUnsafeOutputParent(root, target, realpathOfMissingRoot)).toBeUndefined();
  });

  it("refuses a folder on the way that is a symbolic link or junction", () => {
    const images = join(root, "public", "images");
    const fs = fakeFs({ existing: [join(root, "public"), images], links: [images] });
    expect(findUnsafeOutputParent(root, target, fs)).toBe(
      "output folder public/images is a symbolic link or junction",
    );
  });

  it("refuses an output file that is itself a symbolic link", () => {
    const fs = fakeFs({ existing: [target], links: [target] });
    expect(findUnsafeOutputParent(root, target, fs)).toBe("output file is a symbolic link");
  });

  it("refuses a folder whose real path resolves outside the root", () => {
    const pub = join(root, "public");
    const fs = fakeFs({ existing: [pub], real: { [pub]: resolve("/yf-elsewhere") } });
    expect(findUnsafeOutputParent(root, target, fs)).toBe(
      "output folder resolves outside the output root",
    );
  });

  it("refuses an output path outside the root", () => {
    const outside = resolve("/yf-other/x.webp");
    expect(findUnsafeOutputParent(root, outside, fakeFs({ existing: [] }))).toBe(
      "output folder is outside the output root",
    );
  });
});
