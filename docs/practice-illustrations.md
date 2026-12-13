# Practice Illustrations

> **Status:** Placeholder until the owner reviews them (RC-11, OQ-02). Issue #40 (YF-20); Yoga
> Library expansion Issue #50 (YF-23); Breathwork Library expansion Issue #51 (YF-24).
>
> **Superseded for display (Issue #56):** the app now shows the owner-provided, AI-generated WebP
> images in `public/images/practices/*.webp` (provenance in `docs/image-provenance.json`). The SVG
> illustrations described here stay in the repository as rollback and fallback
> (`supabase/rollbacks/20261209000000_practice_images_rollback.sql`).

## Provenance

- The files in `public/images/practices/*.svg` are **original SVG illustrations**, authored
  directly as SVG code by the YogaFlow AI agent (no image generator, tracing, or source artwork)
  for YogaFlow. The first 12 were made on **2026-12-02** (#40). The 24 new Yoga illustrations
  (#50; owner decision 2026-12-03, Option A: one distinct original SVG per practice in the same
  style) were made on **2026-12-03**, so every one of the 30 Yoga practices has its own image.
  The 5 new Breathwork illustrations (#51) were also made on **2026-12-03**. In total there are
  41 illustrations, one distinct image per practice (30 Yoga, 8 Breathwork, 3 Meditation).
- Each Yoga figure shows a beginner-friendly version of its pose that matches the practice's
  caution text: for example soft knees, a hand on the shin rather than the floor, a foot on the
  calf rather than the knee, and small backbends. Props (blocks, cushions, a wall) appear in
  several illustrations, in the terracotta accent color.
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

## Breathwork Library expansion (Issue #51, YF-24)

Owner decision 2026-12-03 grows Breathwork to 8 practices. The 5 new files were authored the same
way (original SVG code by the YogaFlow AI agent, no sources, same rules and tests) on
**2026-12-03**, and stay placeholders until the owner reviews them. Each uses the Breathwork palette,
the shared seated figure, and its own abstract breath motif:

| File | Motif |
|---|---|
| `coherent-breathing.svg` | Seated figure beside two smooth, even waves with equal rises and falls |
| `equal-breathing.svg` | Seated figure between two matching arcs, one rising (in) and one falling (out) |
| `three-part-breath.svg` | Seated figure beside three soft stacked bands (belly, ribs, chest) and a small upward arrow |
| `alternate-nostril-breathing.svg` | Seated figure with one hand near the face and a gentle alternating curve above |
| `humming-breath.svg` | Seated figure with closed eyes and soft concentric sound ripples |

Their text, `image_alt`, and placeholder fields are added by the content-only migration
`supabase/migrations/20261203000100_breathwork_library_expansion.sql`, which the owner applies
(see below); a unit test keeps it identical to the seed rows.

## Alt text (owner applies)

- The source of truth is `image_alt` in `supabase/seed/practices.json`; `supabase/seed.sql` is
  regenerated from it with `npm run seed:generate`.
- `supabase/migrations/20261202000000_practice_image_alt.sql` updates `image_alt` for the 12
  practices on a database that already has the seed. It is content-only and changes no schema.
- **Only the project owner** applies it, after review, by pasting it into the Supabase SQL Editor
  (test project first, then production), as described in [SUPABASE_SETUP.md](SUPABASE_SETUP.md).
  AI agents never apply it.
- The 24 new Yoga practices carry their `image_alt` in their own content migration,
  `supabase/migrations/20261203000000_yoga_library_expansion.sql` (#50), and the 5 new Breathwork
  practices in `supabase/migrations/20261203000100_breathwork_library_expansion.sql` (#51). The
  owner applies them the same way.
