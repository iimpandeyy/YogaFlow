-- YogaFlow practice images (Issue #56, YF-26; RC-08, RC-11; OQ-02).
--
-- PROPOSED. NOT APPLIED. The project owner reviews it and applies it later, by pasting it into
-- the Supabase SQL Editor (see docs/SUPABASE_SETUP.md). AI agents never apply this to any
-- Supabase project.
--
-- CONTENT-ONLY change: points all 41 practices at their owner-provided, AI-generated WebP images
-- in public/images/practices/ (4:3, photo-style, no printed text) and updates their alt text and
-- image attribution. It sets only image_path, image_alt, and image_attribution. It changes no
-- schema, constraint, policy, or privilege, and it leaves is_placeholder and every practice text
-- column as they are. It replaces the earlier, never-applied pilot migration for 7 practices.
--
-- The original SVG illustrations stay in the repository. To roll back, run the proposed
-- supabase/rollbacks/20261209000000_practice_images_rollback.sql, which restores the previous .svg
-- image_path, image_alt, and image_attribution of the 41 rows (generated from the dev seed before
-- this change) and touches nothing else. Do not re-run the earlier expansion migrations to roll
-- back: they are upserts that would also reset practice text and is_placeholder. Safe to re-run.
-- NOT FINAL: extended-side-angle uses the owner's 2026-12-13 replacement image. cobra-pose uses an
-- interim 2026-12-13 image (Sphinx-like; owner decision pending), and tree-pose,
-- seated-forward-fold, and reclined-bound-angle still wait for images that match their
-- instructions (docs/RELEASE_CONTENT_REVIEW.md section B). Those four rows' image_alt values change
-- when matching images arrive. The other 37 rows are final.
-- supabase/seed/practices.json and supabase/seed.sql carry the same values, and a unit test keeps
-- them in sync.

begin;

update public.practices
  set image_path = '/images/practices/mountain-pose.webp',
      image_alt = 'AI-generated image of a man standing tall in Mountain Pose on a green mat in a sunlit studio, feet together and arms relaxed at his sides',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'mountain-pose';

update public.practices
  set image_path = '/images/practices/childs-pose.webp',
      image_alt = 'AI-generated image of a man in Child''s Pose on a green mat, hips resting toward his heels, forehead down, and arms stretched forward',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'childs-pose';

update public.practices
  set image_path = '/images/practices/cat-cow.webp',
      image_alt = 'AI-generated image in two parts of a man on hands and knees on a green mat, lifting his chest in Cow above and rounding his back in Cat below',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'cat-cow';

update public.practices
  set image_path = '/images/practices/downward-facing-dog.webp',
      image_alt = 'AI-generated image of a man in Downward-Facing Dog on a green mat, hips lifted high in an upside-down V with hands and feet on the mat',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'downward-facing-dog';

update public.practices
  set image_path = '/images/practices/warrior-ii.webp',
      image_alt = 'AI-generated image of a man in Warrior II on a green mat, feet wide apart, front knee bent, and arms stretched out to the sides',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'warrior-ii';

update public.practices
  set image_path = '/images/practices/plank-pose.webp',
      image_alt = 'AI-generated image of a man holding Plank Pose on a green mat, arms straight under his shoulders and body in one long line',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'plank-pose';

update public.practices
  set image_path = '/images/practices/warrior-i.webp',
      image_alt = 'AI-generated image of a man in Warrior I on a green mat, front knee bent, back leg long, and both arms raised overhead',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'warrior-i';

update public.practices
  set image_path = '/images/practices/triangle-pose.webp',
      image_alt = 'AI-generated image of a man in Triangle Pose on a green mat, legs wide and straight, one hand on the front shin and the other arm reaching up',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'triangle-pose';

update public.practices
  set image_path = '/images/practices/extended-side-angle.webp',
      image_alt = 'AI-generated image of a man in Extended Side Angle on a green mat, front knee bent, his forearm resting on his front thigh, and his top arm reaching long overhead',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'extended-side-angle';

update public.practices
  set image_path = '/images/practices/tree-pose.webp',
      image_alt = 'AI-generated image of a man balancing in Tree Pose on one leg on a green mat, the other foot resting on the inner leg and palms together at his chest',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'tree-pose';

update public.practices
  set image_path = '/images/practices/chair-pose.webp',
      image_alt = 'AI-generated image of a man in Chair Pose on a green mat, knees bent and hips back as if sitting, with arms raised overhead',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'chair-pose';

update public.practices
  set image_path = '/images/practices/high-lunge.webp',
      image_alt = 'AI-generated image of a man in High Lunge on a green mat, front knee bent, back heel lifted, and arms raised overhead',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'high-lunge';

update public.practices
  set image_path = '/images/practices/low-lunge.webp',
      image_alt = 'AI-generated image of a man in Low Lunge on a green mat, front knee bent, back knee resting on the mat, and arms raised overhead',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'low-lunge';

update public.practices
  set image_path = '/images/practices/garland-pose.webp',
      image_alt = 'AI-generated image of a man in Garland Pose, squatting low on a green mat with knees wide and palms pressed together at his chest',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'garland-pose';

update public.practices
  set image_path = '/images/practices/half-split.webp',
      image_alt = 'AI-generated image of a man in Half Split on a green mat, one knee down, the front leg straight, and hands on the mat beside it as he folds forward',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'half-split';

update public.practices
  set image_path = '/images/practices/gate-pose.webp',
      image_alt = 'AI-generated image of a man in Gate Pose on a green mat, kneeling on one knee with the other leg out to the side and one arm arching overhead',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'gate-pose';

update public.practices
  set image_path = '/images/practices/puppy-pose.webp',
      image_alt = 'AI-generated image of a man in Puppy Pose on a green mat, hips over his knees, chest lowered toward the mat, and arms stretched forward',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'puppy-pose';

update public.practices
  set image_path = '/images/practices/cobra-pose.webp',
      image_alt = 'AI-generated image of a man in a low backbend on a green mat, lying on his front with his forearms and hands resting on the mat ahead of his shoulders, his chest lifted a small way, and his eyes looking down',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'cobra-pose';

update public.practices
  set image_path = '/images/practices/sphinx-pose.webp',
      image_alt = 'AI-generated image of a man in Sphinx Pose on a green mat, lying on his front and propped up on his forearms with chest lifted',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'sphinx-pose';

update public.practices
  set image_path = '/images/practices/locust-pose.webp',
      image_alt = 'AI-generated image of a man in Locust Pose on a green mat, lying on his front with chest, arms, and legs lifted slightly off the mat',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'locust-pose';

update public.practices
  set image_path = '/images/practices/bridge-pose.webp',
      image_alt = 'AI-generated image of a man in Bridge Pose on a green mat, lying on his back with knees bent, feet flat, and hips lifted',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'bridge-pose';

update public.practices
  set image_path = '/images/practices/staff-pose.webp',
      image_alt = 'AI-generated image of a man sitting tall in Staff Pose on a green mat, legs straight in front of him and hands on the mat beside his hips',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'staff-pose';

update public.practices
  set image_path = '/images/practices/easy-pose.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged in Easy Pose on a green mat, back tall, eyes closed, and hands resting on his knees',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'easy-pose';

update public.practices
  set image_path = '/images/practices/butterfly-pose.webp',
      image_alt = 'AI-generated image of a man in Butterfly Pose on a green mat, sitting tall with the soles of his feet together and knees open to the sides',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'butterfly-pose';

update public.practices
  set image_path = '/images/practices/seated-forward-fold.webp',
      image_alt = 'AI-generated image of a man in Seated Forward Fold on a green mat, legs straight in front of him and folding forward toward his feet',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'seated-forward-fold';

update public.practices
  set image_path = '/images/practices/supine-twist.webp',
      image_alt = 'AI-generated image of a man in Supine Twist on a green mat, lying on his back with bent knees lowered to one side and arms out wide',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'supine-twist';

update public.practices
  set image_path = '/images/practices/figure-four-stretch.webp',
      image_alt = 'AI-generated image of a man sitting on a green mat in a seated Figure Four Stretch, one ankle crossed over the opposite knee and hands holding the shin',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'figure-four-stretch';

update public.practices
  set image_path = '/images/practices/happy-baby.webp',
      image_alt = 'AI-generated image of a man in Happy Baby on a green mat, lying on his back with knees bent toward his chest and hands holding his feet',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'happy-baby';

update public.practices
  set image_path = '/images/practices/reclined-bound-angle.webp',
      image_alt = 'AI-generated image of a man lying on his back on a green mat with knees bent and lowered to one side and arms resting out to the sides',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'reclined-bound-angle';

update public.practices
  set image_path = '/images/practices/legs-up-the-wall.webp',
      image_alt = 'AI-generated image of a man lying on his back on a green mat with his legs resting straight up against a wall and arms relaxed at his sides',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'legs-up-the-wall';

update public.practices
  set image_path = '/images/practices/belly-breathing.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, one hand on his chest and one on his belly',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'belly-breathing';

update public.practices
  set image_path = '/images/practices/box-breathing.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, back tall, and hands resting on his knees',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'box-breathing';

update public.practices
  set image_path = '/images/practices/extended-exhale-breathing.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, breathing out slowly, with a soft line showing the breath leaving',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'extended-exhale-breathing';

update public.practices
  set image_path = '/images/practices/coherent-breathing.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, surrounded by a soft circle of light suggesting a steady breathing rhythm',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'coherent-breathing';

update public.practices
  set image_path = '/images/practices/equal-breathing.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, with matching soft waves on each side suggesting equal in-breaths and out-breaths',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'equal-breathing';

update public.practices
  set image_path = '/images/practices/three-part-breath.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, hands on chest and belly, with soft light showing the breath filling the body',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'three-part-breath';

update public.practices
  set image_path = '/images/practices/alternate-nostril-breathing.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, one hand raised to his nose and the other resting on his knee',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'alternate-nostril-breathing';

update public.practices
  set image_path = '/images/practices/humming-breath.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed and lips gently closed, with soft rings around his head suggesting a hum',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'humming-breath';

update public.practices
  set image_path = '/images/practices/breath-awareness-meditation.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed and hands resting on his knees, quietly noticing his breath',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'breath-awareness-meditation';

update public.practices
  set image_path = '/images/practices/body-scan-meditation.webp',
      image_alt = 'AI-generated image of a man lying on his back on a green mat with eyes closed, legs long and arms resting by his sides',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'body-scan-meditation';

update public.practices
  set image_path = '/images/practices/loving-kindness-meditation.webp',
      image_alt = 'AI-generated image of a man sitting cross-legged on a green mat with eyes closed and a gentle smile, one hand resting on his heart',
      image_attribution = 'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)'
  where slug = 'loving-kindness-meditation';

commit;
