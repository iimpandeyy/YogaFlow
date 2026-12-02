# Practice Image Prompts

> **Status:** Planning document only. Issue #52 (YF-25). **No images have been generated.**
> Generating any image from this manifest needs a separate, explicit owner decision.

## 1. Purpose and status

- This manifest prepares a **future, separately approved realistic-image pass** for the Yoga and
  Breathwork practices, so every image can later be produced with one consistent art direction.
- Nothing has been generated, downloaded, or added to the repository by this document. The site
  currently uses the original SVG placeholder illustrations described in
  [practice-illustrations.md](practice-illustrations.md).
- Scope: the 30 Yoga and 8 Breathwork practices in `supabase/seed/practices.json`, one entry per
  slug. **Meditation is out of scope** for this manifest; its practices keep their current
  illustrations unless a later Issue says otherwise.
- `tests/unit/practice-image-prompts.test.ts` checks that every Yoga and Breathwork slug in the
  seed appears here exactly once, and that no other slug appears.

## 2. Governance

- **Separate owner decision.** Using an image generator is a new external service (CLAUDE.md §5).
  No agent generates images from this manifest until the owner approves the generator, its terms,
  and the pass itself.
- **AI-made imagery stays placeholder.** Every generated image is AI-made. The practice keeps
  `is_placeholder = true` and the visible Placeholder label until the owner reviews the image
  (POLICY §6; RC-11, OQ-02). Agents never mark content reviewed.
- **Record provenance.** For each image, record the generator and model/version, the generation
  date, and the licence or terms of use in the practice's `source`, `license`, and
  `image_attribution` fields. Content changes are proposed as seed/migration files and applied
  only by the owner.
- **Static repository assets only.** Images are optimized static files under
  `public/images/practices/`. No hotlinking, no Supabase Storage, and no API keys, tokens, or
  generator credentials anywhere in the repository (POLICY §4, §6).
- **Alt text per image.** Update `image_alt` for each practice so it describes the final image.
  The drafts below are a starting point and must be checked against the actual result.
- **People and brands.** Never use a real person's likeness, a celebrity or named-person
  reference, or any brand, logo, or product name, in prompts or in the resulting images.
- **Wellness boundary.** Images show general wellness practice only. No medical settings,
  equipment, or framing, and no text in or around the image that makes health claims (POLICY §2).

## 3. Shared art direction

Prepend this block to every prompt:

> Premium wellness photography. A realistic synthetic adult (not an identifiable real person);
> vary age, body type, and skin tone across the set for inclusivity, without naming ethnicities
> or using stereotypes. Soft natural daylight. Minimal sage, cream, and warm earth-tone studio or
> home interior with a plain, unbranded mat. Modest contemporary wellness clothing in muted sage,
> sand, or clay tones. Anatomically plausible, beginner-friendly alignment. Calm, neutral facial
> expression. Uncluttered background. Full body in frame with breathing room around the figure.
> 4:3 landscape, eye-level or slightly elevated camera, consistent ~50mm lens feel, shallow depth
> of field.

## 4. Shared negative prompt

Use this block as the negative prompt (or append it as "avoid: ...") for every image:

> No text, letters, logos, watermarks, or brand marks. No real or famous people. No extreme
> flexibility, strained joints, or unsafe alignment. No medical settings, equipment, or clinical
> props. No extra limbs, extra fingers, or distorted anatomy. No explicit or revealing clothing.
> No religious symbols. No arrows, diagrams, or graphic overlays.

## 5. Yoga practices

Each entry: the slug (fixed, matches the seed), the title, a one-sentence prompt to follow the
shared art direction, a framing note, and a draft alt text.

### `mountain-pose` · Mountain Pose

- **Prompt:** A woman in her thirties with a medium build stands tall on a mat with feet hip-width apart, weight even, arms relaxed at her sides, and shoulders soft.
- **Framing:** Front view, full body centered, generous space above the head.
- **Alt text (draft):** Photo of a person standing tall in Mountain Pose with feet hip-width apart and arms relaxed at their sides.

### `childs-pose` · Child's Pose

- **Prompt:** An older man with a fuller build kneels on a mat with knees wide, hips resting toward the heels, torso folded forward, forehead on a folded blanket, and arms reaching ahead.
- **Framing:** Side view, slightly elevated camera, whole figure low in the frame.
- **Alt text (draft):** Photo of a person in Child's Pose, kneeling and folded forward with forehead resting on a folded blanket and arms reaching ahead.

### `cat-cow` · Cat-Cow

- **Prompt:** A young woman with deep brown skin is on hands and knees on a mat, wrists under shoulders and knees under hips, gently rounding her back upward in the Cat shape.
- **Framing:** Side view at mat height, full body with space on both sides.
- **Alt text (draft):** Photo of a person on hands and knees with a gently rounded back, moving through Cat-Cow.

### `downward-facing-dog` · Downward-Facing Dog

- **Prompt:** A middle-aged man with a slim build holds Downward-Facing Dog with hands shoulder-width apart, hips lifted into an upside-down V, knees generously bent, and heels lifted off the mat.
- **Framing:** Side view, full body including hands and feet, camera at hip height.
- **Alt text (draft):** Photo of a person in Downward-Facing Dog, hips lifted in an upside-down V with knees bent and heels lifted.

### `warrior-ii` · Warrior II

- **Prompt:** A woman in her fifties with a curvy build stands with feet wide, front knee bent over the ankle without passing the toes, back leg straight, and arms extended at shoulder height.
- **Framing:** Front view, wide enough to include both outstretched hands and both feet.
- **Alt text (draft):** Photo of a person in Warrior II with feet wide apart, front knee bent, and arms stretched out to the sides.

### `plank-pose` · Plank Pose

- **Prompt:** A young man with light skin and an athletic build holds a plank with hands under shoulders, body in one straight line from head to heels, and gaze down at the mat.
- **Framing:** Side view at mat height, full body from head to heels.
- **Alt text (draft):** Photo of a person in Plank Pose, body in one straight line from head to heels, supported on hands and toes.

### `warrior-i` · Warrior I

- **Prompt:** A woman in her forties with medium-brown skin steps one foot forward into a short stance, front knee bent over the ankle, back heel down at an angle, hips facing forward, and arms raised overhead with relaxed shoulders.
- **Framing:** Three-quarter front view, full body including raised hands.
- **Alt text (draft):** Photo of a person in Warrior I with one knee bent forward, back leg straight, and arms raised overhead.

### `triangle-pose` · Triangle Pose

- **Prompt:** An older woman with a slim build stands with feet wide and both legs straight but not locked, reaching the lower hand to a yoga block beside the front shin and the upper arm toward the ceiling.
- **Framing:** Front view, wide frame including the block and the raised hand.
- **Alt text (draft):** Photo of a person in Triangle Pose with legs wide, one hand on a block by the front shin, and the other arm reaching up.

### `extended-side-angle` · Extended Side Angle

- **Prompt:** A man in his thirties with a broad build bends the front knee over the ankle and rests the forearm on the front thigh while the top arm reaches forward past the ear.
- **Framing:** Front view, wide frame including the back foot and the extended hand.
- **Alt text (draft):** Photo of a person in Extended Side Angle with the front knee bent, forearm resting on the thigh, and top arm reaching forward.

### `tree-pose` · Tree Pose

- **Prompt:** A young woman with a medium build stands beside a plain wall with one fingertip touching it for balance, the sole of the lifted foot resting against the inner calf below the knee, and the other hand at the chest.
- **Framing:** Front view, full body with the wall at one edge of the frame.
- **Alt text (draft):** Photo of a person in Tree Pose beside a wall, one foot resting on the inner calf and one hand lightly touching the wall.

### `chair-pose` · Chair Pose

- **Prompt:** A middle-aged man with medium-brown skin bends both knees as if sitting back into a chair, knees behind the toes, chest lifted, and arms reaching forward at shoulder height.
- **Framing:** Side view, full body with space in front of the hands.
- **Alt text (draft):** Photo of a person in Chair Pose with knees bent, hips reaching back, and arms extended forward.

### `high-lunge` · High Lunge

- **Prompt:** A woman in her twenties with a slim build steps into a lunge with the front knee over the ankle, back heel lifted, back knee softly bent, and hands resting on her hips.
- **Framing:** Side view, full body from back toes to head.
- **Alt text (draft):** Photo of a person in High Lunge with the front knee bent, back heel lifted, and hands on the hips.

### `low-lunge` · Low Lunge

- **Prompt:** An older man with light skin kneels in a lunge with the back knee resting on a folded blanket, front knee over the ankle, and hands on yoga blocks on either side of the front foot.
- **Framing:** Side view at mat height, including both blocks and the blanket.
- **Alt text (draft):** Photo of a person in Low Lunge with the back knee on a folded blanket and hands resting on blocks beside the front foot.

### `garland-pose` · Garland Pose

- **Prompt:** A woman in her forties with a fuller build squats with feet wider than hips and toes turned out, heels supported on a rolled blanket, and palms together at the chest.
- **Framing:** Front view, camera slightly lower than eye level, full body including the blanket.
- **Alt text (draft):** Photo of a person in Garland Pose, squatting with heels on a rolled blanket and palms pressed together at the chest.

### `half-split` · Half Split

- **Prompt:** A young man with deep brown skin kneels on the back knee, straightens the front leg with a soft knee and flexed foot, and rests both hands on yoga blocks beside the front leg with a long spine.
- **Framing:** Side view at mat height, including both blocks.
- **Alt text (draft):** Photo of a person in Half Split, kneeling with one leg extended forward and hands resting on blocks.

### `gate-pose` · Gate Pose

- **Prompt:** A woman in her sixties with a medium build kneels on a folded blanket, extends one leg out to the side with the foot flat, and leans gently over it with one hand on the shin and the other arm arcing overhead.
- **Framing:** Front view, full body including the extended foot and raised hand.
- **Alt text (draft):** Photo of a person in Gate Pose, kneeling with one leg extended to the side and leaning gently over it.

### `puppy-pose` · Puppy Pose

- **Prompt:** A man in his thirties with a slim build starts on hands and knees with hips over the knees, walks his hands forward, and lowers his chest toward the mat with forehead resting on a block.
- **Framing:** Side view at mat height, full body including outstretched hands.
- **Alt text (draft):** Photo of a person in Puppy Pose with hips over the knees, arms stretched forward, and forehead resting on a block.

### `cobra-pose` · Cobra Pose

- **Prompt:** A young woman with light skin lies on her front and lifts her chest a little off the mat in a low cobra, elbows bent and close to her sides, and the tops of the feet resting down.
- **Framing:** Side view at mat height, full body from head to toes.
- **Alt text (draft):** Photo of a person in a low Cobra Pose, lying on their front with chest slightly lifted and elbows bent close to the body.

### `sphinx-pose` · Sphinx Pose

- **Prompt:** A middle-aged woman with deep brown skin lies on her front, propped on her forearms with elbows under her shoulders, chest gently lifted, and legs relaxed behind her.
- **Framing:** Side view at mat height, full body from head to toes.
- **Alt text (draft):** Photo of a person in Sphinx Pose, lying on their front and propped on their forearms with chest gently lifted.

### `locust-pose` · Locust Pose

- **Prompt:** A man in his forties with a broad build lies on his front with arms alongside his body and lifts his chest and legs a small amount off the mat, neck long and gaze down.
- **Framing:** Side view at mat height, full body from head to toes.
- **Alt text (draft):** Photo of a person in Locust Pose, lying on their front with chest and legs lifted slightly off the mat.

### `bridge-pose` · Bridge Pose

- **Prompt:** An older woman with medium-brown skin lies on her back with knees bent and feet hip-width apart, lifting her hips to a modest height with arms resting alongside her body.
- **Framing:** Side view at mat height, full body including feet and head.
- **Alt text (draft):** Photo of a person in Bridge Pose, lying on their back with knees bent and hips lifted.

### `staff-pose` · Staff Pose

- **Prompt:** A young man with a medium build sits tall on a folded blanket with legs extended straight ahead, feet flexed, and hands resting on the mat beside his hips.
- **Framing:** Side view, full body including the blanket and feet.
- **Alt text (draft):** Photo of a person in Staff Pose, sitting tall on a folded blanket with legs extended forward.

### `easy-pose` · Easy Pose

- **Prompt:** A woman in her fifties with light skin and a fuller build sits cross-legged on a cushion with her spine tall, hands resting on her knees, and shoulders relaxed.
- **Framing:** Front view, full body including the cushion.
- **Alt text (draft):** Photo of a person in Easy Pose, sitting cross-legged on a cushion with hands resting on the knees.

### `butterfly-pose` · Butterfly Pose

- **Prompt:** A man in his twenties with deep brown skin sits on a folded blanket with the soles of his feet together, knees falling out to the sides, and hands holding his ankles.
- **Framing:** Front view, full body with both knees in frame.
- **Alt text (draft):** Photo of a person in Butterfly Pose, sitting with the soles of the feet together and knees open to the sides.

### `seated-forward-fold` · Seated Forward Fold

- **Prompt:** A woman in her thirties with a slim build sits on a folded blanket with legs extended and knees softly bent, folding forward a little from the hips with hands resting on her shins.
- **Framing:** Side view at mat height, full body including feet.
- **Alt text (draft):** Photo of a person in Seated Forward Fold with knees softly bent and hands resting on the shins.

### `supine-twist` · Supine Twist

- **Prompt:** An older man with medium-brown skin lies on his back with both knees bent and lowered to one side, a cushion under the knees, and arms resting out to the sides.
- **Framing:** Elevated three-quarter view, full body including outstretched arms.
- **Alt text (draft):** Photo of a person in Supine Twist, lying on their back with both knees lowered to one side and arms out wide.

### `figure-four-stretch` · Figure Four Stretch

- **Prompt:** A woman in her forties with a medium build lies on her back with one foot on the mat, the other ankle crossed over that knee, and hands resting lightly on the shins.
- **Framing:** Side view at mat height, full body including head and feet.
- **Alt text (draft):** Photo of a person lying on their back in Figure Four Stretch, one ankle crossed over the opposite knee.

### `happy-baby` · Happy Baby

- **Prompt:** A young man with light skin lies on his back with knees drawn toward his armpits, shins vertical, and hands holding the backs of his thighs, his head resting on the mat.
- **Framing:** Side view at mat height, full body including raised feet.
- **Alt text (draft):** Photo of a person in Happy Baby, lying on their back with knees drawn in and hands holding the legs.

### `reclined-bound-angle` · Reclined Bound Angle

- **Prompt:** A woman in her sixties with deep brown skin lies on her back with the soles of her feet together, knees supported by cushions on each side, and hands resting on her belly.
- **Framing:** Elevated three-quarter view, full body including both cushions.
- **Alt text (draft):** Photo of a person in Reclined Bound Angle, lying on their back with soles together and knees supported by cushions.

### `legs-up-the-wall` · Legs-Up-the-Wall

- **Prompt:** A man in his fifties with a fuller build lies on his back on a mat with his legs resting up a plain wall, knees soft, and arms relaxed by his sides.
- **Framing:** Side view, full body with the plain wall at one edge of the frame.
- **Alt text (draft):** Photo of a person lying on their back with legs resting up a plain wall and arms relaxed by their sides.

## 6. Breathwork practices

Breathwork scenes show a relaxed seated (cushion or chair) or resting (reclined) adult in a natural
breathing posture, hands placed for the technique. No arrows, diagrams, or overlays.

### `belly-breathing` · Belly Breathing

- **Prompt:** A woman in her thirties with medium-brown skin lies on her back with knees bent and a cushion under her head, one hand resting on her belly and one on her chest, eyes softly closed.
- **Framing:** Elevated three-quarter view, full body with hands clearly visible.
- **Alt text (draft):** Photo of a person lying on their back with knees bent, one hand on the belly and one on the chest.

### `box-breathing` · Box Breathing

- **Prompt:** A man in his forties with a slim build sits upright on a chair with feet flat on the floor, hands resting on his thighs, and eyes softly closed.
- **Framing:** Front view, full body including the chair and feet.
- **Alt text (draft):** Photo of a person sitting upright on a chair with feet flat on the floor and hands resting on the thighs.

### `extended-exhale-breathing` · Extended Exhale Breathing

- **Prompt:** An older woman with light skin sits cross-legged on a cushion with hands resting in her lap, shoulders soft, and lips gently parted as she breathes out slowly.
- **Framing:** Front view, full body including the cushion.
- **Alt text (draft):** Photo of a person sitting cross-legged on a cushion with hands resting in the lap, breathing out slowly.

### `coherent-breathing` · Coherent Breathing

- **Prompt:** A young man with deep brown skin sits on a cushion with his back against a plain wall, legs loosely crossed, hands resting palms-down on his knees, and eyes softly closed.
- **Framing:** Front view, full body including the cushion and wall.
- **Alt text (draft):** Photo of a person sitting on a cushion against a wall with hands resting on the knees and eyes closed.

### `equal-breathing` · Equal Breathing

- **Prompt:** A woman in her fifties with a fuller build sits upright on a chair with feet flat on the floor, one hand resting on her lower ribs and the other on her thigh, with a calm, steady posture.
- **Framing:** Three-quarter front view, full body including the chair.
- **Alt text (draft):** Photo of a person sitting upright on a chair with one hand resting on the lower ribs.

### `three-part-breath` · Three-Part Breath

- **Prompt:** A middle-aged man with medium-brown skin lies on his back with knees bent, one hand resting on his belly and the other on his upper chest, eyes softly closed.
- **Framing:** Elevated three-quarter view, full body with hands clearly visible.
- **Alt text (draft):** Photo of a person lying on their back with knees bent, one hand on the belly and one on the upper chest.

### `alternate-nostril-breathing` · Gentle Alternate Nostril Breathing

- **Prompt:** A young woman with light skin sits cross-legged on a cushion with her spine tall, the right thumb and ring finger resting lightly near her nose, and the left hand resting on her knee.
- **Framing:** Front view, full body with the raised hand clearly visible.
- **Alt text (draft):** Photo of a person sitting cross-legged with the thumb and ring finger of one hand resting lightly near the nose.

### `humming-breath` · Humming Breath

- **Prompt:** An older man with a slim build sits upright on a cushion with eyes closed, lips softly closed, hands resting in his lap, and shoulders relaxed.
- **Framing:** Front view, full body including the cushion.
- **Alt text (draft):** Photo of a person sitting on a cushion with eyes and lips softly closed and hands resting in the lap.

## 7. Generation and integration checklist

Only after the owner approves the generator and the pass:

1. Generate each image from the shared art direction, the practice prompt, and the shared negative
   prompt. Reject any result that shows unsafe alignment, distorted anatomy, text, logos, or an
   identifiable real person.
2. Resize to two sizes, 4:3: **1280×960** (detail) and **640×480** (cards).
3. Export as **WebP** (quality about 75–80) with a **JPEG** fallback (quality about 80) only if the
   owner wants one. Strip metadata. Aim for roughly 150 KB or less at 1280×960 and 60 KB or less
   at 640×480.
4. Name files by slug, for example `public/images/practices/tree-pose.webp` and
   `public/images/practices/tree-pose-640.webp`. Commit them as static repository assets.
5. Propose seed/migration updates for `image_path`, `image_alt`, `source`, `license`, and
   `image_attribution` (generator, model/version, date, and terms). Keep `is_placeholder = true`.
6. Update `tests/unit/practice-images.test.ts` (and its size and format rules) for the new file
   type, then run `npm run lint`, `npm run typecheck`, `npm run test`, and `npm run build`.
7. Request owner review of every image and its alt text. Only the owner clears `is_placeholder`.
