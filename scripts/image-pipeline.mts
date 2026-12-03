/**
 * Pure helpers for the realistic-image pipeline (Issues #56 YF-26 and #57 YF-27).
 *
 * Used by `scripts/prepare-practice-images.mjs` (run directly by Node, which strips the types) and
 * by the unit tests. Everything here is side-effect free: no network or browser access, and file
 * system checks receive their file system functions as parameters. Only erasable TypeScript
 * syntax is used so Node (>= 24, built-in type stripping) runs this file without a build step.
 */
import { dirname, isAbsolute, join, relative, sep } from "node:path";

export type ImageFormat = "png" | "jpeg" | "webp";

export interface ImageInfo {
  format: ImageFormat;
  width: number;
  height: number;
}

export interface OutputTarget {
  /** Intake base name (file name without extension), e.g. `tree-pose` or `home-hero-desktop`. */
  name: string;
  kind: "practice" | "hero";
  /** Repository-relative output path, always forward slashes and always `.webp`. */
  output: string;
  width: number;
  height: number;
  /** Minimum source size, so the output is never upscaled. */
  minSourceWidth: number;
  minSourceHeight: number;
  maxBytes: number;
}

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const PRACTICE_OUTPUT = { width: 1280, height: 960, maxBytes: 180 * 1024 } as const;
export const PRACTICE_MIN_SOURCE = { width: 1600, height: 1200 } as const;
export const HERO_MAX_BYTES = 300 * 1024;
export const INTAKE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"] as const;
export const PROVENANCE_FILE = "provenance.json";
/** Every committed WebP practice image must stay at or under this size (tests enforce it). */
export const WEBP_PRACTICE_TEST_MAX_BYTES = 250 * 1024;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** The two Home hero crops (#57). Each comes from its own owner-provided source file. */
export const HERO_TARGETS: OutputTarget[] = [
  {
    name: "home-hero-desktop",
    kind: "hero",
    output: "public/images/home/home-hero-desktop.webp",
    width: 1920,
    height: 1080,
    minSourceWidth: 1920,
    minSourceHeight: 1080,
    maxBytes: HERO_MAX_BYTES,
  },
  {
    name: "home-hero-mobile",
    kind: "hero",
    output: "public/images/home/home-hero-mobile.webp",
    width: 1200,
    height: 1500,
    minSourceWidth: 1500,
    minSourceHeight: 1875,
    maxBytes: HERO_MAX_BYTES,
  },
];

/** Builds the full list of expected outputs: one per seed practice slug plus the two hero crops. */
export function buildTargets(practiceSlugs: readonly string[]): OutputTarget[] {
  const practices = practiceSlugs.map((slug): OutputTarget => {
    if (!SLUG_PATTERN.test(slug)) throw new Error(`Invalid practice slug: ${slug}`);
    return {
      name: slug,
      kind: "practice",
      output: `public/images/practices/${slug}.webp`,
      width: PRACTICE_OUTPUT.width,
      height: PRACTICE_OUTPUT.height,
      minSourceWidth: PRACTICE_MIN_SOURCE.width,
      minSourceHeight: PRACTICE_MIN_SOURCE.height,
      maxBytes: PRACTICE_OUTPUT.maxBytes,
    };
  });
  return [...practices, ...HERO_TARGETS];
}

export interface IntakeClassification {
  /** Target name -> intake file name, for files that match exactly one target. */
  matched: Map<string, string>;
  /** Files whose base name or extension is not recognized. */
  unknown: string[];
  /** Target names provided more than once (for example both `.png` and `.jpg`). */
  duplicates: string[];
  /** Target names with no intake file. */
  missing: string[];
}

/**
 * Matches intake file names against the expected targets. `provenance.json` is ignored here.
 * Names are matched case-sensitively and must be exactly `<name>.<png|jpg|jpeg|webp>`.
 */
export function classifyIntakeFiles(
  fileNames: readonly string[],
  targetNames: readonly string[],
): IntakeClassification {
  const known = new Set(targetNames);
  const byName = new Map<string, string[]>();
  const unknown: string[] = [];
  for (const file of fileNames) {
    if (file === PROVENANCE_FILE) continue;
    const dot = file.lastIndexOf(".");
    const base = dot > 0 ? file.slice(0, dot) : file;
    const ext = dot > 0 ? file.slice(dot) : "";
    if (!(INTAKE_EXTENSIONS as readonly string[]).includes(ext) || !known.has(base)) {
      unknown.push(file);
      continue;
    }
    byName.set(base, [...(byName.get(base) ?? []), file]);
  }
  const matched = new Map<string, string>();
  const duplicates: string[] = [];
  for (const [name, files] of byName) {
    if (files.length > 1) duplicates.push(name);
    else matched.set(name, files[0]);
  }
  const missing = targetNames.filter((name) => !byName.has(name));
  return { matched, unknown: unknown.sort(), duplicates: duplicates.sort(), missing };
}

/** Largest centered rectangle with the target aspect ratio that fits inside the source. */
export function centerCrop(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
): CropRect {
  if (sourceWidth <= 0 || sourceHeight <= 0 || targetWidth <= 0 || targetHeight <= 0) {
    throw new Error("Dimensions must be positive");
  }
  const targetRatio = targetWidth / targetHeight;
  let width = sourceWidth;
  let height = Math.round(sourceWidth / targetRatio);
  if (height > sourceHeight) {
    height = sourceHeight;
    width = Math.round(sourceHeight * targetRatio);
  }
  return {
    x: Math.floor((sourceWidth - width) / 2),
    y: Math.floor((sourceHeight - height) / 2),
    width,
    height,
  };
}

/** Relative difference between the source aspect ratio and the target aspect ratio (0 = equal). */
export function aspectDeviation(
  sourceWidth: number,
  sourceHeight: number,
  targetWidth: number,
  targetHeight: number,
): number {
  const source = sourceWidth / sourceHeight;
  const target = targetWidth / targetHeight;
  return Math.abs(source - target) / target;
}

function u16be(bytes: Uint8Array, offset: number): number {
  return (bytes[offset] << 8) | bytes[offset + 1];
}

function u32be(bytes: Uint8Array, offset: number): number {
  return ((bytes[offset] << 24) >>> 0) + (bytes[offset + 1] << 16) + u16be(bytes, offset + 2);
}

function u24le(bytes: Uint8Array, offset: number): number {
  return bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16);
}

function ascii(bytes: Uint8Array, offset: number, length: number): string {
  return String.fromCharCode(...bytes.subarray(offset, offset + length));
}

/** True when the bytes start with a RIFF container whose form type is WEBP. */
export function isWebp(bytes: Uint8Array): boolean {
  return bytes.length >= 12 && ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 4) === "WEBP";
}

/**
 * Reads the canvas size of a WebP file from its first chunk (VP8, VP8L, or VP8X).
 * Returns undefined when the header is not a valid WebP header.
 */
export function parseWebpDimensions(
  bytes: Uint8Array,
): { width: number; height: number } | undefined {
  if (!isWebp(bytes) || bytes.length < 30) return undefined;
  const chunk = ascii(bytes, 12, 4);
  const data = 20;
  if (chunk === "VP8 ") {
    // Lossy: 3-byte frame tag, then the start code 9d 01 2a, then 14-bit width and height.
    if (bytes[data + 3] !== 0x9d || bytes[data + 4] !== 0x01 || bytes[data + 5] !== 0x2a) {
      return undefined;
    }
    const width = (bytes[data + 6] | (bytes[data + 7] << 8)) & 0x3fff;
    const height = (bytes[data + 8] | (bytes[data + 9] << 8)) & 0x3fff;
    return { width, height };
  }
  if (chunk === "VP8L") {
    // Lossless: signature 0x2f, then 14-bit (width - 1) and 14-bit (height - 1), little-endian bits.
    if (bytes[data] !== 0x2f) return undefined;
    const b1 = bytes[data + 1];
    const b2 = bytes[data + 2];
    const b3 = bytes[data + 3];
    const b4 = bytes[data + 4];
    const width = 1 + (((b2 & 0x3f) << 8) | b1);
    const height = 1 + (((b4 & 0x0f) << 10) | (b3 << 2) | ((b2 & 0xc0) >> 6));
    return { width, height };
  }
  if (chunk === "VP8X") {
    // Extended: 1 byte flags, 3 reserved bytes, then 24-bit (width - 1) and 24-bit (height - 1).
    return { width: 1 + u24le(bytes, data + 4), height: 1 + u24le(bytes, data + 7) };
  }
  return undefined;
}

function parsePng(bytes: Uint8Array): ImageInfo | undefined {
  const signature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (bytes.length < 24 || signature.some((value, index) => bytes[index] !== value)) {
    return undefined;
  }
  if (ascii(bytes, 12, 4) !== "IHDR") return undefined;
  return { format: "png", width: u32be(bytes, 16), height: u32be(bytes, 20) };
}

function parseJpeg(bytes: Uint8Array): ImageInfo | undefined {
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) return undefined;
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) return undefined;
    const marker = bytes[offset + 1];
    if (marker === 0xff) {
      offset += 1;
      continue;
    }
    // SOF0-SOF15 carry the frame size, except DHT (c4), JPG (c8), and DAC (cc).
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { format: "jpeg", height: u16be(bytes, offset + 5), width: u16be(bytes, offset + 7) };
    }
    offset += 2 + u16be(bytes, offset + 2);
  }
  return undefined;
}

/** Reads the format and pixel size of a PNG, JPEG, or WebP file from its header bytes. */
export function readImageInfo(bytes: Uint8Array): ImageInfo | undefined {
  const png = parsePng(bytes);
  if (png) return png;
  const jpeg = parseJpeg(bytes);
  if (jpeg) return jpeg;
  const webp = parseWebpDimensions(bytes);
  return webp ? { format: "webp", ...webp } : undefined;
}

/** True when the file extension agrees with the detected format. */
export function extensionMatchesFormat(fileName: string, format: ImageFormat): boolean {
  const ext = fileName.slice(fileName.lastIndexOf(".") + 1).toLowerCase();
  return format === "jpeg" ? ext === "jpg" || ext === "jpeg" : ext === format;
}

export const PROVENANCE_FIELDS = [
  "generator",
  "model_version",
  "generated_on",
  "prompt",
  "terms",
  "embedded_ai_provenance",
] as const;

export type ProvenanceEntry = Record<(typeof PROVENANCE_FIELDS)[number], string> & {
  notes?: string;
};

/** Owner-written fields that are copied into the committed record and so are screened. */
export const FREE_TEXT_FIELDS = ["generator", "model_version", "prompt", "terms", "notes"] as const;

const EMAIL_PATTERN = /[^\s@]+@[^\s@]+\.[^\s@]+/;

/**
 * Shapes that must never reach the committed provenance record. Each label is reported without
 * echoing the offending value.
 */
const SENSITIVE_PATTERNS: [string, (value: string) => boolean][] = [
  ["an e-mail address", (value) => EMAIL_PATTERN.test(value)],
  [
    "a local file path",
    (value) =>
      /(?:^|[\s"'(])[A-Za-z]:[\\/]/.test(value) ||
      /\\Users\\/i.test(value) ||
      /(?:^|[\s"'(])\/(?:Users|home)\//.test(value),
  ],
  ["a URL with a query string", (value) => /https?:\/\/[^\s?#]*\?[^\s#]*=/i.test(value)],
  [
    "a secret or token",
    (value) =>
      /\bsk-[A-Za-z0-9_-]{16,}/.test(value) ||
      /\beyJ[A-Za-z0-9_-]{10,}/.test(value) ||
      /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}/.test(value) ||
      /\bgithub_pat_[A-Za-z0-9_]{20,}/.test(value) ||
      /\b[0-9a-fA-F]{32,}\b/.test(value) ||
      // A long base64-like run that mixes digits, upper case, and lower case (key-like, not a word).
      (value.match(/[A-Za-z0-9+/_=-]{40,}/g) ?? []).some(
        (run) => /\d/.test(run) && /[A-Z]/.test(run) && /[a-z]/.test(run),
      ),
  ],
];

/** Returns the labels of sensitive shapes found in a value (never the matching text itself). */
export function findSensitiveContent(value: string): string[] {
  return SENSITIVE_PATTERNS.filter(([, test]) => test(value)).map(([label]) => label);
}

/**
 * Validates one owner-provided provenance entry. Returns a list of problems (empty when valid).
 * Rejects e-mail addresses, local file paths, URLs with query strings, and secret-like values in
 * the free-text fields, so no personal data or credential is copied into the committed record.
 * Messages name the field and the kind of problem but never repeat the value.
 */
export function validateProvenanceEntry(entry: unknown): string[] {
  if (typeof entry !== "object" || entry === null || Array.isArray(entry)) {
    return ["entry must be an object"];
  }
  const record = entry as Record<string, unknown>;
  const problems: string[] = [];
  for (const field of PROVENANCE_FIELDS) {
    const value = record[field];
    if (typeof value !== "string" || value.trim() === "") {
      problems.push(`missing or empty "${field}"`);
    }
  }
  const allowed = new Set<string>([...PROVENANCE_FIELDS, "notes"]);
  for (const key of Object.keys(record)) {
    if (!allowed.has(key)) problems.push(`unexpected field "${key}"`);
  }
  for (const field of FREE_TEXT_FIELDS) {
    const value = record[field];
    if (typeof value !== "string") continue;
    for (const label of findSensitiveContent(value)) {
      problems.push(`"${field}" looks like it contains ${label}`);
    }
  }
  if (record.notes !== undefined && typeof record.notes !== "string") {
    problems.push(`"notes" must be a string`);
  }
  if (typeof record.generated_on === "string" && !/^\d{4}-\d{2}-\d{2}$/.test(record.generated_on)) {
    problems.push(`"generated_on" must be YYYY-MM-DD`);
  }
  if (
    typeof record.embedded_ai_provenance === "string" &&
    !["yes", "no", "unknown"].includes(record.embedded_ai_provenance)
  ) {
    problems.push(`"embedded_ai_provenance" must be "yes", "no", or "unknown"`);
  }
  return problems;
}

/** WebP quality steps tried in order until the encoded file fits its size budget. */
export function qualitySteps(start = 0.8, min = 0.5, step = 0.05): number[] {
  const steps: number[] = [];
  for (let quality = start; quality >= min - 1e-9; quality -= step) {
    steps.push(Math.round(quality * 100) / 100);
  }
  return steps;
}

/** True when `child` is `parent` or inside it (both absolute, already resolved). */
export function isInsideDir(parent: string, child: string): boolean {
  const rel = relative(parent, child);
  return rel === "" || (!rel.startsWith("..") && !isAbsolute(rel));
}

/**
 * Decides whether `outRoot` is an acceptable output root: the repository root itself, or a folder
 * outside the repository. Compares both the typed paths and the real paths, so a junction or
 * symbolic link outside the repository that points into it is refused. When `outRoot` does not
 * exist yet, the real path of its nearest existing ancestor is used.
 */
export function isAllowedOutRoot(
  repoRoot: string,
  outRoot: string,
  fs: Pick<OutputFs, "exists" | "realpath">,
): boolean {
  const typedOk = outRoot === repoRoot || !isInsideDir(repoRoot, outRoot);
  if (!typedOk) return false;
  let ancestor = outRoot;
  while (!fs.exists(ancestor)) {
    const up = dirname(ancestor);
    if (up === ancestor) return true; // Nothing on the path exists, so nothing can link into the repo.
    ancestor = up;
  }
  let realOut: string;
  let realRepo: string;
  try {
    realOut = join(fs.realpath(ancestor), relative(ancestor, outRoot));
    realRepo = fs.realpath(repoRoot);
  } catch {
    return false; // For example a dangling link: refuse rather than guess where it points.
  }
  return relative(realRepo, realOut) === "" || !isInsideDir(realRepo, realOut);
}

/** The file system functions `findUnsafeOutputParent` needs (injected so tests can fake them). */
export interface OutputFs {
  exists(path: string): boolean;
  isSymbolicLink(path: string): boolean;
  realpath(path: string): string;
}

/**
 * Checks every existing directory between `outRoot` and the output file's parent. Returns a
 * problem description when one is a symbolic link or junction, or when the real path of the parent
 * (or the nearest existing ancestor) resolves outside the real path of `outRoot`; otherwise
 * undefined. Call it before creating directories and again before writing.
 */
export function findUnsafeOutputParent(
  outRoot: string,
  outputFile: string,
  fs: OutputFs,
): string | undefined {
  const parent = dirname(outputFile);
  if (!isInsideDir(outRoot, parent)) return "output folder is outside the output root";
  // Nothing exists below a root that does not exist yet; it is checked again after creation.
  if (!fs.exists(outRoot)) return undefined;
  const parts = relative(outRoot, parent).split(sep).filter(Boolean);
  let current = outRoot;
  let deepestExisting = outRoot;
  for (const part of parts) {
    current = join(current, part);
    if (!fs.exists(current)) break;
    if (fs.isSymbolicLink(current)) {
      return `output folder ${relative(outRoot, current).split(sep).join("/")} is a symbolic link or junction`;
    }
    deepestExisting = current;
  }
  if (fs.exists(outputFile) && fs.isSymbolicLink(outputFile)) {
    return "output file is a symbolic link";
  }
  const realRoot = fs.realpath(outRoot);
  if (!isInsideDir(realRoot, fs.realpath(deepestExisting))) {
    return "output folder resolves outside the output root";
  }
  return undefined;
}
