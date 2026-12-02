-- YogaFlow Breathwork Library expansion (Issue #51, YF-24; owner decision 2026-12-03:
-- 30 Yoga, 8 Breathwork, 3 Meditation).
--
-- CONTENT-ONLY change: adds the 5 new Breathwork practices (Coherent Breathing, Equal Breathing,
-- Three-Part Breath, Gentle Alternate Nostril Breathing, Humming Breath). It changes no schema,
-- constraint, policy, RLS setting, or privilege. Upsert by slug, so it is safe to re-run.
--
-- Applied ONLY by the project owner, after review, by pasting into the Supabase SQL Editor
-- (test project first, then production). Independent of the Yoga expansion migration; may be
-- applied before or after it.
-- AI agents never apply this to any Supabase project. The rows match
-- supabase/seed/practices.json and supabase/seed.sql exactly, and a unit test keeps them in sync.
-- All text is AI-written draft content and stays is_placeholder = true until a human reviews it.

begin;

insert into public.practices (
  slug,
  title,
  type,
  difficulty,
  body_focus,
  summary,
  instructions,
  benefits,
  caution,
  image_path,
  image_alt,
  source,
  license,
  image_attribution,
  is_placeholder
)
values
  (
    'coherent-breathing',
    'Coherent Breathing',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A slow, even breathing rhythm, also called resonant breathing, in which each breath in and out lasts about five seconds.',
    array[
      'Sit comfortably or lie down and let your shoulders relax.',
      'Breathe in gently through your nose for about five seconds.',
      'Breathe out gently through your nose for about the same length of time as your breath in.',
      'Let each breath flow smoothly into the next, without pausing or straining.',
      'Continue for two to three minutes, then let your breathing return to its natural rhythm.'
    ]::text[],
    'Gives the mind a smooth, even rhythm to follow.',
    'Choose a pace that feels easy, and use shorter breaths if the longer ones feel like effort. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/coherent-breathing.svg',
    'Illustration of a person sitting cross-legged beside two smooth, even waves that rise and fall at a steady pace',
    'YogaFlow draft text (AI-written, not yet human-reviewed)',
    'Placeholder: not licensed for release until human review',
    'Placeholder graphic created for YogaFlow',
    true
  ),
  (
    'equal-breathing',
    'Equal Breathing',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A simple breathing pattern in which each breath in and each breath out lasts for the same count of four, with no holds.',
    array[
      'Sit upright in a comfortable position and relax your shoulders.',
      'Breathe in through your nose for a slow count of four.',
      'Without holding, breathe out through your nose for a slow count of four.',
      'Keep the breath smooth and quiet so the breath in and the breath out feel equal.',
      'Continue for one to three minutes, then return to your natural breathing.'
    ]::text[],
    'Gives the mind a simple, balanced rhythm to follow.',
    'Use a shorter count if four feels like effort, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/equal-breathing.svg',
    'Illustration of a person sitting upright between two matching arcs, one for the breath in and one for the breath out',
    'YogaFlow draft text (AI-written, not yet human-reviewed)',
    'Placeholder: not licensed for release until human review',
    'Placeholder graphic created for YogaFlow',
    true
  ),
  (
    'three-part-breath',
    'Three-Part Breath',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A gentle breathing practice that fills the belly, ribs, and chest in turn, then empties them in reverse.',
    array[
      'Sit comfortably with a tall, relaxed spine, or lie on your back with your knees bent.',
      'Breathe in slowly through your nose and let your belly gently rise.',
      'Keep breathing in softly as your ribs widen, then let the breath reach your upper chest.',
      'Breathe out slowly, letting the chest soften first, then the ribs, then the belly.',
      'Continue for five to ten easy rounds, then return to your natural breathing.'
    ]::text[],
    'Brings gentle attention to the breath as it moves through the body.',
    'Keep each part small and easy, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/three-part-breath.svg',
    'Illustration of a person sitting cross-legged beside three soft, stacked bands for the belly, ribs, and chest, with a small arrow pointing upward',
    'YogaFlow draft text (AI-written, not yet human-reviewed)',
    'Placeholder: not licensed for release until human review',
    'Placeholder graphic created for YogaFlow',
    true
  ),
  (
    'alternate-nostril-breathing',
    'Gentle Alternate Nostril Breathing',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A slow, easy breathing practice that moves the breath between the left and right nostrils, with no breath holding.',
    array[
      'Sit upright in a comfortable position. These steps use the right hand, but use whichever hand is comfortable, and rest the other hand in your lap.',
      'Gently close your right nostril with your right thumb and breathe in slowly through your left nostril.',
      'Close your left nostril with your right ring finger, release your thumb, and breathe out slowly through your right nostril.',
      'Breathe in slowly through your right nostril, then close it with your thumb, release your ring finger, and breathe out slowly through your left nostril.',
      'Continue for five to ten easy rounds without holding the breath, then rest your hand and breathe normally.'
    ]::text[],
    'Offers a slow, steady pattern to follow and a moment of quiet focus.',
    'Keep the breath slow and easy, never force it, and do not hold the breath. If your nose feels blocked, skip this practice for now and breathe normally. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/alternate-nostril-breathing.svg',
    'Illustration of a person sitting upright with one hand raised near the face and a gentle curve weaving from side to side above them',
    'YogaFlow draft text (AI-written, not yet human-reviewed)',
    'Placeholder: not licensed for release until human review',
    'Placeholder graphic created for YogaFlow',
    true
  ),
  (
    'humming-breath',
    'Humming Breath',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A gentle breathing practice of making a soft, low humming sound on each slow breath out.',
    array[
      'Sit comfortably with a tall, relaxed spine, and close your eyes or keep a soft gaze.',
      'Breathe in slowly and gently through your nose. If breathing in through your nose is uncomfortable, breathe in gently through your mouth.',
      'With your lips lightly closed, breathe out slowly while making a soft, low humming sound.',
      'Let the hum last only as long as feels easy, then breathe in again without rushing.',
      'Continue for five to ten rounds, then sit quietly for a few natural breaths.'
    ]::text[],
    'Gives your attention a soft sound to rest on and encourages an unhurried breath out.',
    'Keep the hum soft and quiet, and never push the breath out to make it longer. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/humming-breath.svg',
    'Illustration of a person sitting cross-legged with eyes closed and soft, rounded sound ripples spreading outward',
    'YogaFlow draft text (AI-written, not yet human-reviewed)',
    'Placeholder: not licensed for release until human review',
    'Placeholder graphic created for YogaFlow',
    true
  )
on conflict (slug) do update set
  title = excluded.title,
  type = excluded.type,
  difficulty = excluded.difficulty,
  body_focus = excluded.body_focus,
  summary = excluded.summary,
  instructions = excluded.instructions,
  benefits = excluded.benefits,
  caution = excluded.caution,
  image_path = excluded.image_path,
  image_alt = excluded.image_alt,
  source = excluded.source,
  license = excluded.license,
  image_attribution = excluded.image_attribution,
  is_placeholder = excluded.is_placeholder;

commit;
