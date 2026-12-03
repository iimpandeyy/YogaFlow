-- YogaFlow pilot practice images (Issue #56, YF-26; RC-08, RC-11; OQ-02).
--
-- PROPOSED. NOT APPLIED. The project owner reviews it and applies it later, by pasting it into
-- the Supabase SQL Editor (see docs/SUPABASE_SETUP.md). AI agents never apply this to any
-- Supabase project.
--
-- CONTENT-ONLY change: points 7 practices at their owner-provided, AI-generated WebP images in
-- public/images/practices/ (shown in full, 4:3) and updates their alt text and image attribution.
-- It sets only image_path, image_alt, and image_attribution. It changes no schema, constraint,
-- policy, or privilege, and it leaves is_placeholder and every practice text column as they are.
--
-- Owner-approved exception (2026-12-04, POLICY §2): these images are shown in full, including
-- text printed inside them (for example "Reduces Stress & Anxiety", "Calms the Nervous System").
-- The printed statements are part of owner-approved designed visuals, not YogaFlow practice
-- content; the practice text still makes no such claims, the alt text does not repeat them, and
-- the general-wellness disclaimer (not medical advice) remains on every page.
--
-- The original SVG illustrations stay in the repository; to roll back, re-run the matching
-- updates from supabase/migrations/20261202000000_practice_image_alt.sql and
-- 20261203000000_yoga_library_expansion.sql (image_alt) with the .svg image_path and the previous
-- image_attribution. Safe to re-run. supabase/seed/practices.json and supabase/seed.sql carry the
-- same values, and a unit test keeps them in sync.

begin;

update public.practices
  set image_path = '/images/practices/mountain-pose.webp',
      image_alt = 'AI-generated wellness graphic of a man standing in Mountain Pose on a green mat in a sunlit studio, with the pose name and icons',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'mountain-pose';

update public.practices
  set image_path = '/images/practices/warrior-ii.webp',
      image_alt = 'AI-generated wellness graphic of a man in Warrior II on a green mat in a sunlit studio, feet wide apart, front knee bent and arms stretched out to the sides, with the pose name and icons',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'warrior-ii';

update public.practices
  set image_path = '/images/practices/tree-pose.webp',
      image_alt = 'AI-generated wellness graphic of a man balancing in Tree Pose on one leg on a green mat in a sunlit studio, palms pressed together at the chest, with the pose name and icons',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'tree-pose';

update public.practices
  set image_path = '/images/practices/downward-facing-dog.webp',
      image_alt = 'AI-generated wellness graphic of a man in Downward-Facing Dog, hips lifted in an upside-down V on a green mat in a sunlit studio, with the pose name and icons',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'downward-facing-dog';

update public.practices
  set image_path = '/images/practices/belly-breathing.webp',
      image_alt = 'AI-generated wellness graphic of a man sitting cross-legged on a green mat in a sunlit studio with one hand on his chest and one on his belly, with the practice name and icons',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'belly-breathing';

update public.practices
  set image_path = '/images/practices/box-breathing.webp',
      image_alt = 'AI-generated wellness graphic of a man sitting cross-legged with eyes closed on a green mat in a sunlit studio, beside a square diagram of the inhale, hold, exhale, and hold steps of four counts each, with the practice name and icons',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'box-breathing';

update public.practices
  set image_path = '/images/practices/body-scan-meditation.webp',
      image_alt = 'AI-generated wellness graphic of a man lying on his back on a mat with his head on a bolster in a sunlit studio, below a softly glowing outline of a human figure, with the practice name and icons',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'body-scan-meditation';

commit;
