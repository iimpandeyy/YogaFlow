-- Rollback for supabase/migrations/20261213000000_content_corrections.sql.
--
-- PROPOSED. NOT APPLIED. Only the project owner runs it, and only if that migration was applied
-- and needs to be undone. It restores the previous values of exactly the columns that migration
-- changed and touches nothing else. Safe to re-run.

begin;

update public.practices
  set instructions = array[
      'Stand with your feet hip-width apart.',
      'Spread your toes and press evenly through both feet.',
      'Lengthen through the top of your head and relax your shoulders away from your ears.',
      'Let your arms hang naturally with your palms facing forward or in toward your body.',
      'Breathe slowly and evenly for five to eight breaths.'
    ]::text[],
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'mountain-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'childs-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'cat-cow';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'downward-facing-dog';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'warrior-ii';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'plank-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'warrior-i';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'triangle-pose';

update public.practices
  set caution = 'Keep your forearm on your thigh rather than reaching for the floor, and shorten your stance if it feels too deep. Lower your top arm if your shoulder tires. Stop if you feel pain.',
    instructions = array[
      'Stand with your feet wide apart and turn your right foot to point forward along the mat.',
      'Bend your right knee so it points over your right ankle, keeping your back leg straight.',
      'Lean your upper body toward your right leg and rest your right forearm on your right thigh.',
      'Reach your left arm up and over your ear so your body makes one long line from your back foot to your fingertips.',
      'Breathe for three to five breaths, then press into your feet to come up and repeat on the other side.'
    ]::text[],
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'extended-side-angle';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'tree-pose';

update public.practices
  set benefits = 'Builds strength in the legs and core and warms up the body.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'chair-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'high-lunge';

update public.practices
  set instructions = array[
      'Start on your hands and knees and step your right foot forward between your hands.',
      'Lower your left knee to the mat and slide it back a little.',
      'Lift your upper body and rest your hands on your right thigh.',
      'Let your hips move gently forward until you feel a stretch at the front of your left hip.',
      'Breathe for three to five breaths, then step back to your hands and knees and repeat on the other side.'
    ]::text[],
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'low-lunge';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'garland-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'half-split';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'gate-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'puppy-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'cobra-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'sphinx-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'locust-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'bridge-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'staff-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'easy-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'butterfly-pose';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'seated-forward-fold';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'supine-twist';

update public.practices
  set summary = 'A hip opener lying on the back, with one ankle crossed over the opposite knee.',
    caution = 'Keep your bottom foot on the floor to make the stretch lighter. Flex the foot of your crossed leg. Stop if you feel pain in your knees or hips.',
    instructions = array[
      'Lie on your back with your knees bent and your feet flat on the mat.',
      'Cross your right ankle over your left knee and let your right knee open to the side.',
      'Stay here, or hold the back of your left thigh and draw it gently toward you.',
      'Keep your head and shoulders relaxed on the mat.',
      'Breathe for five to eight breaths, then uncross your legs and repeat on the other side.'
    ]::text[],
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'figure-four-stretch';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'happy-baby';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'reclined-bound-angle';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'legs-up-the-wall';

update public.practices
  set caution = 'Keep the breath gentle and never force it. If you feel lightheaded or uncomfortable, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'belly-breathing';

update public.practices
  set caution = 'Shorten the counts or skip the holds if they feel uncomfortable. If you feel lightheaded or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'box-breathing';

update public.practices
  set caution = 'Choose counts that feel easy for you. If you feel lightheaded or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'extended-exhale-breathing';

update public.practices
  set caution = 'Choose a pace that feels easy, and use shorter breaths if the longer ones feel like effort. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'coherent-breathing';

update public.practices
  set caution = 'Use a shorter count if four feels like effort, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'equal-breathing';

update public.practices
  set caution = 'Keep each part small and easy, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'three-part-breath';

update public.practices
  set caution = 'Keep the breath slow and easy, never force it, and do not hold the breath. If your nose feels blocked, skip this practice for now and breathe normally. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'alternate-nostril-breathing';

update public.practices
  set caution = 'Keep the hum soft and quiet, and never push the breath out to make it longer. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.',
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'humming-breath';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'breath-awareness-meditation';

update public.practices
  set source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'body-scan-meditation';

update public.practices
  set instructions = array[
      'Sit comfortably and take a few slow, easy breaths.',
      'Silently repeat a few kind phrases for yourself, such as "May I be safe. May I be at ease."',
      'Bring to mind someone you care about and offer them the same wishes.',
      'If you like, extend the wishes to other people and, finally, to everyone.',
      'Rest quietly for a few breaths before opening your eyes.'
    ]::text[],
    source = 'YogaFlow draft text (AI-written, not yet human-reviewed)',
    license = 'Placeholder: not licensed for release until human review'
  where slug = 'loving-kindness-meditation';

commit;
