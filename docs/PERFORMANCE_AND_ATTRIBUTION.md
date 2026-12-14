# Performance and attribution audit (v1.0)

Issue #20 (YF-15; SDD RC-08, RC-11, OQ-02). Measured on 2026-12-15 against the `dev` code, which
matches the released `main` except for documentation and the #21 test setup. No application code was
changed for this audit.

## 1. Lighthouse results

**Method.** Lighthouse 12.8.2, run through `npx` (not added to `package.json`; owner decision
2026-12-15). It ran against a local production build (`npm run build` and `next start`) reading the
41 practices from the read-only local stand-in (`tests/e2e/support/postgrest-stand-in.mjs`), with
Playwright's Chromium, headless. "Mobile" is Lighthouse's default mobile emulation (simulated slow 4G
and 4× CPU slowdown); "desktop" is `--preset=desktop`. The production site could not be measured
because it is behind Vercel Authentication.

**Two runs.** Run 1 overlapped with other build and test jobs on the same Windows machine. Run 2 was taken
when the machine was otherwise idle and is the recorded result. Run 2 is not better on every page:
the Tree Pose page on mobile (84 vs 73) and the Yoga Library on desktop (83 vs 75) scored higher in
run 1. On a single laptop, scores vary by roughly ±10 points between runs, mostly through Total
Blocking Time (TBT), so read them as a range rather than exact values.

| Page | Mode | Performance (run 2) | FCP | LCP | TBT | CLS | Speed Index | Page weight | Run 1 score |
|---|---|---|---|---|---|---|---|---|---|
| Home `/` | Mobile | **77** | 0.9 s | 3.4 s | 550 ms | 0 | 2.4 s | 338 KiB | 57 |
| Home `/` | Desktop | **77** | 0.3 s | 0.7 s | 520 ms | 0 | 1.2 s | 340 KiB | 64 |
| Yoga Library `/yoga` | Mobile | **68** | 0.9 s | 2.8 s | 1,930 ms | 0 | 2.2 s | 400 KiB | 61 |
| Yoga Library `/yoga` | Desktop | **75** | 0.3 s | 0.9 s | 610 ms | 0 | 1.1 s | 756 KiB | 83 |
| Detail `/yoga/tree-pose` | Mobile | **73** | 0.9 s | 2.6 s | 1,070 ms | 0.062 | 2.4 s | 209 KiB | 84 |
| Detail `/yoga/tree-pose` | Desktop | **74** | 0.3 s | 0.7 s | 290 ms | 0.275 | 1.0 s | 226 KiB | 59 |

**Reading the results.**

- Paint is fast everywhere: first contentful paint 0.3 s (desktop) to 0.9 s (mobile), and the
  largest contentful paint is under 1 s on desktop.
- Scores are held back mainly by Total Blocking Time, the JavaScript the page runs as it starts.
  It is highest on the Yoga Library on mobile, where search and filters for 30 practices start up.
- The Tree Pose page on desktop has a layout shift of 0.275, above the 0.1 "good" threshold
  (0.062 on mobile). Lighthouse attributes the shift to the site footer, which moves down as the
  page content streams in after the loading state. Fixing it would be a code change, so it is
  recorded as a known limitation.

## 2. Page weight before and after the realistic images

**Not measured at the time.** No page weight was recorded before the realistic images replaced the
SVG illustrations (#56, 2026-12-13). The numbers below rebuild the *image* part from the files in
git history; they are not a browser measurement of the old pages.

| | Before (commit `578b7a5`, SVG illustrations) | After (WebP photos, measured) |
|---|---|---|
| Images for the 30 Yoga practices | 66,091 bytes (65 KiB) of SVG, served as-is | WebP source files total 1,689,510 bytes (1.6 MiB). The `/yoga` page loads resized copies through Next.js image optimization: **522 KiB of images on desktop and 200 KiB on mobile**, of 756 KiB and 400 KiB in total. Cards below the first screen load lazily as the user scrolls. |

The realistic photos make the Yoga Library heavier than the earlier SVG illustrations. This
trade-off follows from the owner's decision to use realistic images (#56). The images are WebP
(the largest is 87,224 bytes), resized per screen width, and lazy-loaded, and the Home hero image
is preloaded.

## 3. Rendering and loading feedback

Practice detail pages, Favorites, and Routine use per-request rendering
(`export const dynamic = "force-dynamic"`). The libraries read Supabase on the server for each
request. With this approach:

- the owner's content migrations show up at once, without a redeploy;
- the build does not depend on Supabase being reachable (ARCHITECTURE §10, item 1).

Every route except Home has a `loading.tsx` loading state; Home shows Suspense fallbacks for its
content counts (`components/home/home-hero.tsx`, `components/home/explore-practices.tsx`). Users
see feedback while content loads. Moving
to static generation or revalidation is possible later but needs a human decision
(ARCHITECTURE §10); this audit changes no code.

## 4. Attribution audit

Every seed record and every shipped asset is covered. Counts come from the repository on
2026-12-15.

| Item | Count | Covered | Source and status |
|---|---|---|---|
| Practice content records (`supabase/seed/practices.json`) | 41 | 41/41 | All carry `source` "Created for the YogaFlow course project with AI assistance.", `license` "Not yet approved for public release; pending review by the YogaFlow project owner.", and `is_placeholder = true`. |
| Practice photos `public/images/practices/*.webp` | 41 | 41/41 | Created with OpenAI ChatGPT image generation for YogaFlow. Each is in `docs/image-provenance.json` with source and output SHA-256, dimensions, dates, and generator. `image_attribution` is set on all 41 records. |
| Home hero images `public/images/home/*.webp` | 2 | 2/2 | Same generator; in `docs/image-provenance.json` (`kind: hero`). |
| Practice illustrations `public/images/practices/*.svg` | 41 | 41/41 | Original SVG code written for YogaFlow by the AI agent; no third-party sources (`docs/practice-illustrations.md`). Kept as fallback; Tree Pose's is shown with its steps. |
| App icons `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png` | 3 | 3/3 | Original lotus mark made for YogaFlow (commit `5fcaa7b`). |
| Interface icons and decorations (inline SVG in components, for example `components/layout/icons.tsx`, `components/home/landscape.tsx`, `components/practice/*-decor.tsx`, `components/routine/routine-decor.tsx`) | — | all | Written in code for YogaFlow; nothing imported; no icon library. |
| Fonts | 0 | — | System font stacks only; no web fonts (`app/globals.css`). |
| Third-party text or images | 0 | — | None used. Nothing was scraped. |

**Placeholder status:** every practice's text and image is AI-assisted and **not yet reviewed by a
person**. They stay marked as placeholders (`is_placeholder = true`, the license line, and the note
on each detail page) until the owner's formal review (#22). No unlicensed third-party image is
presented as a final asset.

## 5. Acceptance criteria (#20)

| Criterion | Result |
|---|---|
| Images optimized and responsive; page weight before and after recorded | Met, with the gap stated: images are WebP, responsive, and lazy-loaded. The "after" weight is measured; the "before" image weight is rebuilt from git history because no measurement was taken at the time (§2). |
| Static generation or caching where practical; loading feedback otherwise | Met through the "otherwise" branch: per-request reads with a loading state on every route (§3). Caching stays an open ARCHITECTURE §10 item. |
| Attribution covers 100% of seed records and assets; unlicensed items marked placeholder | Met (§4). |
| Lighthouse result for Home, a library page, and a detail page | Met (§1). |
