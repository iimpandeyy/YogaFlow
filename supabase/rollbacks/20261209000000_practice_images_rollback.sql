-- PROPOSED ROLLBACK for 20261209000000_practice_images.sql (Issue #56). NOT APPLIED.
--
-- Restores the pre-WebP image_path (.svg), image_alt, and image_attribution for all 41 practices,
-- exactly as they were on dev before the image migration (generated from
-- origin/dev:supabase/seed/practices.json at 8d57117). It sets only those three columns: no schema,
-- policy, or privilege change; is_placeholder and every practice text column are left as they are.
-- The .svg files stay in public/images/practices/. Applied ONLY by the project owner, by pasting
-- into the Supabase SQL Editor, and only if the image migration must be undone. Safe to re-run.

begin;

update public.practices
  set image_path = '/images/practices/mountain-pose.svg',
      image_alt = 'Illustration of a person standing tall in Mountain Pose, arms relaxed at their sides',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'mountain-pose';

update public.practices
  set image_path = '/images/practices/childs-pose.svg',
      image_alt = 'Illustration of a person in Child''s Pose, kneeling and folded forward with forehead on the mat and arms reaching ahead',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'childs-pose';

update public.practices
  set image_path = '/images/practices/cat-cow.svg',
      image_alt = 'Illustration of a person on hands and knees with a rounded back, moving through Cat-Cow',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'cat-cow';

update public.practices
  set image_path = '/images/practices/downward-facing-dog.svg',
      image_alt = 'Illustration of a person in Downward-Facing Dog, hips lifted in an upside-down V with knees bent and heels lifted',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'downward-facing-dog';

update public.practices
  set image_path = '/images/practices/warrior-ii.svg',
      image_alt = 'Illustration of a person in Warrior II with feet wide apart, front knee bent, and arms stretched out to the sides',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'warrior-ii';

update public.practices
  set image_path = '/images/practices/plank-pose.svg',
      image_alt = 'Illustration of a person in Plank Pose, body in one straight line from head to heels, supported on hands and toes',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'plank-pose';

update public.practices
  set image_path = '/images/practices/warrior-i.svg',
      image_alt = 'Illustration of a person in Warrior I, front knee bent, back leg straight, and arms raised overhead',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'warrior-i';

update public.practices
  set image_path = '/images/practices/triangle-pose.svg',
      image_alt = 'Illustration of a person in Triangle Pose, legs wide and long, body tilted sideways with one hand on the shin and the other arm reaching up',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'triangle-pose';

update public.practices
  set image_path = '/images/practices/extended-side-angle.svg',
      image_alt = 'Illustration of a person in Extended Side Angle, front knee bent, forearm resting on the thigh, and top arm reaching on a long diagonal',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'extended-side-angle';

update public.practices
  set image_path = '/images/practices/tree-pose.svg',
      image_alt = 'Illustration of a person balancing in Tree Pose on one leg, the other foot resting on the inner calf and arms raised overhead',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'tree-pose';

update public.practices
  set image_path = '/images/practices/chair-pose.svg',
      image_alt = 'Illustration of a person in Chair Pose, knees bent, hips back, and arms raised forward and up',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'chair-pose';

update public.practices
  set image_path = '/images/practices/high-lunge.svg',
      image_alt = 'Illustration of a person in High Lunge, front knee bent, back heel lifted, and arms reaching overhead',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'high-lunge';

update public.practices
  set image_path = '/images/practices/low-lunge.svg',
      image_alt = 'Illustration of a person in Low Lunge, back knee resting on a cushion, front knee bent, and hands resting on the front thigh',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'low-lunge';

update public.practices
  set image_path = '/images/practices/garland-pose.svg',
      image_alt = 'Illustration of a person in Garland Pose, squatting low with knees wide and hands loosely joined in front of the chest',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'garland-pose';

update public.practices
  set image_path = '/images/practices/half-split.svg',
      image_alt = 'Illustration of a person in Half Split, kneeling on one knee with the front leg long and hands resting on a block',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'half-split';

update public.practices
  set image_path = '/images/practices/gate-pose.svg',
      image_alt = 'Illustration of a person in Gate Pose, kneeling on one knee with the other leg out to the side and one arm arching overhead',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'gate-pose';

update public.practices
  set image_path = '/images/practices/puppy-pose.svg',
      image_alt = 'Illustration of a person in Puppy Pose, hips above the knees, chest lowered, and arms stretched forward along the mat',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'puppy-pose';

update public.practices
  set image_path = '/images/practices/cobra-pose.svg',
      image_alt = 'Illustration of a person in Cobra Pose, lying on the belly with hands under the shoulders and the chest gently lifted',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'cobra-pose';

update public.practices
  set image_path = '/images/practices/sphinx-pose.svg',
      image_alt = 'Illustration of a person in Sphinx Pose, lying on the belly and propped up on the forearms with the chest lifted',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'sphinx-pose';

update public.practices
  set image_path = '/images/practices/locust-pose.svg',
      image_alt = 'Illustration of a person in Locust Pose, lying on the belly with the chest and legs lifted slightly and arms reaching back',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'locust-pose';

update public.practices
  set image_path = '/images/practices/bridge-pose.svg',
      image_alt = 'Illustration of a person in Bridge Pose, lying on the back with knees bent, feet on the mat, and hips lifted',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'bridge-pose';

update public.practices
  set image_path = '/images/practices/staff-pose.svg',
      image_alt = 'Illustration of a person in Staff Pose, sitting tall with legs straight ahead and hands on the mat beside the hips',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'staff-pose';

update public.practices
  set image_path = '/images/practices/easy-pose.svg',
      image_alt = 'Illustration of a person in Easy Pose, sitting cross-legged on a cushion with hands resting on the knees',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'easy-pose';

update public.practices
  set image_path = '/images/practices/butterfly-pose.svg',
      image_alt = 'Illustration of a person in Butterfly Pose, sitting with the soles of the feet together and knees open to the sides',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'butterfly-pose';

update public.practices
  set image_path = '/images/practices/seated-forward-fold.svg',
      image_alt = 'Illustration of a person in Seated Forward Fold, legs extended with knees soft and the body folding forward with hands on the shins',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'seated-forward-fold';

update public.practices
  set image_path = '/images/practices/supine-twist.svg',
      image_alt = 'Illustration of a person in Supine Twist, lying on the back with bent knees lowered to one side onto a cushion',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'supine-twist';

update public.practices
  set image_path = '/images/practices/figure-four-stretch.svg',
      image_alt = 'Illustration of a person lying on the back in Figure Four Stretch, one ankle crossed over the opposite bent knee',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'figure-four-stretch';

update public.practices
  set image_path = '/images/practices/happy-baby.svg',
      image_alt = 'Illustration of a person in Happy Baby, lying on the back with knees drawn in, soles facing up, and hands reaching toward the shins',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'happy-baby';

update public.practices
  set image_path = '/images/practices/reclined-bound-angle.svg',
      image_alt = 'Illustration of a person in Reclined Bound Angle, lying on the back with soles together and knees open, one knee resting on a cushion',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'reclined-bound-angle';

update public.practices
  set image_path = '/images/practices/legs-up-the-wall.svg',
      image_alt = 'Illustration of a person in Legs-Up-the-Wall, lying on the back with legs resting straight up against a wall',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'legs-up-the-wall';

update public.practices
  set image_path = '/images/practices/belly-breathing.svg',
      image_alt = 'Illustration of a person lying on their back with knees bent and a hand on the belly, with soft waves rising above',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'belly-breathing';

update public.practices
  set image_path = '/images/practices/box-breathing.svg',
      image_alt = 'Illustration of a rounded square with an arrow on each side around a calm center, one side for each equal part of a breath',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'box-breathing';

update public.practices
  set image_path = '/images/practices/extended-exhale-breathing.svg',
      image_alt = 'Illustration of a breath curve with a short rise for the breath in and a longer, gentler fall for the breath out',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'extended-exhale-breathing';

update public.practices
  set image_path = '/images/practices/coherent-breathing.svg',
      image_alt = 'Illustration of a person sitting cross-legged beside two smooth, even waves that rise and fall at a steady pace',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'coherent-breathing';

update public.practices
  set image_path = '/images/practices/equal-breathing.svg',
      image_alt = 'Illustration of a person sitting upright between two matching arcs, one for the breath in and one for the breath out',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'equal-breathing';

update public.practices
  set image_path = '/images/practices/three-part-breath.svg',
      image_alt = 'Illustration of a person sitting cross-legged beside three soft, stacked bands for the belly, ribs, and chest, with a small arrow pointing upward',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'three-part-breath';

update public.practices
  set image_path = '/images/practices/alternate-nostril-breathing.svg',
      image_alt = 'Illustration of a person sitting upright with one hand raised near the face and a gentle curve weaving from side to side above them',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'alternate-nostril-breathing';

update public.practices
  set image_path = '/images/practices/humming-breath.svg',
      image_alt = 'Illustration of a person sitting cross-legged with eyes closed and soft, rounded sound ripples spreading outward',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'humming-breath';

update public.practices
  set image_path = '/images/practices/breath-awareness-meditation.svg',
      image_alt = 'Illustration of a person sitting cross-legged with hands resting on the knees, surrounded by a soft glow',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'breath-awareness-meditation';

update public.practices
  set image_path = '/images/practices/body-scan-meditation.svg',
      image_alt = 'Illustration of a person lying on their back while a soft band of light passes along the body',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'body-scan-meditation';

update public.practices
  set image_path = '/images/practices/loving-kindness-meditation.svg',
      image_alt = 'Illustration of a person sitting cross-legged with hands at the chest beneath a softly glowing heart',
      image_attribution = 'Placeholder graphic created for YogaFlow'
  where slug = 'loving-kindness-meditation';

commit;
