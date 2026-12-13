/**
 * Owner-run image pipeline for the realistic-imagery increment (Issues #56 YF-26, #57 YF-27).
 *
 *   npm run images:prepare -- [--check] [--only slug,slug] [--intake <dir>] [--out <dir>]
 *   node scripts/prepare-practice-images.mjs [same options]
 *
 * Reads owner-provided source images from `image-intake/` (gitignored) together with
 * `image-intake/provenance.json`, validates them, and converts each one with Playwright's bundled
 * Chromium (an existing devDependency) through an HTML canvas:
 * Requires Node >= 24 (package.json "engines"): it imports the TypeScript helpers in
 * `scripts/image-pipeline.mts` directly, using Node's built-in type stripping.
 *
 *   - practices: crop to 4:3 (the crop in scripts/image-crops.json, else a centered crop), scaled
 *     down to at most 1280x960 and never upscaled (at least 640x480), WebP, at most 180 KB
 *     -> public/images/practices/<slug>.webp
 *   - Home hero: home-hero-desktop and home-hero-mobile, each cropped by scripts/image-crops.json
 *     (else the whole source) and kept at that native size, never upscaled, WebP, at most 300 KB
 *     -> public/images/home/<name>.webp
 * provenance.json may use the documented { "files": { ... } } shape or the
 * { "schema_version": 1, "assets": [{ "file": ..., ... }] } shape; both are validated alike.
 * It then updates the committed provenance record `docs/image-provenance.json`.
 *
 * Options:
 *   --check          Validate only; write nothing and do not start a browser.
 *   --only a,b       Process only these names (practice slugs or home-hero-desktop/-mobile).
 *   --intake <dir>   Read from another intake folder (default: <repo>/image-intake).
 *   --out <dir>      Write into another root instead of the repository (for dry runs). It must be
 *                    the repository root or a folder outside the repository.
 *
 * Safety: it reads only regular files directly inside the intake folder, writes only the
 * `.webp` outputs listed above and `docs/image-provenance.json` under the output root (refusing
 * any output folder that is a symbolic link or junction or resolves outside that root), never
 * touches the SVG placeholders, never connects to Supabase or any network service, and needs no
 * API key. Re-encoding drops all embedded metadata (EXIF, location, and C2PA); provenance is kept
 * in docs/image-provenance.json and in the owner's original files (docs/PRACTICE_IMAGE_PROMPTS.md).
 */
import { createHash } from "node:crypto";
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import {
  aspectDeviation,
  buildTargets,
  classifyIntakeFiles,
  CROP_CONFIG_FILE,
  extensionMatchesFormat,
  findUnsafeOutputParent,
  isAllowedOutRoot,
  isInsideDir as isInside,
  isWebp,
  normalizeProvenance,
  parseWebpDimensions,
  planOutput,
  PROVENANCE_FIELDS,
  PROVENANCE_FILE,
  qualitySteps,
  readImageInfo,
  validateCropConfig,
  validateProvenanceEntry,
} from "./image-pipeline.mts";

const REPO_ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const SEED_JSON = join(REPO_ROOT, "supabase", "seed", "practices.json");
const PROVENANCE_RECORD = "docs/image-provenance.json";
const ALLOWED_OUTPUT_DIRS = ["public/images/practices/", "public/images/home/"];
const ASPECT_WARNING = 0.1;

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

/** True when a directory entry exists, without following links (so dangling links count). */
function entryExists(path) {
  try {
    lstatSync(path);
    return true;
  } catch {
    return false;
  }
}

function kb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

const { values } = parseArgs({
  options: {
    check: { type: "boolean", default: false },
    only: { type: "string" },
    intake: { type: "string" },
    out: { type: "string" },
    help: { type: "boolean", default: false },
  },
  strict: true,
});

if (values.help) {
  console.log(
    "Usage: node scripts/prepare-practice-images.mjs [--check] [--only a,b] [--intake dir] [--out dir]",
  );
  process.exit(0);
}

const intakeDir = resolve(values.intake ?? join(REPO_ROOT, "image-intake"));
const outRoot = resolve(values.out ?? REPO_ROOT);
// Typed and real paths: a junction outside the repository that points into it is refused too.
if (
  !isAllowedOutRoot(REPO_ROOT, outRoot, {
    exists: (path) => entryExists(path),
    realpath: (path) => realpathSync.native(path),
  })
) {
  fail("--out must be the repository root or a folder outside the repository");
}
if (!existsSync(intakeDir) || !statSync(intakeDir).isDirectory()) {
  fail(`intake folder not found: ${intakeDir}`);
}

const seed = JSON.parse(readFileSync(SEED_JSON, "utf8"));
const seedRows = Array.isArray(seed) ? seed : seed.practices;
const targets = buildTargets(seedRows.map((row) => row.slug));
const targetByName = new Map(targets.map((target) => [target.name, target]));

const errors = [];
const warnings = [];

// Only regular files directly inside the intake folder are considered.
const entries = readdirSync(intakeDir, { withFileTypes: true });
const fileNames = [];
for (const entry of entries) {
  if (entry.isFile()) fileNames.push(entry.name);
  else if (entry.name !== ".gitkeep") warnings.push(`ignored non-file entry: ${entry.name}`);
}

const intake = classifyIntakeFiles(
  fileNames,
  targets.map((target) => target.name),
);
for (const file of intake.unknown) {
  if (file !== ".gitkeep") errors.push(`unrecognized file name: ${file}`);
}
for (const name of intake.duplicates) errors.push(`more than one source file for: ${name}`);

let selected = [...intake.matched.keys()];
if (values.only) {
  const only = values.only
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
  for (const name of only) {
    if (!targetByName.has(name)) errors.push(`--only names an unknown target: ${name}`);
    else if (!intake.matched.has(name))
      errors.push(`--only names a target with no intake file: ${name}`);
  }
  selected = selected.filter((name) => only.includes(name));
}
selected.sort();

// Committed per-image crops (source pixels).
let crops = new Map();
const cropConfigPath = join(REPO_ROOT, CROP_CONFIG_FILE);
if (existsSync(cropConfigPath)) {
  try {
    const result = validateCropConfig(JSON.parse(readFileSync(cropConfigPath, "utf8")), targets);
    crops = result.crops;
    for (const problem of result.problems) errors.push(`${CROP_CONFIG_FILE}: ${problem}`);
  } catch (error) {
    errors.push(`${CROP_CONFIG_FILE} is not valid JSON: ${error.message}`);
  }
}

// Owner-provided provenance for every source file.
let provenance = {};
const provenancePath = join(intakeDir, PROVENANCE_FILE);
if (existsSync(provenancePath)) {
  try {
    const parsed = JSON.parse(readFileSync(provenancePath, "utf8"));
    const result = normalizeProvenance(parsed);
    provenance = Object.fromEntries(result.entries);
    for (const problem of result.problems) errors.push(`${PROVENANCE_FILE}: ${problem}`);
  } catch (error) {
    errors.push(`${PROVENANCE_FILE} is not valid JSON: ${error.message}`);
  }
} else if (intake.matched.size > 0) {
  errors.push(`${PROVENANCE_FILE} is missing from the intake folder`);
}
// Warn only about entries whose file is truly absent; duplicate or unrecognized files that are
// present already get their own error above.
const intakeFiles = new Set(fileNames);
for (const file of Object.keys(provenance)) {
  if (!intakeFiles.has(file))
    warnings.push(`${PROVENANCE_FILE} describes a file that is not present: ${file}`);
}

const jobs = [];
for (const name of selected) {
  const target = targetByName.get(name);
  const file = intake.matched.get(name);
  const bytes = readFileSync(join(intakeDir, file));
  const info = readImageInfo(bytes);
  if (!info) {
    errors.push(`${file}: not a readable PNG, JPEG, or WebP image`);
    continue;
  }
  if (!extensionMatchesFormat(file, info.format)) {
    errors.push(`${file}: extension does not match its ${info.format.toUpperCase()} content`);
  }
  const configured = crops.get(name);
  const { plan, problems } = planOutput(target, info, configured);
  for (const problem of problems) errors.push(`${file}: ${problem}`);
  if (!configured && target.aspect) {
    const { width: aw, height: ah } = target.aspect;
    const deviation = aspectDeviation(info.width, info.height, aw, ah);
    if (deviation > ASPECT_WARNING) {
      warnings.push(
        `${file}: aspect ${(info.width / info.height).toFixed(3)} differs from ${aw}:${ah} by ${(deviation * 100).toFixed(0)}%; the center crop will remove part of the image`,
      );
    }
  }
  const record = provenance[file];
  if (record === undefined) {
    errors.push(`${file}: no entry in ${PROVENANCE_FILE}`);
  } else {
    for (const problem of validateProvenanceEntry(record)) {
      errors.push(`${file}: ${PROVENANCE_FILE} ${problem}`);
    }
  }
  if (plan) jobs.push({ target, file, bytes, info, record, plan });
}

console.log(`Intake: ${intakeDir}`);
console.log(`Output root: ${outRoot}${values.check ? " (check only, nothing written)" : ""}`);
console.log(
  `Matched ${intake.matched.size} of ${targets.length} expected files; selected ${jobs.length}.`,
);
if (intake.missing.length > 0) {
  console.log(`Missing (${intake.missing.length}): ${intake.missing.join(", ")}`);
}
for (const warning of warnings) console.warn(`warning: ${warning}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`error: ${error}`);
  console.error(`${errors.length} error(s); nothing was written.`);
  process.exit(1);
}
if (values.check) {
  console.log("Check passed.");
  process.exit(0);
}
if (jobs.length === 0) {
  console.log("Nothing to convert.");
  process.exit(0);
}

function outputPath(target) {
  const rel = target.output;
  if (!rel.endsWith(".webp") || !ALLOWED_OUTPUT_DIRS.some((dir) => rel.startsWith(dir))) {
    throw new Error(`refusing to write unexpected output path: ${rel}`);
  }
  const absolute = resolve(outRoot, rel);
  if (!isInside(outRoot, absolute)) throw new Error(`refusing to write outside ${outRoot}: ${rel}`);
  return absolute;
}

const OUTPUT_FS = {
  exists: (path) => entryExists(path),
  isSymbolicLink: (path) => lstatSync(path).isSymbolicLink(),
  realpath: (path) => realpathSync.native(path),
};

function assertSafeOutput(path) {
  const problem = findUnsafeOutputParent(outRoot, path, OUTPUT_FS);
  if (problem) {
    throw new Error(
      `refusing to write ${relative(outRoot, path).split(sep).join("/")}: ${problem}`,
    );
  }
}

/** Re-checks the folders before and after creating them, then writes the file. */
function safeWrite(path, data) {
  assertSafeOutput(path);
  mkdirSync(dirname(path), { recursive: true });
  assertSafeOutput(path);
  writeFileSync(path, data);
}

const recordPath = resolve(outRoot, PROVENANCE_RECORD);
// Pre-flight: refuse before converting anything if an output location is unsafe.
try {
  for (const job of jobs) assertSafeOutput(outputPath(job.target));
  assertSafeOutput(recordPath);
} catch (error) {
  fail(`${error.message}; nothing was written.`);
}

const MIME = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp" };
const { chromium } = await import("@playwright/test");
const browser = await chromium.launch({ headless: true });
const results = [];
const failures = [];
try {
  const page = await browser.newPage();
  for (const job of jobs) {
    const { target } = job;
    const { crop, width, height } = job.plan;
    const encoded = await page.evaluate(
      async ({ base64, mime, crop, width, height, qualities, maxBytes }) => {
        const binary = atob(base64);
        const data = new Uint8Array(binary.length);
        for (let i = 0; i < binary.length; i += 1) data[i] = binary.charCodeAt(i);
        const bitmap = await createImageBitmap(new Blob([data], { type: mime }));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.drawImage(bitmap, crop.x, crop.y, crop.width, crop.height, 0, 0, width, height);
        bitmap.close();
        let best;
        for (const quality of qualities) {
          const blob = await new Promise((done) => canvas.toBlob(done, "image/webp", quality));
          if (!blob || blob.type !== "image/webp")
            throw new Error("WebP encoding is not available");
          best = { blob, quality };
          if (blob.size <= maxBytes) break;
        }
        const buffer = new Uint8Array(await best.blob.arrayBuffer());
        let out = "";
        for (let i = 0; i < buffer.length; i += 0x8000) {
          out += String.fromCharCode(...buffer.subarray(i, i + 0x8000));
        }
        return { base64: btoa(out), quality: best.quality };
      },
      {
        base64: job.bytes.toString("base64"),
        mime: MIME[job.info.format],
        crop,
        width,
        height,
        qualities: qualitySteps(),
        maxBytes: target.maxBytes,
      },
    );
    const output = Buffer.from(encoded.base64, "base64");
    const dims = parseWebpDimensions(output);
    if (!isWebp(output) || !dims || dims.width !== width || dims.height !== height) {
      failures.push(`${job.file}: encoded output is not a ${width}x${height} WebP`);
      continue;
    }
    if (output.length > target.maxBytes) {
      failures.push(
        `${job.file}: ${kb(output.length)} exceeds ${kb(target.maxBytes)} even at quality ${encoded.quality}`,
      );
      continue;
    }
    results.push({ job, output, quality: encoded.quality, crop, width, height });
  }
} finally {
  await browser.close();
}
if (failures.length > 0) {
  for (const failure of failures) console.error(`error: ${failure}`);
  console.error(`${failures.length} conversion failure(s); nothing was written.`);
  process.exit(1);
}

// Everything converted and verified: write the outputs, then the provenance record.
const prepared = new Date().toISOString().slice(0, 10);
let assets = [];
if (existsSync(recordPath)) assets = JSON.parse(readFileSync(recordPath, "utf8")).assets ?? [];
const byName = new Map(assets.map((asset) => [asset.name, asset]));

// If a write fails partway, report exactly what was already written so it can be cleaned up.
const written = [];
function failAfterPartialWrite(error) {
  console.error(`error: ${error.message}`);
  console.error(
    written.length > 0
      ? `Files already written (remove or re-run to replace): ${written.join(", ")}`
      : "No image files were written.",
  );
  console.error(`${PROVENANCE_RECORD} was not updated.`);
  process.exit(1);
}

for (const { job, output, quality, crop, width, height } of results) {
  try {
    safeWrite(outputPath(job.target), output);
  } catch (error) {
    failAfterPartialWrite(error);
  }
  written.push(job.target.output);
  const owner = Object.fromEntries(PROVENANCE_FIELDS.map((field) => [field, job.record[field]]));
  if (typeof job.record.notes === "string" && job.record.notes.trim() !== "") {
    owner.notes = job.record.notes;
  }
  byName.set(job.target.name, {
    name: job.target.name,
    kind: job.target.kind,
    output: job.target.output,
    width,
    height,
    bytes: output.length,
    sha256: sha256(output),
    webp_quality: quality,
    source_file: job.file,
    source_sha256: sha256(job.bytes),
    source_width: job.info.width,
    source_height: job.info.height,
    crop,
    prepared_on: prepared,
    ...owner,
  });
}

const record = {
  description:
    "Provenance of the realistic WebP images (Issues #56, #57). Generated by scripts/prepare-practice-images.mjs from the owner's provenance.json. Re-encoding removes embedded metadata, including any C2PA data; the owner keeps the original files.",
  assets: [...byName.values()].sort((a, b) => a.name.localeCompare(b.name)),
};
try {
  safeWrite(recordPath, `${JSON.stringify(record, null, 2)}\n`);
} catch (error) {
  failAfterPartialWrite(error);
}

console.log("\nName                              Size       Quality  Output");
for (const { job, output, quality } of results) {
  console.log(
    `${job.target.name.padEnd(34)}${kb(output.length).padEnd(11)}${String(quality).padEnd(9)}${job.target.output}`,
  );
}
const total = results.reduce((sum, result) => sum + result.output.length, 0);
console.log(`\nWrote ${results.length} file(s), ${kb(total)} in total.`);
console.log(`Updated ${relative(outRoot, recordPath).split(sep).join("/")}.`);
