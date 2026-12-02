-- YogaFlow practice illustration alt text (Issue #40, YF-20; RC-08, RC-11; OQ-02).
--
-- CONTENT-ONLY change: updates image_alt for the 12 seed practices to describe the new original
-- SVG illustrations in public/images/practices/. It changes no schema, constraint, policy, or
-- privilege, and it leaves is_placeholder and every other column as they are.
--
-- Applied ONLY by the project owner, after review, by pasting into the Supabase SQL Editor
-- (see docs/SUPABASE_SETUP.md and docs/practice-illustrations.md). AI agents never apply this to
-- any Supabase project. Safe to re-run. supabase/seed/practices.json and supabase/seed.sql carry
-- the same text, and a unit test keeps them in sync.

begin;

update public.practices
  set image_alt = 'Illustration of a person standing tall in Mountain Pose, arms relaxed at their sides'
  where slug = 'mountain-pose';

update public.practices
  set image_alt = 'Illustration of a person in Child''s Pose, kneeling and folded forward with forehead on the mat and arms reaching ahead'
  where slug = 'childs-pose';

update public.practices
  set image_alt = 'Illustration of a person on hands and knees with a gently rounded back, moving through Cat-Cow'
  where slug = 'cat-cow';

update public.practices
  set image_alt = 'Illustration of a person in Downward-Facing Dog, hands and feet on the mat with hips lifted into an upside-down V'
  where slug = 'downward-facing-dog';

update public.practices
  set image_alt = 'Illustration of a person in Warrior II with feet wide apart, front knee bent, and arms stretched out to the sides'
  where slug = 'warrior-ii';

update public.practices
  set image_alt = 'Illustration of a person in Plank Pose, body in one straight line from head to heels, supported on hands and toes'
  where slug = 'plank-pose';

update public.practices
  set image_alt = 'Illustration of a person lying on their back with knees bent and a hand on the belly, with soft waves rising above'
  where slug = 'belly-breathing';

update public.practices
  set image_alt = 'Illustration of a rounded square path with arrows on all four sides circling a calm center, showing four equal parts of a breath'
  where slug = 'box-breathing';

update public.practices
  set image_alt = 'Illustration of a breath curve with a short rise for the breath in and a longer, gentler fall for the breath out'
  where slug = 'extended-exhale-breathing';

update public.practices
  set image_alt = 'Illustration of a person sitting cross-legged with hands resting on the knees, surrounded by a soft glow'
  where slug = 'breath-awareness-meditation';

update public.practices
  set image_alt = 'Illustration of a person lying on their back while a gentle band of light moves slowly along the body'
  where slug = 'body-scan-meditation';

update public.practices
  set image_alt = 'Illustration of a person sitting cross-legged with hands at the chest beneath a softly glowing heart'
  where slug = 'loving-kindness-meditation';

commit;
