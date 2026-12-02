# Practice Illustrations

> **Status:** Placeholder until the owner reviews them (RC-11, OQ-02). Issue #40 (YF-20); Yoga
> Library expansion Issue #50 (YF-23).

## Provenance

- The files in `public/images/practices/*.svg` are **original SVG illustrations**, authored
  directly as SVG code by the YogaFlow AI agent (no image generator, tracing, or source artwork)
  for YogaFlow. The first 12 were made on **2026-12-02** (#40). The 24 new Yoga illustrations
  (#50; owner decision 2026-12-03, Option A: one distinct original SVG per practice in the same
  style) were made on **2026-12-03**, so every one of the 30 Yoga practices has its own image.
- Each Yoga figure shows a beginner-friendly version of its pose that matches the practice's
  caution text: for example soft knees, a hand on the shin rather than the floor, a foot on the
  calf rather than the knee, small backbends, and props (a block, cushions, a wall) where the
  caution suggests them. Props use the terracotta accent color.
- No third-party sources: no stock art, icon sets, tracing, scraping, fonts, or external references.
- The files contain no text, scripts, embedded images, or remote links. A unit test
  (`tests/unit/practice-images.test.ts`) enforces this and the 6 KB size limit per file.
- Because the imagery is AI-made, every practice keeps `is_placeholder = true` and the visible
  Placeholder label until the owner reviews it. `image_attribution` stays
  "Placeholder graphic created for YogaFlow". The owner updates `image_attribution` and
  `is_placeholder` after reviewing the images.

## Visual language

One shared set: a soft gradient backdrop, gentle hills, a sun circle or glow, small leaves and dots,
and a mat line. Figures are stylized, non-anatomical silhouettes (round head, thick rounded limbs).

| Use | Colors |
|---|---|
| Figures | ink `#24443A`, highlight `#2F5D46` |
| Yoga | sage `#2F5D46`, light sage `#E6EFE9`, sand `#F7F3EC`, terracotta `#C9785A` |
| Breathwork | teal `#3E7C87`, light `#E3F0F1`, sand `#F7F3EC` |
| Meditation | lavender `#6B5B95`, light `#ECE8F4`, sand `#F7F3EC` |

The SVG root is `aria-hidden` with no title. The meaning comes from each practice's `image_alt`,
which the app renders as the image's alt text.

## Alt text (owner applies)

- The source of truth is `image_alt` in `supabase/seed/practices.json`; `supabase/seed.sql` is
  regenerated from it with `npm run seed:generate`.
- `supabase/migrations/20261202000000_practice_image_alt.sql` updates `image_alt` for the 12
  practices on a database that already has the seed. It is content-only and changes no schema.
- **Only the project owner** applies it, after review, by pasting it into the Supabase SQL Editor
  (test project first, then production), as described in [SUPABASE_SETUP.md](SUPABASE_SETUP.md).
  AI agents never apply it.
- The 24 new Yoga practices carry their `image_alt` in their own content migration,
  `supabase/migrations/20261203000000_yoga_library_expansion.sql` (#50), which the owner applies
  the same way.
