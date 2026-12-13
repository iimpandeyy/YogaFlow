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
  /**
   * Required aspect ratio of the crop (practices: 4:3), or undefined when any aspect is allowed
   * (the hero keeps its own crop shape).
   */
  aspect?: { width: number; height: number };
  /** Largest output size: a bigger crop is scaled down to it; a smaller one is kept as is. */
  maxWidth: number;
  maxHeight: number;
  /** Smallest acceptable output size. Images are never upscaled, so a smaller crop is refused. */
  minWidth: number;
  minHeight: number;
  maxBytes: number;
}

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** Practice images: 4:3, at most 1280x960 and at least 640x480 (never upscaled). */
export const PRACTICE_OUTPUT = {
  width: 1280,
  height: 960,
  minWidth: 640,
  minHeight: 480,
  maxBytes: 180 * 1024,
} as const;
export const HERO_MAX_BYTES = 300 * 1024;
/** Hero crops are delivered at their native (cropped) size, never upscaled, and at least this. */
export const HERO_MIN_SIDE = 720;
/** The committed per-image crop configuration (source pixels). */
export const CROP_CONFIG_FILE = "scripts/image-crops.json";
export const INTAKE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"] as const;
export const PROVENANCE_FILE = "provenance.json";
/** Every committed WebP practice image must stay at or under this size (tests enforce it). */
export const WEBP_PRACTICE_TEST_MAX_BYTES = 250 * 1024;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * The two Home hero images (#57). Each comes from its own owner-provided source file and is
 * delivered at its native size, or at the size of its configured crop; it is never upscaled.
 */
export const HERO_TARGETS: OutputTarget[] = ["home-hero-desktop", "home-hero-mobile"].map(
  (name): OutputTarget => ({
    name,
    kind: "hero",
    output: `public/images/home/${name}.webp`,
    maxWidth: Number.POSITIVE_INFINITY,
    maxHeight: Number.POSITIVE_INFINITY,
    minWidth: HERO_MIN_SIDE,
    minHeight: HERO_MIN_SIDE,
    maxBytes: HERO_MAX_BYTES,
  }),
);

/** Builds the full list of expected outputs: one per seed practice slug plus the two hero crops. */
export function buildTargets(practiceSlugs: readonly string[]): OutputTarget[] {
  const practices = practiceSlugs.map((slug): OutputTarget => {
    if (!SLUG_PATTERN.test(slug)) throw new Error(`Invalid practice slug: ${slug}`);
    return {
      name: slug,
      kind: "practice",
      output: `public/images/practices/${slug}.webp`,
      aspect: { width: 4, height: 3 },
      maxWidth: PRACTICE_OUTPUT.width,
      maxHeight: PRACTICE_OUTPUT.height,
      minWidth: PRACTICE_OUTPUT.minWidth,
      minHeight: PRACTICE_OUTPUT.minHeight,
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

/** A crop as written in `scripts/image-crops.json`: source pixels, top-left origin. */
export interface CropConfigEntry {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** True when `height` is within 1 px of the height `width` needs for the aspect ratio. */
export function matchesAspect(
  width: number,
  height: number,
  aspect: { width: number; height: number },
): boolean {
  return Math.abs(height - (width * aspect.height) / aspect.width) <= 1;
}

/**
 * Validates the crop configuration: an object keyed by known target name, each value exactly
 * `{ x, y, w, h }` with non-negative integer offsets and positive integer sizes. Crops for
 * targets with a required aspect ratio (practices: 4:3) must match it within 1 px. Source bounds
 * and minimum size are checked per image by `planOutput`, which knows the source size.
 */
export function validateCropConfig(
  config: unknown,
  targets: readonly OutputTarget[],
): { crops: Map<string, CropConfigEntry>; problems: string[] } {
  const crops = new Map<string, CropConfigEntry>();
  const problems: string[] = [];
  if (typeof config !== "object" || config === null || Array.isArray(config)) {
    return { crops, problems: ["crop config must be an object keyed by image name"] };
  }
  const byName = new Map(targets.map((target) => [target.name, target]));
  for (const [name, value] of Object.entries(config as Record<string, unknown>)) {
    const target = byName.get(name);
    if (!target) {
      problems.push(`crop config names an unknown image: ${name}`);
      continue;
    }
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      problems.push(`${name}: crop must be an object with x, y, w, h`);
      continue;
    }
    const record = value as Record<string, unknown>;
    const keys = Object.keys(record).sort().join(",");
    if (keys !== "h,w,x,y") {
      problems.push(`${name}: crop must have exactly the fields x, y, w, h`);
      continue;
    }
    const { x, y, w, h } = record;
    const ints = [x, y, w, h].every((n) => Number.isInteger(n));
    if (
      !ints ||
      (x as number) < 0 ||
      (y as number) < 0 ||
      (w as number) <= 0 ||
      (h as number) <= 0
    ) {
      problems.push(`${name}: crop values must be integers (x, y >= 0; w, h > 0)`);
      continue;
    }
    const crop = { x, y, w, h } as CropConfigEntry;
    if (target.aspect && !matchesAspect(crop.w, crop.h, target.aspect)) {
      problems.push(
        `${name}: crop ${crop.w}x${crop.h} is not ${target.aspect.width}:${target.aspect.height} (within 1 px)`,
      );
      continue;
    }
    crops.set(name, crop);
  }
  return { crops, problems };
}

export interface OutputPlan {
  crop: CropRect;
  width: number;
  height: number;
}

/**
 * Decides the source crop and the output size for one image. Uses the configured crop when there
 * is one (it must lie inside the source), otherwise a centered crop to the required aspect (or
 * the whole source for a target without one). A crop larger than the maximum is scaled down to
 * it; a smaller crop is kept at its own size, so nothing is ever upscaled. Returns problems when
 * the crop is out of bounds or the output would be below the minimum size.
 */
export function planOutput(
  target: OutputTarget,
  source: { width: number; height: number },
  configured?: CropConfigEntry,
): { plan?: OutputPlan; problems: string[] } {
  const problems: string[] = [];
  let crop: CropRect;
  if (configured) {
    crop = { x: configured.x, y: configured.y, width: configured.w, height: configured.h };
    if (crop.x + crop.width > source.width || crop.y + crop.height > source.height) {
      problems.push(
        `crop ${crop.width}x${crop.height} at ${crop.x},${crop.y} lies outside the ${source.width}x${source.height} source`,
      );
      return { problems };
    }
  } else if (target.aspect) {
    crop = centerCrop(source.width, source.height, target.aspect.width, target.aspect.height);
  } else {
    crop = { x: 0, y: 0, width: source.width, height: source.height };
  }
  let width = crop.width;
  let height = crop.height;
  if (width > target.maxWidth || height > target.maxHeight) {
    const scale = Math.min(target.maxWidth / width, target.maxHeight / height);
    width = Math.round(width * scale);
    height = Math.round(height * scale);
  }
  if (width < target.minWidth || height < target.minHeight) {
    problems.push(
      `output ${width}x${height} is below the minimum ${target.minWidth}x${target.minHeight} (images are never upscaled)`,
    );
    return { problems };
  }
  return { plan: { crop, width, height }, problems };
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

const PLAIN_FILE_NAME = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

/**
 * Reads the owner's `provenance.json` in either accepted shape and returns its entries keyed by
 * intake file name:
 *   - `{ "files": { "<name>.png": { ...fields } } }` (the documented format), or
 *   - `{ "schema_version": 1, "assets": [{ "file": "<name>.png", ...fields }] }`.
 * Entries are returned without the `file` key, so they are validated with
 * `validateProvenanceEntry` exactly as before. Problems never repeat a field value; an invalid
 * file name is reported by its position only.
 */
export function normalizeProvenance(parsed: unknown): {
  entries: Map<string, unknown>;
  problems: string[];
} {
  const entries = new Map<string, unknown>();
  const problems: string[] = [];
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return { entries, problems: ["provenance must be a JSON object"] };
  }
  const root = parsed as Record<string, unknown>;
  const hasFiles = "files" in root;
  const hasAssets = "assets" in root;
  if (hasFiles === hasAssets) {
    return { entries, problems: ['provenance must have exactly one of "files" or "assets"'] };
  }
  if (hasFiles) {
    const unexpected = Object.keys(root).filter((key) => key !== "files");
    for (const key of unexpected) problems.push(`unexpected top-level field "${key}"`);
    const files = root.files;
    if (typeof files !== "object" || files === null || Array.isArray(files)) {
      problems.push('"files" must be an object keyed by file name');
      return { entries, problems };
    }
    for (const [file, entry] of Object.entries(files as Record<string, unknown>)) {
      if (!PLAIN_FILE_NAME.test(file)) {
        problems.push('"files" has a key that is not a plain file name');
        continue;
      }
      entries.set(file, entry);
    }
    return { entries, problems };
  }
  const unexpected = Object.keys(root).filter(
    (key) => key !== "assets" && key !== "schema_version",
  );
  for (const key of unexpected) problems.push(`unexpected top-level field "${key}"`);
  if (
    "schema_version" in root &&
    !(Number.isInteger(root.schema_version) && (root.schema_version as number) >= 1)
  ) {
    problems.push('"schema_version" must be a positive integer');
  }
  if (!Array.isArray(root.assets)) {
    problems.push('"assets" must be an array');
    return { entries, problems };
  }
  root.assets.forEach((asset: unknown, index: number) => {
    if (typeof asset !== "object" || asset === null || Array.isArray(asset)) {
      problems.push(`assets[${index}] must be an object`);
      return;
    }
    const { file, ...rest } = asset as Record<string, unknown>;
    if (typeof file !== "string" || !PLAIN_FILE_NAME.test(file)) {
      problems.push(`assets[${index}].file must be a plain file name`);
      return;
    }
    if (entries.has(file)) {
      problems.push(`assets[${index}] describes a file that is already described: ${file}`);
      return;
    }
    entries.set(file, rest);
  });
  return { entries, problems };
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
