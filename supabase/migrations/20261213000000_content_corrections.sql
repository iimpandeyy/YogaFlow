-- YogaFlow content corrections (Issue #56 release preparation; RC-01, RC-03, RC-11).
--
-- PROPOSED. NOT APPLIED. The project owner reviews it and applies it later, by pasting it into
-- the Supabase SQL Editor after 20261209000000_practice_images.sql (see docs/SUPABASE_SETUP.md).
-- AI agents never apply this to any Supabase project.
--
-- CONTENT-ONLY change, prepared from the owner's 2026-12-13 decisions (docs/RELEASE_CONTENT_REVIEW.md
-- sections B, D, and F): text that matches the kept images (Figure Four Stretch, Extended Side Angle,
-- Mountain Pose, Low Lunge), the Loving-Kindness Meditation eyes step, one consistent Breathwork
-- caution sentence, Chair Pose benefits, and accurate source and license wording on the 41 rows.
-- It still marks no practice as reviewed: is_placeholder stays true. It sets only the listed
-- columns of the listed rows and changes no schema, constraint, policy, or privilege.
--
-- To roll back, run the proposed supabase/rollbacks/20261213000000_content_corrections_rollback.sql,
-- which restores the previous values of exactly these columns. Safe to re-run.
-- supabase/seed/practices.json and supabase/seed.sql carry the same values, and a unit test keeps
-- them in sync.

begin;

update public.practices
  set instructions = array[
      'Stand with your feet together or hip-width apart.',
      'Spread your toes and press evenly through both feet.',
      'Lengthen through the top of your head and relax your shoulders away from your ears.',
      'Let your arms hang naturally with your palms facing forward or in toward your body.',
      'Breathe slowly and evenly for five to eight breaths.'
    ]::text[],
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'mountain-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'childs-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'cat-cow';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'downward-facing-dog';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'warrior-ii';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'plank-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'warrior-i';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'triangle-pose';

update public.practices
  set caution = 'Rest your forearm on your thigh, and lower your hand to a block or the floor only if that feels easy. Shorten your stance if it feels too deep. Lower your top arm if your shoulder tires. Stop if you feel pain.',
    instructions = array[
      'Stand with your feet wide apart and turn your right foot to point forward along the mat.',
      'Bend your right knee so it points over your right ankle, keeping your back leg straight.',
      'Lean your upper body toward your right leg and rest your right forearm on your right thigh. If that feels easy, you can lower your right hand to a block or the floor beside your right foot.',
      'Reach your left arm up and over your ear so your body makes one long line from your back foot to your fingertips.',
      'Breathe for three to five breaths, then press into your feet to come up and repeat on the other side.'
    ]::text[],
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'extended-side-angle';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'tree-pose';

update public.practices
  set benefits = 'Builds strength in the legs and core.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'chair-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'high-lunge';

update public.practices
  set instructions = array[
      'Start on your hands and knees and step your right foot forward between your hands.',
      'Lower your left knee to the mat and slide it back a little.',
      'Lift your upper body and rest your hands on your right thigh, or reach your arms overhead if you feel steady.',
      'Let your hips move gently forward until you feel a stretch at the front of your left hip.',
      'Breathe for three to five breaths, then step back to your hands and knees and repeat on the other side.'
    ]::text[],
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'low-lunge';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'garland-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'half-split';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'gate-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'puppy-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'cobra-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'sphinx-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'locust-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'bridge-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'staff-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'easy-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'butterfly-pose';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'seated-forward-fold';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'supine-twist';

update public.practices
  set summary = 'A seated hip opener, with one ankle crossed over the opposite knee.',
    caution = 'Sit on a folded blanket or cushion if sitting upright is hard. Keep your bottom foot on the floor and flex the foot of your crossed leg. Draw your knee in only as far as feels comfortable. Stop if you feel pain in your knees, hips, or back.',
    instructions = array[
      'Sit on your mat with your knees bent and your feet flat on the mat.',
      'Cross your right ankle over your left knee and let your right knee open to the side.',
      'Sit tall and hold your left shin, or place your hands on the mat behind you for support.',
      'Stay here, or gently draw your left knee toward your chest, only as far as feels comfortable.',
      'Breathe for five to eight breaths, then uncross your legs and repeat on the other side.'
    ]::text[],
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'figure-four-stretch';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'happy-baby';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'reclined-bound-angle';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'legs-up-the-wall';

update public.practices
  set caution = 'Keep the breath gentle and never force it. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'belly-breathing';

update public.practices
  set caution = 'Shorten the counts or skip the holds if they feel uncomfortable. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'box-breathing';

update public.practices
  set caution = 'Choose counts that feel easy for you. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'extended-exhale-breathing';

update public.practices
  set caution = 'Choose a pace that feels easy, and use shorter breaths if the longer ones feel like effort. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'coherent-breathing';

update public.practices
  set caution = 'Use a shorter count if four feels like effort, and never force the breath. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'equal-breathing';

update public.practices
  set caution = 'Keep each part small and easy, and never force the breath. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'three-part-breath';

update public.practices
  set caution = 'Keep the breath slow and easy, never force it, and do not hold the breath. If your nose feels blocked, skip this practice for now and breathe normally. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'alternate-nostril-breathing';

update public.practices
  set caution = 'Keep the hum soft and quiet, and never push the breath out to make it longer. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'humming-breath';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'breath-awareness-meditation';

update public.practices
  set source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'body-scan-meditation';

update public.practices
  set instructions = array[
      'Sit comfortably, close your eyes or soften your gaze, and take a few slow, easy breaths.',
      'Silently repeat a few kind phrases for yourself, such as "May I be safe. May I be at ease."',
      'Bring to mind someone you care about and offer them the same wishes.',
      'If you like, extend the wishes to other people and, finally, to everyone.',
      'Rest quietly for a few breaths before opening your eyes.'
    ]::text[],
    source = 'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    license = 'Not yet approved for public release; pending review by the YogaFlow project owner.'
  where slug = 'loving-kindness-meditation';

commit;
