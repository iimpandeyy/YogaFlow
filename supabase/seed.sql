-- YogaFlow seed practice content (Issue #8, YF-03; owner decision 2026-12-03 amends Plan §1.4 D4:
-- 30 Yoga, 8 Breathwork, 3 Meditation).
-- GENERATED from supabase/seed/practices.json by `npm run seed:generate`. Do not edit by hand.
--
-- Applied ONLY by the project owner, after review, in the Supabase SQL Editor, after the
-- migration in supabase/migrations/. See docs/SUPABASE_SETUP.md. Safe to re-run (upsert by slug).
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
    'mountain-pose',
    'Mountain Pose',
    'Yoga',
    'Beginner',
    array[
      'Full Body'
    ]::text[],
    'A steady standing pose that builds awareness of posture and balance.',
    array[
      'Stand with your feet together or hip-width apart.',
      'Spread your toes and press evenly through both feet.',
      'Lengthen through the top of your head and relax your shoulders away from your ears.',
      'Let your arms hang naturally with your palms facing forward or in toward your body.',
      'Breathe slowly and evenly for five to eight breaths.'
    ]::text[],
    'Encourages body awareness and a calm, upright stance. Often used as a starting point for other standing poses.',
    'Keep your knees soft rather than locked. If you feel dizzy or unsteady, stand near a wall or a chair for support. Stop if you feel pain.',
    '/images/practices/mountain-pose.webp',
    'AI-generated image of a man standing tall in Mountain Pose on a green mat in a sunlit studio, feet together and arms relaxed at his sides',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'childs-pose',
    'Child''s Pose',
    'Yoga',
    'Beginner',
    array[
      'Back',
      'Hips'
    ]::text[],
    'A gentle resting pose that folds the body forward over the knees.',
    array[
      'Kneel on a mat with your big toes touching and your knees comfortably apart.',
      'Sit your hips back toward your heels.',
      'Fold forward and rest your forehead on the mat, a cushion, or your stacked hands.',
      'Stretch your arms forward or rest them alongside your body.',
      'Breathe slowly and notice your back gently rise and fall for five to ten breaths, then walk your hands back to sit up.'
    ]::text[],
    'Offers a quiet moment to rest and notice the breath. A gentle stretch for the back and hips.',
    'If kneeling feels uncomfortable, place a cushion between your heels and hips or under your knees. Move slowly and stop if you feel pain in your knees, hips, or back.',
    '/images/practices/childs-pose.webp',
    'AI-generated image of a man in Child''s Pose on a green mat, hips resting toward his heels, forehead down, and arms stretched forward',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'cat-cow',
    'Cat-Cow',
    'Yoga',
    'Beginner',
    array[
      'Back',
      'Core'
    ]::text[],
    'A flowing movement between two shapes on hands and knees, linked with the breath.',
    array[
      'Start on your hands and knees with your wrists under your shoulders and your knees under your hips.',
      'As you breathe in, let your belly lower, lift your chest, and look slightly forward.',
      'As you breathe out, press into your hands, round your back, and let your head relax down.',
      'Continue moving slowly between the two shapes, following your breath.',
      'Repeat for five to ten rounds, then return to a neutral back.'
    ]::text[],
    'Brings gentle movement to the spine and helps connect movement with breathing.',
    'Keep the movement small and comfortable. Fold your mat or add padding under your knees if needed. Stop if you feel pain in your wrists, knees, or back.',
    '/images/practices/cat-cow.webp',
    'AI-generated image in two parts of a man on hands and knees on a green mat, lifting his chest in Cow above and rounding his back in Cat below',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'downward-facing-dog',
    'Downward-Facing Dog',
    'Yoga',
    'Beginner',
    array[
      'Shoulders',
      'Legs'
    ]::text[],
    'An upside-down V shape that stretches the back of the legs and engages the arms and shoulders.',
    array[
      'Start on your hands and knees with your hands slightly in front of your shoulders.',
      'Tuck your toes under and lift your knees off the mat.',
      'Press your hips up and back so your body forms an upside-down V.',
      'Keep your knees bent as much as you need so your back can stay long.',
      'Hold for three to five breaths, then lower your knees to rest.'
    ]::text[],
    'Stretches the back of the legs and builds strength in the arms and shoulders.',
    'Bend your knees generously and let your heels stay lifted. Come down to your knees whenever you need a break. Stop if you feel pain in your wrists, shoulders, or back.',
    '/images/practices/downward-facing-dog.webp',
    'AI-generated image of a man in Downward-Facing Dog on a green mat, hips lifted high in an upside-down V with hands and feet on the mat',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'warrior-ii',
    'Warrior II',
    'Yoga',
    'Beginner',
    array[
      'Legs',
      'Hips'
    ]::text[],
    'A wide standing pose with the arms stretched out to the sides and the front knee bent.',
    array[
      'Stand with your feet wide apart, about the length of one leg.',
      'Turn your right foot to point forward along the mat and your left foot slightly inward.',
      'Raise your arms to shoulder height, reaching out to the sides.',
      'Bend your right knee so it points over your right ankle, keeping your back leg straight.',
      'Look past your right hand and breathe for three to five breaths.',
      'Straighten your front leg, turn your feet, and repeat on the other side.'
    ]::text[],
    'Builds strength and steadiness in the legs and encourages an open, steady stance.',
    'Keep your front knee in line with your ankle and toes, and shorten your stance if it feels too deep. Lower your arms if your shoulders tire. Stop if you feel pain.',
    '/images/practices/warrior-ii.webp',
    'AI-generated image of a man in Warrior II on a green mat, feet wide apart, front knee bent, and arms stretched out to the sides',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'plank-pose',
    'Plank Pose',
    'Yoga',
    'Intermediate',
    array[
      'Core',
      'Shoulders'
    ]::text[],
    'A strength-building pose that holds the body in one long line, supported by the hands and toes.',
    array[
      'Start on your hands and knees with your hands under your shoulders.',
      'Step your feet back one at a time so your body forms a straight line from head to heels.',
      'Press the floor away with your hands and gently draw your belly in.',
      'Keep your neck long and look at the floor slightly ahead of your hands.',
      'Hold for a few steady breaths, then lower your knees to rest.'
    ]::text[],
    'Builds strength in the core, arms, and shoulders and practices holding a steady position.',
    'Lower your knees to the mat to make the pose lighter. Avoid letting your hips sag or lift high. Stop if you feel pain in your wrists, shoulders, or lower back.',
    '/images/practices/plank-pose.webp',
    'AI-generated image of a man holding Plank Pose on a green mat, arms straight under his shoulders and body in one long line',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'warrior-i',
    'Warrior I',
    'Yoga',
    'Beginner',
    array[
      'Legs',
      'Hips'
    ]::text[],
    'A standing lunge with the front knee bent, the back foot turned out, and the arms reaching overhead.',
    array[
      'Stand at the front of your mat and step your left foot back about one leg''s length.',
      'Turn your left foot out slightly and press your back heel into the mat.',
      'Bend your right knee so it points over your right ankle, keeping your back leg straight.',
      'Face your hips and chest toward the front of the mat and raise your arms overhead.',
      'Breathe for three to five breaths, then lower your arms, step forward, and repeat on the other side.'
    ]::text[],
    'Builds strength in the legs and encourages a tall, steady stance.',
    'Shorten your stance or bend your front knee less if the pose feels too deep. Keep your hands on your hips if raising your arms is uncomfortable. Stop if you feel pain.',
    '/images/practices/warrior-i.webp',
    'AI-generated image of a man in Warrior I on a green mat, front knee bent, back leg long, and both arms raised overhead',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'triangle-pose',
    'Triangle Pose',
    'Yoga',
    'Beginner',
    array[
      'Legs',
      'Hips'
    ]::text[],
    'A wide standing pose with long legs, the body tilted to one side, and one arm reaching up.',
    array[
      'Stand with your feet wide apart and turn your right foot to point forward along the mat.',
      'Reach your arms out to the sides at shoulder height.',
      'Shift your hips back and tilt your upper body toward your right leg.',
      'Rest your right hand on your shin or a block and reach your left arm toward the ceiling.',
      'Breathe for three to five breaths, then press into your feet to come up and repeat on the other side.'
    ]::text[],
    'A gentle stretch for the legs and the sides of the body that encourages a steady stance.',
    'Keep a slight bend in your front knee and rest your lower hand higher on your leg or on a block. Look down at the floor if turning your head is uncomfortable. Stop if you feel pain.',
    '/images/practices/triangle-pose.webp',
    'AI-generated image of a man in Triangle Pose on a green mat, legs wide and straight, one hand on the front shin and the other arm reaching up',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'extended-side-angle',
    'Extended Side Angle',
    'Yoga',
    'Intermediate',
    array[
      'Legs',
      'Core'
    ]::text[],
    'A wide standing pose with the front knee bent, the forearm resting on the thigh, and the top arm reaching long.',
    array[
      'Stand with your feet wide apart and turn your right foot to point forward along the mat.',
      'Bend your right knee so it points over your right ankle, keeping your back leg straight.',
      'Lean your upper body toward your right leg and rest your right forearm on your right thigh. If that feels easy, you can lower your right hand to a block or the floor beside your right foot.',
      'Reach your left arm up and over your ear so your body makes one long line from your back foot to your fingertips.',
      'Breathe for three to five breaths, then press into your feet to come up and repeat on the other side.'
    ]::text[],
    'Builds strength in the legs and stretches the sides of the body.',
    'Rest your forearm on your thigh, and lower your hand to a block or the floor only if that feels easy. Shorten your stance if it feels too deep. Lower your top arm if your shoulder tires. Stop if you feel pain.',
    '/images/practices/extended-side-angle.webp',
    'AI-generated image of a man in Extended Side Angle on a green mat, front knee bent, lower hand on the mat, and top arm reaching over his head',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'tree-pose',
    'Tree Pose',
    'Yoga',
    'Beginner',
    array[
      'Legs',
      'Core'
    ]::text[],
    'A standing balance pose on one leg with the other foot resting on the inner calf or ankle.',
    array[
      'Stand tall with your feet together and shift your weight into your left foot.',
      'Turn your right knee out and place your right foot on your inner left calf or ankle, never on the knee.',
      'Press your foot and leg gently into each other to feel steady.',
      'Rest your hands on your hips, bring them loosely together in front of your chest, or raise your arms overhead.',
      'Breathe for three to five breaths, then lower your foot and repeat on the other side.'
    ]::text[],
    'Builds steadiness and focus while standing on one leg, and strengthens the standing leg.',
    'Stand near a wall or a chair and keep a hand on it for balance. Keep your toes on the floor if lifting your foot feels unsteady. Stop if you feel pain.',
    '/images/practices/tree-pose.webp',
    'AI-generated image of a man balancing in Tree Pose on one leg on a green mat, the other foot resting on the inner leg and palms together at his chest',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'chair-pose',
    'Chair Pose',
    'Yoga',
    'Beginner',
    array[
      'Legs',
      'Core'
    ]::text[],
    'A standing pose with the knees bent and the hips sitting back, as if lowering onto a chair.',
    array[
      'Stand with your feet hip-width apart.',
      'Bend your knees and sit your hips back as if you were lowering onto a chair.',
      'Lean your upper body slightly forward and keep your back long.',
      'Raise your arms forward and up alongside your ears, or keep your hands on your hips.',
      'Breathe for three to five breaths, then press into your feet to stand up.'
    ]::text[],
    'Builds strength in the legs and core.',
    'Bend your knees only as far as feels comfortable and keep them in line with your toes. Stand with your back near a wall for support if needed. Stop if you feel pain in your knees or back.',
    '/images/practices/chair-pose.webp',
    'AI-generated image of a man in Chair Pose on a green mat, knees bent and hips back as if sitting, with arms raised overhead',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'high-lunge',
    'High Lunge',
    'Yoga',
    'Intermediate',
    array[
      'Legs',
      'Hips'
    ]::text[],
    'A standing lunge with the front knee bent, the back heel lifted, and the arms reaching up.',
    array[
      'Stand at the front of your mat and step your left foot back into a long stance.',
      'Stay on the ball of your back foot with your back heel lifted.',
      'Bend your right knee so it points over your right ankle.',
      'Raise your arms overhead and keep your upper body long.',
      'Breathe for three to five breaths, then step forward to stand and repeat on the other side.'
    ]::text[],
    'Builds strength and steadiness in the legs and stretches the front of the hips.',
    'Bend your back knee or lower it to the mat for more support, and keep your hands on your front thigh if balance is hard. Stop if you feel pain in your knees or hips.',
    '/images/practices/high-lunge.webp',
    'AI-generated image of a man in High Lunge on a green mat, front knee bent, back heel lifted, and arms raised overhead',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'low-lunge',
    'Low Lunge',
    'Yoga',
    'Beginner',
    array[
      'Hips',
      'Legs'
    ]::text[],
    'A kneeling lunge with the back knee resting on the mat and the front knee bent, a gentle hip opener.',
    array[
      'Start on your hands and knees and step your right foot forward between your hands.',
      'Lower your left knee to the mat and slide it back a little.',
      'Lift your upper body and rest your hands on your right thigh, or reach your arms overhead if you feel steady.',
      'Let your hips move gently forward until you feel a stretch at the front of your left hip.',
      'Breathe for three to five breaths, then step back to your hands and knees and repeat on the other side.'
    ]::text[],
    'A gentle stretch for the hips and the front of the legs.',
    'Place a folded blanket or cushion under your back knee. Keep the movement small and your front knee over your ankle. Stop if you feel pain in your knees or hips.',
    '/images/practices/low-lunge.webp',
    'AI-generated image of a man in Low Lunge on a green mat, front knee bent, back knee resting on the mat, and arms raised overhead',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'garland-pose',
    'Garland Pose',
    'Yoga',
    'Intermediate',
    array[
      'Hips',
      'Legs'
    ]::text[],
    'A low squat with the feet wide, the knees open, and the hands loosely joined in front of the chest.',
    array[
      'Stand with your feet a little wider than your hips and turn your toes out slightly.',
      'Bend your knees and lower your hips toward the floor.',
      'Bring your hands loosely together in front of your chest and rest your elbows against your inner knees.',
      'Lengthen your back and breathe slowly.',
      'Hold for three to five breaths, then press into your feet to stand up.'
    ]::text[],
    'Opens and stretches the hips and builds strength in the legs.',
    'Sit on a block or a folded blanket, or place a rolled blanket under your heels, to make the squat lighter. Stop if you feel pain in your knees, ankles, or hips.',
    '/images/practices/garland-pose.webp',
    'AI-generated image of a man in Garland Pose, squatting low on a green mat with knees wide and palms pressed together at his chest',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'half-split',
    'Half Split',
    'Yoga',
    'Intermediate',
    array[
      'Legs'
    ]::text[],
    'A kneeling stretch with the front leg long and the body folding forward over it.',
    array[
      'Start in a low lunge with your right foot forward and your left knee on the mat.',
      'Shift your hips back so they are over your left knee.',
      'Straighten your right leg and flex your foot so your toes point up.',
      'Keep your back long and fold forward from your hips, with your hands on the floor or on blocks.',
      'Breathe for three to five breaths, then bend your front knee to come out and repeat on the other side.'
    ]::text[],
    'Stretches the back of the legs and encourages slow, steady breathing.',
    'Keep a slight bend in your front knee and place your hands on blocks. Add padding under your back knee. Stop if you feel pain in the back of your leg or your knee.',
    '/images/practices/half-split.webp',
    'AI-generated image of a man in Half Split on a green mat, one knee down, the front leg straight, and hands on the mat beside it as he folds forward',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'gate-pose',
    'Gate Pose',
    'Yoga',
    'Beginner',
    array[
      'Core',
      'Hips'
    ]::text[],
    'A kneeling side stretch with one leg reaching out to the side and one arm arching overhead.',
    array[
      'Kneel upright on your mat with your knees under your hips.',
      'Stretch your right leg out to the side with your foot flat on the floor.',
      'Rest your right hand on your right leg.',
      'Breathe in and reach your left arm up, then lean gently to the right.',
      'Breathe for three to five breaths, then come back to upright and repeat on the other side.'
    ]::text[],
    'A gentle stretch for the sides of the body and the hips.',
    'Place a cushion or folded blanket under your kneeling knee. Keep the side bend small and comfortable. Stop if you feel pain in your knees, hips, or back.',
    '/images/practices/gate-pose.webp',
    'AI-generated image of a man in Gate Pose on a green mat, kneeling on one knee with the other leg out to the side and one arm arching overhead',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'puppy-pose',
    'Puppy Pose',
    'Yoga',
    'Beginner',
    array[
      'Shoulders',
      'Back'
    ]::text[],
    'A kneeling forward stretch with the hips over the knees and the arms reaching forward on the mat.',
    array[
      'Start on your hands and knees with your knees under your hips.',
      'Walk your hands forward a few steps, keeping your hips above your knees.',
      'Lower your chest toward the mat and rest your forehead on the mat or a cushion.',
      'Keep your arms long and let your shoulders soften.',
      'Breathe for five breaths, then walk your hands back to come up.'
    ]::text[],
    'A gentle stretch for the shoulders, arms, and back.',
    'Rest your forehead on a cushion and add padding under your knees. Keep the stretch small if your shoulders feel tight. Stop if you feel pain in your shoulders, neck, or back.',
    '/images/practices/puppy-pose.webp',
    'AI-generated image of a man in Puppy Pose on a green mat, hips over his knees, chest lowered toward the mat, and arms stretched forward',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'cobra-pose',
    'Cobra Pose',
    'Yoga',
    'Beginner',
    array[
      'Back'
    ]::text[],
    'A gentle backbend lying on the belly, with the hands under the shoulders and the chest lifting slightly.',
    array[
      'Lie on your belly with your legs straight behind you and the tops of your feet on the mat.',
      'Place your hands under your shoulders and keep your elbows close to your body.',
      'Press your hips and legs gently into the mat.',
      'Breathe in and lift your head and chest a small way, using your back more than your arms.',
      'Hold for a few breaths, then slowly lower your chest to the mat.'
    ]::text[],
    'Brings gentle movement to the spine and opens the front of the chest.',
    'Keep the lift small and comfortable, with your elbows bent. Keep your neck long and look at the floor slightly ahead. Stop if you feel pain in your back or neck.',
    '/images/practices/cobra-pose.webp',
    'AI-generated image of a man in Cobra Pose on a green mat, lying on his front with his hands on the mat, chest lifted high, and head tilted back',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'sphinx-pose',
    'Sphinx Pose',
    'Yoga',
    'Beginner',
    array[
      'Back'
    ]::text[],
    'A gentle backbend lying on the belly, propped up on the forearms with the elbows under the shoulders.',
    array[
      'Lie on your belly with your legs straight behind you.',
      'Place your elbows under your shoulders and rest your forearms on the mat, pointing forward.',
      'Press your forearms down and lift your chest.',
      'Relax your shoulders away from your ears and keep your neck long.',
      'Breathe for five breaths, then slowly lower your chest to the mat.'
    ]::text[],
    'Brings gentle movement to the spine and opens the front of the chest.',
    'Slide your elbows a little forward to make the backbend smaller. Keep it comfortable and lower down whenever you need. Stop if you feel pain in your back or neck.',
    '/images/practices/sphinx-pose.webp',
    'AI-generated image of a man in Sphinx Pose on a green mat, lying on his front and propped up on his forearms with chest lifted',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'locust-pose',
    'Locust Pose',
    'Yoga',
    'Intermediate',
    array[
      'Back',
      'Core'
    ]::text[],
    'A backbend lying on the belly, lifting the chest and legs a little off the mat with the arms by the sides.',
    array[
      'Lie on your belly with your arms alongside your body and your palms facing down.',
      'Rest your forehead on the mat and reach your legs long behind you.',
      'Breathe in and gently lift your head, chest, and arms a small way off the mat.',
      'If it feels comfortable, also lift your legs a little.',
      'Hold for a few breaths, then lower down and rest with your head turned to one side.'
    ]::text[],
    'Builds strength in the back and the backs of the legs.',
    'Keep the lift small and comfortable. Lift only your chest or only your legs to make it lighter, and rest between rounds. Stop if you feel pain in your back or neck.',
    '/images/practices/locust-pose.webp',
    'AI-generated image of a man in Locust Pose on a green mat, lying on his front with chest, arms, and legs lifted slightly off the mat',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'bridge-pose',
    'Bridge Pose',
    'Yoga',
    'Beginner',
    array[
      'Back',
      'Legs'
    ]::text[],
    'A gentle backbend lying on the back with the knees bent and the hips lifted off the mat.',
    array[
      'Lie on your back with your knees bent and your feet flat on the mat, hip-width apart.',
      'Rest your arms alongside your body with your palms facing down.',
      'Press into your feet and slowly lift your hips off the mat.',
      'Keep your knees pointing forward and your neck relaxed.',
      'Breathe for three to five breaths, then slowly lower your back to the mat.'
    ]::text[],
    'Builds strength in the legs and the back and opens the front of the hips.',
    'Lift your hips only as high as feels comfortable, or rest a block under your hips for support. Keep your head still and do not turn it while your hips are lifted. Stop if you feel pain in your back or neck.',
    '/images/practices/bridge-pose.webp',
    'AI-generated image of a man in Bridge Pose on a green mat, lying on his back with knees bent, feet flat, and hips lifted',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'staff-pose',
    'Staff Pose',
    'Yoga',
    'Beginner',
    array[
      'Back',
      'Core'
    ]::text[],
    'A seated pose with the legs straight out in front and the back tall.',
    array[
      'Sit on your mat with your legs straight out in front of you.',
      'Flex your feet so your toes point up.',
      'Place your hands on the mat beside your hips.',
      'Press gently into your hands and sit up tall, lifting through the top of your head.',
      'Breathe for five to eight breaths, then relax your legs.'
    ]::text[],
    'Encourages an upright seated posture and builds awareness of the back and core.',
    'Sit on a folded blanket and bend your knees slightly if your back rounds. Stop if you feel pain in your back or legs.',
    '/images/practices/staff-pose.webp',
    'AI-generated image of a man sitting tall in Staff Pose on a green mat, legs straight in front of him and hands on the mat beside his hips',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'easy-pose',
    'Easy Pose',
    'Yoga',
    'Beginner',
    array[
      'Hips',
      'Back'
    ]::text[],
    'A simple cross-legged seated pose with a tall back and the hands resting on the knees.',
    array[
      'Sit on your mat or on a cushion and cross your legs at the shins.',
      'Let your knees relax down and out to the sides.',
      'Rest your hands on your knees with your palms facing down or up.',
      'Sit up tall and relax your shoulders.',
      'Breathe slowly for one to two minutes, then switch which shin is in front.'
    ]::text[],
    'Encourages a calm, steady breath and a gentle opening of the hips.',
    'Sit on a cushion or folded blanket so your hips are higher than your knees, and place cushions under your knees if needed. Stop if you feel pain in your knees, hips, or back.',
    '/images/practices/easy-pose.webp',
    'AI-generated image of a man sitting cross-legged in Easy Pose on a green mat, back tall, eyes closed, and hands resting on his knees',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'butterfly-pose',
    'Butterfly Pose',
    'Yoga',
    'Beginner',
    array[
      'Hips'
    ]::text[],
    'A seated hip opener with the soles of the feet together and the knees falling out to the sides.',
    array[
      'Sit on your mat and bring the soles of your feet together in front of you.',
      'Let your knees fall open to the sides.',
      'Hold your feet or ankles with your hands.',
      'Sit up tall and let your knees relax without pushing them down.',
      'Breathe for five to eight breaths, then use your hands to bring your knees together.'
    ]::text[],
    'A gentle stretch for the hips and inner legs.',
    'Sit on a folded blanket and move your feet farther from your body to make the stretch lighter. Place cushions under your knees if needed. Stop if you feel pain in your knees or hips.',
    '/images/practices/butterfly-pose.webp',
    'AI-generated image of a man in Butterfly Pose on a green mat, sitting tall with the soles of his feet together and knees open to the sides',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'seated-forward-fold',
    'Seated Forward Fold',
    'Yoga',
    'Beginner',
    array[
      'Back',
      'Legs'
    ]::text[],
    'A seated pose that folds forward over the legs, with the knees soft.',
    array[
      'Sit on your mat with your legs straight out in front of you.',
      'Bend your knees slightly and flex your feet.',
      'Breathe in and sit up tall.',
      'Breathe out and fold forward from your hips, resting your hands on your shins or feet.',
      'Breathe for five breaths, then slowly roll up to sitting.'
    ]::text[],
    'Stretches the back of the legs and the back, and offers a quiet moment to slow down.',
    'Keep your knees bent as much as you need and sit on a folded blanket. Fold only as far as feels comfortable and keep your back long. Stop if you feel pain in your back or legs.',
    '/images/practices/seated-forward-fold.webp',
    'AI-generated image of a man in Seated Forward Fold on a green mat, legs straight in front of him and folding forward toward his feet',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'supine-twist',
    'Supine Twist',
    'Yoga',
    'Beginner',
    array[
      'Back'
    ]::text[],
    'A resting twist lying on the back, with the bent knees lowered to one side.',
    array[
      'Lie on your back with your knees bent and your feet flat on the mat.',
      'Stretch your arms out to the sides at shoulder height.',
      'Breathe out and slowly lower both knees to the right.',
      'Turn your head to the left if it feels comfortable.',
      'Breathe for five to eight breaths, then bring your knees back to the center and repeat on the other side.'
    ]::text[],
    'A gentle twist for the back that offers a quiet moment to rest.',
    'Place a cushion under your knees so they do not have to reach the floor. Keep the twist small and comfortable. Stop if you feel pain in your back or neck.',
    '/images/practices/supine-twist.webp',
    'AI-generated image of a man in Supine Twist on a green mat, lying on his back with bent knees lowered to one side and arms out wide',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'figure-four-stretch',
    'Figure Four Stretch',
    'Yoga',
    'Beginner',
    array[
      'Hips'
    ]::text[],
    'A seated hip opener, with one ankle crossed over the opposite knee.',
    array[
      'Sit on your mat with your knees bent and your feet flat on the mat.',
      'Cross your right ankle over your left knee and let your right knee open to the side.',
      'Sit tall and hold your left shin, or place your hands on the mat behind you for support.',
      'Stay here, or gently draw your left knee toward your chest, only as far as feels comfortable.',
      'Breathe for five to eight breaths, then uncross your legs and repeat on the other side.'
    ]::text[],
    'A gentle stretch for the hips and the outer legs.',
    'Sit on a folded blanket or cushion if sitting upright is hard. Keep your bottom foot on the floor and flex the foot of your crossed leg. Draw your knee in only as far as feels comfortable. Stop if you feel pain in your knees, hips, or back.',
    '/images/practices/figure-four-stretch.webp',
    'AI-generated image of a man sitting on a green mat in a seated Figure Four Stretch, one ankle crossed over the opposite knee and hands holding the shin',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'happy-baby',
    'Happy Baby',
    'Yoga',
    'Beginner',
    array[
      'Hips'
    ]::text[],
    'A playful hip opener lying on the back, with the knees drawn in and the soles of the feet facing up.',
    array[
      'Lie on your back and draw your knees in toward your chest.',
      'Open your knees a little wider than your body.',
      'Lift your feet so the soles face up and your shins point up.',
      'Hold your shins, ankles, or the outer edges of your feet and gently rock from side to side if you like.',
      'Breathe for five to eight breaths, then lower your feet to the mat.'
    ]::text[],
    'A gentle stretch for the hips and inner legs that offers a quiet moment to rest.',
    'Hold the backs of your thighs or your shins if your feet are hard to reach. Keep your head and shoulders on the mat. Stop if you feel pain in your knees, hips, or back.',
    '/images/practices/happy-baby.webp',
    'AI-generated image of a man in Happy Baby on a green mat, lying on his back with knees bent toward his chest and hands holding his feet',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'reclined-bound-angle',
    'Reclined Bound Angle',
    'Yoga',
    'Beginner',
    array[
      'Hips'
    ]::text[],
    'A resting hip opener lying on the back, with the soles of the feet together and the knees falling open.',
    array[
      'Lie on your back with your knees bent and your feet flat on the mat.',
      'Bring the soles of your feet together.',
      'Let your knees slowly fall open to the sides.',
      'Rest your arms by your sides or your hands on your belly.',
      'Breathe slowly for one to two minutes, then use your hands to bring your knees together.'
    ]::text[],
    'A gentle stretch for the hips and inner legs that offers a quiet moment to rest.',
    'Place cushions or folded blankets under your knees so your legs feel fully supported. Move your feet farther from your body to make it lighter. Stop if you feel pain in your knees, hips, or back.',
    '/images/practices/reclined-bound-angle.webp',
    'AI-generated image of a man lying on his back on a green mat with knees bent and lowered to one side and arms resting out to the sides',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'legs-up-the-wall',
    'Legs-Up-the-Wall',
    'Yoga',
    'Beginner',
    array[
      'Legs'
    ]::text[],
    'A resting pose lying on the back with the legs stretched up and supported by a wall.',
    array[
      'Sit sideways with one hip close to a wall.',
      'Lie back and swing your legs up the wall as you turn to face it.',
      'Rest your back and head on the mat and let your legs relax against the wall.',
      'Rest your arms by your sides with your palms facing up.',
      'Breathe slowly for one to five minutes, then bend your knees, roll to one side, and sit up slowly.'
    ]::text[],
    'A restful pose that gently stretches the back of the legs and offers a quiet moment to rest.',
    'Move your hips a little away from the wall and bend your knees slightly if the backs of your legs feel tight. Keep it gentle and come down slowly. Stop if you feel pain, tingling, or dizziness.',
    '/images/practices/legs-up-the-wall.webp',
    'AI-generated image of a man lying on his back on a green mat with his legs resting straight up against a wall and arms relaxed at his sides',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'belly-breathing',
    'Belly Breathing',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A simple breathing practice that brings attention to the rise and fall of the belly.',
    array[
      'Sit comfortably or lie on your back with your knees bent.',
      'Place one hand on your chest and the other on your belly.',
      'Breathe in slowly through your nose and let your belly rise under your hand.',
      'Breathe out slowly and let your belly fall.',
      'Continue for one to three minutes at a relaxed, natural pace.'
    ]::text[],
    'Encourages slow, unhurried breathing and a moment of focused attention.',
    'Keep the breath gentle and never force it. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/belly-breathing.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, one hand on his chest and one on his belly',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'box-breathing',
    'Box Breathing',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A steady breathing pattern of four equal parts: breathe in, hold, breathe out, hold.',
    array[
      'Sit upright in a comfortable position and relax your shoulders.',
      'Breathe in through your nose for a slow count of four.',
      'Gently hold your breath for a count of four.',
      'Breathe out slowly for a count of four.',
      'Pause for a count of four, then begin the next round.',
      'Repeat for four rounds, or for as long as it feels comfortable.'
    ]::text[],
    'Gives the mind a simple, steady rhythm to follow.',
    'Shorten the counts or skip the holds if they feel uncomfortable. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/box-breathing.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, back tall, and hands resting on his knees',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'extended-exhale-breathing',
    'Extended Exhale Breathing',
    'Breathwork',
    'Beginner',
    '{}'::text[],
    'A relaxed breathing practice in which each breath out is a little longer than the breath in.',
    array[
      'Sit or lie down comfortably and let your breathing settle.',
      'Breathe in through your nose for a count of three.',
      'Breathe out slowly through your nose or softly parted lips for a count of five.',
      'Keep the breath smooth and quiet, without straining.',
      'Continue for one to three minutes.'
    ]::text[],
    'Encourages an unhurried pace of breathing.',
    'Choose counts that feel easy for you. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/extended-exhale-breathing.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, breathing out slowly, with a soft line showing the breath leaving',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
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
    'Choose a pace that feels easy, and use shorter breaths if the longer ones feel like effort. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/coherent-breathing.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, surrounded by a soft circle of light suggesting a steady breathing rhythm',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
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
    'Use a shorter count if four feels like effort, and never force the breath. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/equal-breathing.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, with matching soft waves on each side suggesting equal in-breaths and out-breaths',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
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
    'Keep each part small and easy, and never force the breath. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/three-part-breath.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, hands on chest and belly, with soft light showing the breath filling the body',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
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
    'Keep the breath slow and easy, never force it, and do not hold the breath. If your nose feels blocked, skip this practice for now and breathe normally. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/alternate-nostril-breathing.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed, one hand raised to his nose and the other resting on his knee',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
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
    'Keep the hum soft and quiet, and never push the breath out to make it longer. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.',
    '/images/practices/humming-breath.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed and lips gently closed, with soft rings around his head suggesting a hum',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'breath-awareness-meditation',
    'Breath Awareness Meditation',
    'Meditation',
    'Beginner',
    '{}'::text[],
    'A short meditation that uses the natural breath as a point of focus.',
    array[
      'Sit comfortably with your back upright and your hands resting in your lap.',
      'Close your eyes or soften your gaze toward the floor.',
      'Notice the breath moving in and out without trying to change it.',
      'When your mind wanders, gently bring your attention back to the breath.',
      'Continue for three to five minutes, then slowly open your eyes.'
    ]::text[],
    'Practices gently returning attention to the present moment.',
    'Keep your eyes open if closing them feels uncomfortable. If the practice brings up distress, open your eyes or take a break. Stop if you feel pain or unwell.',
    '/images/practices/breath-awareness-meditation.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed and hands resting on his knees, quietly noticing his breath',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'body-scan-meditation',
    'Body Scan Meditation',
    'Meditation',
    'Beginner',
    '{}'::text[],
    'A guided-attention practice that moves slowly through the body from head to toe.',
    array[
      'Lie on your back or sit comfortably, and let your eyes close or rest your gaze downward.',
      'Take a few slow breaths and notice where your body touches the floor or chair.',
      'Bring your attention to the top of your head, then slowly move it down through your face, neck, and shoulders.',
      'Continue through your arms, chest, belly, hips, legs, and feet, simply noticing each area.',
      'Finish with a few breaths, noticing your whole body at once, then slowly open your eyes.'
    ]::text[],
    'Builds the habit of noticing sensations in the body with curiosity and without judgment.',
    'Change position whenever you need to. If focusing on any area brings up discomfort or distress, move your attention elsewhere or open your eyes. Stop if you feel pain or unwell.',
    '/images/practices/body-scan-meditation.webp',
    'AI-generated image of a man lying on his back on a green mat with eyes closed, legs long and arms resting by his sides',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
    true
  ),
  (
    'loving-kindness-meditation',
    'Loving-Kindness Meditation',
    'Meditation',
    'Beginner',
    '{}'::text[],
    'A meditation that silently repeats kind wishes for yourself and others.',
    array[
      'Sit comfortably, close your eyes or soften your gaze, and take a few slow, easy breaths.',
      'Silently repeat a few kind phrases for yourself, such as "May I be safe. May I be at ease."',
      'Bring to mind someone you care about and offer them the same wishes.',
      'If you like, extend the wishes to other people and, finally, to everyone.',
      'Rest quietly for a few breaths before opening your eyes.'
    ]::text[],
    'Practices bringing a friendly, patient attitude to yourself and others.',
    'There is no right way to feel during this practice. If it brings up difficult feelings, return to your breath or take a break. Stop if you feel pain or unwell.',
    '/images/practices/loving-kindness-meditation.webp',
    'AI-generated image of a man sitting cross-legged on a green mat with eyes closed and a gentle smile, one hand resting on his heart',
    'Written for YogaFlow with AI assistance; not yet reviewed by a person.',
    'Not yet approved for public release; pending review by the YogaFlow project owner.',
    'AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)',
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
