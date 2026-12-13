# Practice Image Prompts

> **Status:** Realistic-image pass **approved by the owner on 2026-12-03** (Route A: the owner
> generates the images outside the app and provides the files). Issue #52 (YF-25) created this
> manifest; Issues #56 (YF-26, practices) and #57 (YF-27, Home hero) use it.
> **No realistic images exist in the repository yet.** The SVG illustrations stay as the fallback.

## 1. Purpose and status

- This manifest drives the **owner-approved realistic-image pass** (owner decision 2026-12-03,
  Route A) for all 41 practices and the Home hero, so every image is produced with one consistent
  art direction.
- **Route A:** the owner generates every image with a generator of their choice, outside the app,
  and provides the files through the intake folder (§10). No stock photography. No generator API
  key, token, or credential is used by, or stored in, the app or the repository. Agents do not
  generate images.
- The original SVG illustrations described in
  [practice-illustrations.md](practice-illustrations.md) **remain in the repository** as the
  rollback and fallback. The site keeps using them until the owner applies the content migration
  that points `image_path` at the new WebP files.
- Scope: all 41 practices in `supabase/seed/practices.json` (30 Yoga, 8 Breathwork, and
  3 Meditation), one entry per slug, plus one Home hero scene (§8), which is not a practice entry.
- `tests/unit/practice-image-prompts.test.ts` checks that every Yoga, Breathwork, and Meditation
  slug in the seed appears here exactly once, with its seed title, in its type's section; that no
  other slug appears; and that the Home hero section and the owner intake guide exist.

## 2. Governance

- **Owner decision recorded.** Using an image generator is a new external service (CLAUDE.md §5).
  The owner approved the pass on 2026-12-03 (Route A, §9) and chooses the generator; the
  generator, model/version, date, and terms are recorded **per asset** (§10). Agents never
  generate images or call a generator.
- **AI-made imagery stays placeholder.** Every generated image is AI-made. The practice keeps
  `is_placeholder = true` and a visible disclosure until the owner reviews the image
  (POLICY §6; RC-11, OQ-02). Per the owner decision of 2026-12-03, the on-image disclosure wording
  becomes "AI-generated visual"; Issue #58 changes the UI. Agents never mark content reviewed.
- **Record provenance.** For each image, record the generator and model/version, the generation
  date, and the licence or terms of use in the practice's `source`, `license`, and
  `image_attribution` fields. Content changes are proposed as seed/migration files and applied
  only by the owner. Confirm the generator's terms allow use in a public repository and public
  website. Image licensing remains open (OQ-02) until the owner decides.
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
> 4:3 landscape. Camera height by posture: mat height for prone, kneeling, and floor poses; chest
> height for standing and seated poses; slightly elevated three-quarter view for reclined poses.
> Side view by default; front view for wide-stance and seated poses. Consistent ~50mm lens feel.
> Shallow depth of field.

Each prompt below describes the body position directly rather than relying on the pose name, so a
generator does not draw the animal, object, or person a name refers to. Every entry names an age,
a build, and a skin tone (light, olive, medium-brown, or deep brown); these are spread across all
practice sections and genders.

## 4. Shared negative prompt

Use this block as the negative prompt (or append it as "avoid: ...") for every image:

> No text, letters, logos, watermarks, or brand marks. No real or famous people. Only one person
> in the frame. No animals, children, or babies. No furniture unless the prompt names it. Nothing
> that literally illustrates a pose name (for example insects, flowers, garlands, trees, bridges,
> gates, or staffs). No extreme flexibility, strained joints, or unsafe alignment. No medical
> settings, equipment, or clinical props. No extra limbs, extra fingers, or distorted anatomy. No
> explicit or revealing clothing. No religious iconography, statues, altars, beads, candles, or
> prayer objects. No arrows, diagrams, or graphic overlays.

## 5. Yoga practices

Each entry: the slug (fixed, matches the seed), the title, a one-sentence prompt to follow the
shared art direction, a framing note, and a draft alt text.

### `mountain-pose` · Mountain Pose

- **Prompt:** A woman in her thirties with light skin and a medium build stands tall on a mat with feet hip-width apart, weight even, knees soft, not locked, arms relaxed at her sides, and shoulders soft.
- **Framing:** Standing: side view at chest height, full body with generous space above the head.
- **Alt text (draft):** Photo of a person standing tall in Mountain Pose with feet hip-width apart and arms relaxed at their sides.

### `childs-pose` · Child's Pose

- **Prompt:** A man in his sixties with olive skin and a fuller build kneels on a mat with knees wide, hips resting back toward the heels, torso folded forward between the thighs, forehead on a folded blanket, and arms reaching ahead.
- **Framing:** Kneeling: side view at mat height, whole figure low in the frame.
- **Alt text (draft):** Photo of a person in Child's Pose, kneeling and folded forward with forehead resting on a folded blanket and arms reaching ahead.

### `cat-cow` · Cat-Cow

- **Prompt:** A woman in her twenties with deep brown skin and a slim build is on hands and knees on a mat with a folded blanket under the knees, wrists under shoulders and knees under hips, gently rounding the whole back upward toward the ceiling, head relaxed down.
- **Framing:** Kneeling: side view at mat height, full body with space on both sides.
- **Alt text (draft):** Photo of a person on hands and knees with the back gently rounded upward, one phase of Cat-Cow.

### `downward-facing-dog` · Downward-Facing Dog

- **Prompt:** A man in his forties with medium-brown skin and a slim build presses into hands and feet with hips lifted into an upside-down V, hands shoulder-width apart, knees generously bent, heels lifted off the mat.
- **Framing:** Floor pose: side view at mat height, full body including hands and feet.
- **Alt text (draft):** Photo of a person in Downward-Facing Dog, hips lifted in an upside-down V with knees bent and heels lifted.

### `warrior-ii` · Warrior II

- **Prompt:** A woman in her fifties with olive skin and a fuller build stands with feet a moderate distance apart, front knee bent over the ankle without passing the toes, back leg straight, and arms extended at shoulder height.
- **Framing:** Wide stance: front view at chest height, wide enough to include both outstretched hands and both feet.
- **Alt text (draft):** Photo of a person in Warrior II with feet apart, front knee bent, and arms stretched out to the sides.

### `plank-pose` · Plank Pose

- **Prompt:** A man in his twenties with light skin and a broad build supports the body on hands and toes, hands under shoulders, body in one straight line from head to heels, gaze down at the mat.
- **Framing:** Floor pose: side view at mat height, full body from head to heels.
- **Alt text (draft):** Photo of a person in Plank Pose, body in one straight line from head to heels, supported on hands and toes.

### `warrior-i` · Warrior I

- **Prompt:** A woman in her forties with medium-brown skin and a medium build steps one foot forward into a short stance, front knee bent over the ankle, back leg long and straight but not locked with the back heel down at an angle, hips facing forward, and arms raised overhead with relaxed shoulders.
- **Framing:** Standing: side view at chest height, full body including raised hands.
- **Alt text (draft):** Photo of a person in Warrior I with one knee bent forward, back leg straight, and arms raised overhead.

### `triangle-pose` · Triangle Pose

- **Prompt:** A woman in her sixties with deep brown skin and a slim build stands with feet wide and both legs straight but not locked, tilting the torso sideways over the front leg, the lower hand resting on a yoga block beside the front shin and the upper arm reaching toward the ceiling.
- **Framing:** Wide stance: front view at chest height, wide frame including the block and the raised hand.
- **Alt text (draft):** Photo of a person in Triangle Pose with legs wide, one hand on a block by the front shin, and the other arm reaching up.

### `extended-side-angle` · Extended Side Angle

- **Prompt:** A man in his thirties with olive skin and a broad build stands with feet wide, bends the front knee over the ankle, rests the forearm on the front thigh, and the top arm reaches overhead alongside the ear.
- **Framing:** Wide stance: front view at chest height, wide frame including the back foot and the extended hand.
- **Alt text (draft):** Photo of a person in Extended Side Angle with the front knee bent, forearm resting on the thigh, and top arm reaching overhead alongside the ear.

### `tree-pose` · Tree Pose

- **Prompt:** A woman in her sixties with light skin and a fuller build balances on one leg beside a plain wall with one fingertip touching it, the sole of the lifted foot resting against the inner calf below the knee, and the other hand at the chest.
- **Framing:** Standing: side view at chest height, full body with the wall at one edge of the frame.
- **Alt text (draft):** Photo of a person in Tree Pose beside a wall, one foot resting on the inner calf and one hand lightly touching the wall.

### `chair-pose` · Chair Pose

- **Prompt:** A man in his fifties with deep brown skin and a medium build bends both knees and sends the hips back as if about to sit, with no chair or seat present, knees behind the toes, chest lifted, and arms reaching forward at shoulder height.
- **Framing:** Standing: side view at chest height, full body with space in front of the hands.
- **Alt text (draft):** Photo of a person in Chair Pose with knees bent, hips reaching back, and arms extended forward.

### `high-lunge` · High Lunge

- **Prompt:** A woman in her twenties with olive skin and a slim build steps into a lunge with the front knee over the ankle, back heel lifted, back knee softly bent, and hands resting on her hips.
- **Framing:** Standing: side view at chest height, full body from back toes to head.
- **Alt text (draft):** Photo of a person in High Lunge with the front knee bent, back heel lifted, and hands on the hips.

### `low-lunge` · Low Lunge

- **Prompt:** A man in his sixties with light skin and a medium build kneels in a lunge with the back knee resting on a folded blanket, front knee over the ankle, and hands on yoga blocks on either side of the front foot.
- **Framing:** Kneeling: side view at mat height, including both blocks and the blanket.
- **Alt text (draft):** Photo of a person in Low Lunge with the back knee on a folded blanket and hands resting on blocks beside the front foot.

### `garland-pose` · Garland Pose

- **Prompt:** A woman in her forties with medium-brown skin and a fuller build squats low with feet wider than hips and toes turned out, heels supported on a rolled blanket, forearms resting lightly against the inner knees with hands loosely joined in front of the chest.
- **Framing:** Wide-stance floor pose: front view at mat height, full body including the blanket.
- **Alt text (draft):** Photo of a person in Garland Pose, squatting with heels on a rolled blanket, forearms resting lightly against the inner knees and hands loosely joined in front of the chest.

### `half-split` · Half Split

- **Prompt:** A man in his twenties with deep brown skin and a slim build kneels on the back knee, straightens the front leg with a soft knee and flexed foot, and rests both hands on yoga blocks beside the front leg with a long spine.
- **Framing:** Kneeling: side view at mat height, including both blocks.
- **Alt text (draft):** Photo of a person in Half Split, kneeling with one leg extended forward and hands resting on blocks.

### `gate-pose` · Gate Pose

- **Prompt:** A woman in her sixties with olive skin and a medium build kneels upright on a folded blanket, extends one leg straight out to the side with the foot flat, and bends the torso gently sideways over it with one hand on the shin and the other arm arcing overhead.
- **Framing:** Kneeling, wide stance: front view at mat height, full body including the extended foot and raised hand.
- **Alt text (draft):** Photo of a person in Gate Pose, kneeling with one leg extended to the side and leaning gently over it.

### `puppy-pose` · Puppy Pose

- **Prompt:** A man in his thirties with medium-brown skin and a slim build kneels with hips stacked over the knees, arms stretched forward, chest lowered toward the mat, and forehead resting on a block.
- **Framing:** Kneeling: side view at mat height, full body including outstretched hands.
- **Alt text (draft):** Photo of a person in Puppy Pose with hips over the knees, arms stretched forward, and forehead resting on a block.

### `cobra-pose` · Cobra Pose

- **Prompt:** A woman in her twenties with light skin and a medium build lies face down on a mat and lifts the chest a little off the mat, elbows bent and close to the sides, tops of the feet resting down.
- **Framing:** Prone: side view at mat height, full body from head to toes.
- **Alt text (draft):** Photo of a person in a low Cobra Pose, lying on their front with chest slightly lifted and elbows bent close to the body.

### `sphinx-pose` · Sphinx Pose

- **Prompt:** A woman in her fifties with deep brown skin and a slim build lies face down, propped on her forearms with elbows under her shoulders, chest gently lifted, and legs relaxed behind her.
- **Framing:** Prone: side view at mat height, full body from head to toes.
- **Alt text (draft):** Photo of a person in Sphinx Pose, lying on their front and propped on their forearms with chest gently lifted.

### `locust-pose` · Locust Pose

- **Prompt:** A man in his forties with olive skin and a broad build lies face down with arms alongside his body and lifts his chest and legs a small amount off the mat, neck long and gaze down.
- **Framing:** Prone: side view at mat height, full body from head to toes.
- **Alt text (draft):** Photo of a person in Locust Pose, lying on their front with chest and legs lifted slightly off the mat.

### `bridge-pose` · Bridge Pose

- **Prompt:** A woman in her sixties with medium-brown skin and a fuller build lies on her back with knees bent and feet hip-width apart on the mat, lifting her hips to a modest height with arms resting alongside her body.
- **Framing:** Reclined: slightly elevated three-quarter view, full body including feet and head.
- **Alt text (draft):** Photo of a person in Bridge Pose, lying on their back with knees bent and hips lifted.

### `staff-pose` · Staff Pose

- **Prompt:** A man in his twenties with light skin and a medium build sits upright on a folded blanket with both legs extended straight ahead, feet flexed, and hands resting on the mat beside his hips.
- **Framing:** Seated: front view at chest height, full body including the blanket and feet.
- **Alt text (draft):** Photo of a person in Staff Pose, sitting tall on a folded blanket with legs extended forward.

### `easy-pose` · Easy Pose

- **Prompt:** A woman in her fifties with deep brown skin and a fuller build sits cross-legged on a cushion with her spine tall, hands resting on her knees, and shoulders relaxed.
- **Framing:** Seated: front view at chest height, full body including the cushion.
- **Alt text (draft):** Photo of a person in Easy Pose, sitting cross-legged on a cushion with hands resting on the knees.

### `butterfly-pose` · Butterfly Pose

- **Prompt:** A man in his thirties with olive skin and a slim build sits on a folded blanket with the soles of his feet pressed together, knees falling out to the sides, and hands holding his ankles.
- **Framing:** Seated: front view at chest height, full body with both knees in frame.
- **Alt text (draft):** Photo of a person in Butterfly Pose, sitting with the soles of the feet together and knees open to the sides.

### `seated-forward-fold` · Seated Forward Fold

- **Prompt:** A woman in her thirties with medium-brown skin and a slim build sits on a folded blanket with legs extended and knees softly bent, folding forward a little from the hips with hands resting on her shins.
- **Framing:** Seated: front view at chest height, full body including feet.
- **Alt text (draft):** Photo of a person in Seated Forward Fold with knees softly bent and hands resting on the shins.

### `supine-twist` · Supine Twist

- **Prompt:** A man in his sixties with deep brown skin and a medium build lies on his back with both knees bent and lowered to one side, a cushion under the knees, and arms resting out to the sides.
- **Framing:** Reclined: slightly elevated three-quarter view, full body including outstretched arms.
- **Alt text (draft):** Photo of a person in Supine Twist, lying on their back with both knees lowered to one side and arms out wide.

### `figure-four-stretch` · Figure Four Stretch

- **Prompt:** A woman in her forties with light skin and a medium build lies on her back with one foot flat on the mat, the other ankle crossed over that knee, and hands resting lightly on the shins.
- **Framing:** Reclined: slightly elevated three-quarter view, full body including head and feet.
- **Alt text (draft):** Photo of a person lying on their back in Figure Four Stretch, one ankle crossed over the opposite knee.

### `happy-baby` · Happy Baby

- **Prompt:** An adult man in his twenties with medium-brown skin and a fuller build lies on his back with knees drawn wide toward his armpits, shins vertical and soles of the feet facing the ceiling, hands holding the backs of his thighs, head resting on the mat.
- **Framing:** Reclined: slightly elevated three-quarter view, full body including raised feet.
- **Alt text (draft):** Photo of a person in Happy Baby, lying on their back with knees drawn in and hands holding the legs.

### `reclined-bound-angle` · Reclined Bound Angle

- **Prompt:** A woman in her sixties with olive skin and a slim build lies on her back with the soles of her feet together, knees supported by cushions on each side, and hands resting on her belly.
- **Framing:** Reclined: slightly elevated three-quarter view, full body including both cushions.
- **Alt text (draft):** Photo of a person in Reclined Bound Angle, lying on their back with soles together and knees supported by cushions.

### `legs-up-the-wall` · Legs-Up-the-Wall

- **Prompt:** A man in his fifties with light skin and a fuller build lies on his back on a mat with his legs resting up a plain wall, knees soft, and arms relaxed by his sides.
- **Framing:** Reclined: slightly elevated three-quarter view, full body with the plain wall at one edge of the frame.
- **Alt text (draft):** Photo of a person lying on their back with legs resting up a plain wall and arms relaxed by their sides.

## 6. Breathwork practices

Breathwork scenes show a relaxed seated (cushion or chair) or resting (reclined) adult in a natural
breathing posture, hands placed for the technique. No arrows, diagrams, or overlays.

### `belly-breathing` · Belly Breathing

- **Prompt:** A woman in her thirties with deep brown skin and a medium build lies on her back with knees bent and a cushion under her head, one hand resting on her belly and one on her chest, eyes softly closed.
- **Framing:** Reclined: slightly elevated three-quarter view, full body with hands clearly visible.
- **Alt text (draft):** Photo of a person lying on their back with knees bent, one hand on the belly and one on the chest.

### `box-breathing` · Box Breathing

- **Prompt:** A man in his forties with light skin and a slim build sits upright on a plain wooden chair with feet flat on the floor, hands resting on his thighs, and eyes softly closed.
- **Framing:** Seated on a chair: front view at chest height, full body including the chair and feet.
- **Alt text (draft):** Photo of a person sitting upright on a chair with feet flat on the floor and hands resting on the thighs.

### `extended-exhale-breathing` · Extended Exhale Breathing

- **Prompt:** A woman in her sixties with olive skin and a fuller build sits cross-legged on a cushion with hands resting in her lap, shoulders soft, and lips softly parted as she breathes out slowly.
- **Framing:** Seated: front view at chest height, full body including the cushion.
- **Alt text (draft):** Photo of a person sitting cross-legged on a cushion with hands resting in the lap and lips softly parted.

### `coherent-breathing` · Coherent Breathing

- **Prompt:** A man in his twenties with medium-brown skin and a medium build sits on a cushion with his back against a plain wall, legs loosely crossed, hands resting palms-down on his knees, and eyes softly closed.
- **Framing:** Seated: front view at chest height, full body including the cushion and wall.
- **Alt text (draft):** Photo of a person sitting on a cushion against a wall with hands resting on the knees and eyes closed.

### `equal-breathing` · Equal Breathing

- **Prompt:** A woman in her fifties with light skin and a slim build sits in a kneeling position with a cushion between her heels, spine tall, hands resting palms-up on her thighs, and gaze softly lowered.
- **Framing:** Seated kneeling: front view at chest height, full body including the cushion.
- **Alt text (draft):** Photo of a person sitting in a kneeling position on a cushion with hands resting palms-up on the thighs.

### `three-part-breath` · Three-Part Breath

- **Prompt:** A man in his fifties with deep brown skin and a fuller build sits tall and cross-legged on a cushion, one hand resting on his belly and the other on his upper chest, eyes softly closed.
- **Framing:** Seated: front view at chest height, full body with both hands clearly visible.
- **Alt text (draft):** Photo of a person sitting tall on a cushion with one hand on the belly and one on the upper chest.

### `alternate-nostril-breathing` · Gentle Alternate Nostril Breathing

- **Prompt:** A woman in her twenties with medium-brown skin and a fuller build sits cross-legged on a cushion with her spine tall, the right thumb and ring finger resting lightly near her nose, and the left hand resting on her knee.
- **Framing:** Seated: front view at chest height, full body with the raised hand clearly visible.
- **Alt text (draft):** Photo of a person sitting cross-legged with the thumb and ring finger of one hand resting lightly near the nose.

### `humming-breath` · Humming Breath

- **Prompt:** A man in his sixties with olive skin and a slim build sits upright on a plain wooden chair with eyes closed, lips softly closed, hands resting in his lap, and shoulders relaxed.
- **Framing:** Seated on a chair: front view at chest height, full body including the chair and feet.
- **Alt text (draft):** Photo of a person sitting on a chair with eyes and lips softly closed and hands resting in the lap.

## 7. Meditation practices

Meditation scenes show one calm adult seated (cushion or chair) or reclined, in a quiet, natural
posture that matches the practice instructions. No religious symbols, statues, beads, candles, or
altars; no mudras or ritual hand gestures; no glow, light bands, halos, hearts, or other symbolic
effects; no arrows, diagrams, or overlays. The feeling of the practice comes only from posture and a calm, relaxed expression.

### `breath-awareness-meditation` · Breath Awareness Meditation

- **Prompt:** A woman in her forties with olive skin and a medium build sits cross-legged on a cushion with her back upright, hands resting loosely in her lap, shoulders relaxed, and eyes softly closed.
- **Framing:** Seated: front view at chest height, full body including the cushion, with calm empty space around the figure.
- **Alt text (draft):** Photo of a person sitting cross-legged on a cushion with an upright back, hands resting in the lap and eyes closed.

### `body-scan-meditation` · Body Scan Meditation

- **Prompt:** A man in his forties with deep brown skin and a fuller build lies on his back on a mat with a thin cushion under his head and a rolled blanket under his knees, arms resting a little away from his sides with palms up, and eyes softly closed.
- **Framing:** Reclined: slightly elevated three-quarter view, full body from head to feet including the blanket.
- **Alt text (draft):** Photo of a person lying on their back on a mat with a cushion under the head, a rolled blanket under the knees, and arms resting a little away from the sides, palms up.

### `loving-kindness-meditation` · Loving-Kindness Meditation

- **Prompt:** A woman in her sixties with medium-brown skin and a slim build sits upright on a cushion with legs loosely crossed, relaxed hands resting one over the other in her lap with no formal hand gesture, shoulders soft, eyes softly closed, and a gentle, warm, relaxed expression with a slight smile.
- **Framing:** Seated: front view at chest height, full body including the cushion; the face is clearly visible so the warm expression reads at card size.
- **Alt text (draft):** Photo of a person sitting on a cushion with hands resting in the lap, eyes closed, and a gentle, warm expression.

## 8. Home hero

One premium hero scene for the Home page (Issue #57, YF-27). It is **not a practice entry** and has
no slug. The concept below was **approved by the owner on 2026-12-03** (realistic synthetic man in
his fifties in Easy Pose; calm sunlit sage-and-cream studio; generous negative space for the
headline and calls to action). It follows the shared art direction (§3) and negative prompt (§4), except that it is
delivered in two crops instead of 4:3.

**Prompt:** A calm, sunlit, minimal studio in sage and cream tones with soft morning daylight from
one side and a plain light wall. One adult, a man in his fifties with medium-brown skin and a
medium build, sits in an easy, recognizable beginner pose (cross-legged on a cushion on a plain
mat, spine tall, hands resting on the knees, shoulders relaxed, calm expression). Uncluttered
floor, perhaps one plain folded blanket beside the mat. Generous, low-detail negative space on one
side of the frame for headline text.

**Required crops** (two separate source files of the same scene; center-cropped by the pipeline, so
compose each file the way it should appear):

| File name | Aspect | Recommended source | Minimum source | Delivered |
|---|---|---|---|---|
| `home-hero-desktop.*` | ~16:9 landscape | 2400×1350 | 1920×1080 | 1920×1080 WebP, ≤ 300 KB |
| `home-hero-mobile.*` | ~4:5 portrait (mobile and tablet) | 1600×2000 | 1500×1875 | 1200×1500 WebP, ≤ 300 KB |

- **Desktop composition:** the person sits in the right third (or left third) of the frame; the
  other side is calm, light, low-detail wall and floor for the headline and buttons.
- **Mobile composition:** the person sits in the lower half of the frame; the upper part is calm,
  light, low-detail space for the headline.
- **Text-over-image contrast:** text must meet WCAG 2.2 AA (4.5:1 for body text, 3:1 for large
  text) against the actual pixels behind it. Keep the text area even in tone (no bright highlights,
  window frames, or busy texture) so dark text on the light negative space passes, or so a solid
  or semi-opaque panel behind the text can be used without hiding the person. Contrast is checked
  on the delivered crops during #57, at 320, 375, 768, and 1280 px widths.
- **Alt text:** decided in review for #57: either decorative (`alt=""`) or a short meaningful alt,
  for example "Photo of a person sitting cross-legged on a cushion in a calm, sunlit studio."
- **Hero negative additions:** no visible windows with outside views of identifiable places, no
  plants that dominate the frame, no text, signage, or logos on walls or clothing.

## 9. Owner decisions (2026-12-03)

The owner confirmed the following on **2026-12-03**. They replace the earlier defaults table.

| Decision | Recorded owner decision (2026-12-03) |
|---|---|
| Generation route | **Route A**: the owner generates the images externally and provides the files. No stock photography. No API key or generator credential in the app or the repository. |
| Scope | All 41 practices (30 Yoga, 8 Breathwork, **including all 3 Meditation**) plus the Home hero. |
| Garland Pose hand position | Forearms resting lightly against the inner knees, **hands loosely joined** in front of the chest (as in the entry above). |
| Plank Pose depiction | **Full plank** on hands and toes, matching the practice instructions (not the knees-down variant). |
| Provenance metadata | Owner's words: "Keep provenance metadata for every generated asset". **Approach accepted by the owner on 2026-12-04** (§10, item 6): committed `docs/image-provenance.json` with source and output SHA-256 and the owner's provenance fields, plus the owner keeping the original files outside the public repository, plus the visible disclosure. |
| Generator choice and terms | **Chosen by the owner**, recorded per asset in `image-intake/provenance.json` and carried into `docs/image-provenance.json`. |
| Disclosure wording | Image disclosure becomes "AI-generated visual" (UI change in Issue #58, not in this manifest). Recorded in POLICY §6 as the approved label; the detail page adds "This practice's text and visual were created with AI and have not yet been reviewed by a person." only while `is_placeholder = true`. |
| Home hero concept | **Approved** as proposed in §8: a realistic synthetic man in his fifties in Easy Pose, in a calm sunlit sage-and-cream wellness studio, with generous negative space for the YogaFlow headline and calls to action. |
| Fallback | All existing SVG illustrations stay in the repository as rollback and fallback. |

## 10. Owner intake guide

How the owner hands generated images to the pipeline. The owner only adds the files and the
provenance file described below; **after the owner adds them, the agent runs the pipeline steps in
§11** (validation, conversion, tests) and reports back for review.

1. **Folder.** Put the files in a folder named `image-intake` inside the main YogaFlow folder (the
   one that contains `package.json`). This folder is in `.gitignore`: nothing in it is committed,
   so source files never reach the public repository by accident.
2. **File names.** Exactly one file per image, named by slug with a `.png`, `.jpg`, `.jpeg`, or
   `.webp` extension, for example `tree-pose.png`. The hero files are `home-hero-desktop.*` and
   `home-hero-mobile.*`. Any other name is rejected. Do not provide two files for the same name.
3. **Source size.** Practices: at least **1600×1200**, 4:3 landscape preferred (the pipeline
   center-crops to 4:3, so other ratios lose part of the image and produce a warning). Hero: see the
   table in §8.
4. **Content.** Only images you generated with your chosen AI generator — no photographs of real
   people (including yourself) and no stock images. One person per image; no text, logos, or
   watermarks; the pose matches the entry and its beginner-safe variant. Reject and regenerate
   anything that fails the §4 negative prompt.
5. **Provenance file (required).** Add `image-intake/provenance.json` describing **every** file:

   ```json
   {
     "files": {
       "tree-pose.png": {
         "generator": "Name of the image generator",
         "model_version": "Model or version used",
         "generated_on": "2026-12-04",
         "prompt": "manifest",
         "terms": "https://link-to-the-generator-terms or a short note",
         "embedded_ai_provenance": "yes",
         "notes": "Optional, for example: second attempt"
       }
     }
   }
   ```

   - `generated_on`: the generation date in the format `YYYY-MM-DD`, for example `2026-12-04`.
   - `prompt`: `"manifest"` when the §3 art direction + the entry prompt + the §4 negative prompt
     were used unchanged; otherwise the exact prompt text used.
   - `embedded_ai_provenance`: `"yes"`, `"no"`, or `"unknown"`, saying whether the original file
     carries embedded AI-provenance data (for example C2PA Content Credentials or an IPTC
     "AI-generated" field).
   - No personal data (names, e-mail addresses, account IDs, file paths on your computer) and no
     secrets. The pipeline rejects e-mail addresses, local file paths, links with a query string
     (`?…=`), token- or key-like values, and unexpected fields, without repeating the value in
     its message.
6. **Provenance after conversion (accepted by the owner, 2026-12-04).** Converting to WebP **re-encodes** the image.
   The new file does **not** carry over embedded metadata: EXIF, location data, **and any C2PA or
   other embedded AI-provenance data are removed**. Removing personal and location metadata is
   intended; losing the embedded AI marking is a side effect. Provenance is therefore kept in two
   places instead:
   - (a) the pipeline writes a committed record, `docs/image-provenance.json`, with, for each
     output file: name, kind, output path, size, SHA-256 of the output, source file name, SHA-256
     of the source, source size, the crop, the WebP quality, and the owner's provenance fields
     above; and
   - (b) the **owner keeps the original generated files** somewhere durable **outside the public
     repository** (for example a private backup drive or private cloud folder, not only the
     gitignored `image-intake` folder), so each original can be matched to its record by its
     SHA-256.

   The visible "AI-generated visual" disclosure on the page also stays. **The owner accepted this
   approach on 2026-12-04** as the way the decision "Keep provenance metadata for every generated
   asset" (§9) is met: the committed record (a) plus the owner-kept originals (b) plus the visible
   disclosure. Embedded C2PA data is not carried into the published WebP files.
7. **Read the provenance record before merge.** `docs/image-provenance.json` is committed to the
   public repository. Before any pull request that changes it is merged, the owner reads its diff
   to confirm it holds only the expected generator, date, terms, prompt, and file details, and
   nothing personal.

Size note: the pipeline targets **≤ 180 KB** per practice image (≤ 300 KB per hero crop); the tests
allow up to 250 KB per practice image only as a hard ceiling.

## 11. Pipeline and integration checklist

The agent runs these steps from the main YogaFlow folder (the one that contains `package.json`)
after the owner has added the files. The script needs **Node 24 or later** (it relies on Node's
built-in TypeScript type stripping; `package.json` declares `"engines": { "node": ">=24" }`) and
uses only Node and Playwright's bundled Chromium (an existing development dependency); it needs no
network access or API key and never connects to Supabase.

1. **Pilot first.** Generate a few images (for example one standing, one floor, and one seated
   practice), place them and `provenance.json` in `image-intake/`, and validate:
   `npm run images:prepare -- --check --only mountain-pose,childs-pose,easy-pose`
2. **Convert the pilot:** `npm run images:prepare -- --only mountain-pose,childs-pose,easy-pose`.
   This writes `public/images/practices/<slug>.webp` (center-crop 4:3, 1280×960, WebP quality 0.8
   stepping down to 0.5 until the file is ≤ 180 KB) and updates `docs/image-provenance.json`.
   Hero files go to `public/images/home/home-hero-desktop.webp` (1920×1080) and
   `home-hero-mobile.webp` (1200×1500), each ≤ 300 KB. SVG files are never touched. If any file
   fails validation or does not fit its size budget, nothing is written.
3. **Review the pilot** (owner and ux-policy-reviewer): correct pose, beginner-safe variant that
   matches the caution, plausible anatomy, one person, no text or logos. Lock the art direction.
4. **Batches.** Repeat steps 1–2 for the remaining practices, then
   `npm run images:prepare -- --check` with all files present (the report lists any still missing).
5. **Content migration (proposed, owner applies).** Propose a content-only migration and seed
   update for `image_path` (`/images/practices/<slug>.webp`), `image_alt` (describes the actual
   image; start from the draft alt text above), and `source` / `license` / `image_attribution`
   (generator, model/version, date, and terms from `docs/image-provenance.json`). Keep
   `is_placeholder = true`. Regenerate `supabase/seed.sql` with `npm run seed:generate`.
6. **Checks.** `npm run lint`, `npm run typecheck`, `npm run test` (the image tests accept SVG or
   WebP rows and check each WebP for a RIFF/WEBP header, 1280×960, and ≤ 250 KB), `npm run build`,
   and `npm run test:e2e` for the page changes.
7. **Owner review.** The owner reviews every image and its alt text. Only the owner applies the
   migration and only the owner clears `is_placeholder`.

Options: `--check` validates only and writes nothing; `--only a,b` limits the run to some names;
`--intake <dir>` and `--out <dir>` point at other folders for a dry run (`--out` must be the
repository root or a folder outside the repository).

## 12. Pilot (2026-12-04)

The owner delivered 9 pilot files (7 practices: `mountain-pose`, `warrior-ii`, `tree-pose`,
`downward-facing-dog`, `belly-breathing`, `box-breathing`, `body-scan-meditation`; plus both hero
files) and decided on **2026-12-04**:

- **Designed visuals accepted.** The files are not regenerated. The owner accepts them as
  intentionally designed AI visuals, even though they contain typography, a "YogaFlow" logo,
  titles, benefit icon lists, a breathing diagram, and decorative props. The source PNGs are never
  modified. Practice sources are 1448×1086 (~4:3). The hero sources are 1672×941 (desktop) and
  941×1672 (mobile) and are used at their native size, never upscaled.
- **Provenance format.** The owner's `provenance.json` uses
  `{ "schema_version": 1, "assets": [{ "file": "<name>.png", ...fields }] }`. The pipeline accepts
  it alongside the `files` shape in §10 and validates and screens the same fields.

**Policy-driven crop rule.** The designed side panels contain health and benefit claims (for
example "Calms the Nervous System", "Reduces Stress & Anxiety", "Improves Rest & Sleep", "Supports
Spinal Health"). These must not appear on the site (POLICY §2), and the titles would also duplicate
the page's own text. So **no rendered text, claim, logo, icon, or diagram from an image may be
visible on the site**, not even partially. Each image is cropped around the person only. The crops
are committed in `scripts/image-crops.json` (source pixels). Practice crops are 4:3 within 1 px.
The output is the crop size, scaled down to at most 1280×960, and must be at least 640×480.
Nothing is upscaled. Without a configured crop, the pipeline uses a centered 4:3 crop.

**Practice images: not shipped.** None of the 7 practice files can be cropped to 4:3 around the
whole person without showing text or claims. The person overlaps the text panels in every image.
The widest text-free 4:3 crops (source pixels) are:

| Slug | Widest clean 4:3 crop | What is lost |
|---|---|---|
| `mountain-pose` | 568×426 | Everything below the waist; hands cut |
| `tree-pose` | 688×516 | Standing leg and foot placement |
| `warrior-ii` | 716×537 | Both hands and the legs |
| `downward-facing-dog` | 704×528 | Hands, feet, and lower legs |
| `belly-breathing` | 556×417 | The hands on the belly (head and chest only) |
| `box-breathing` | 432×324 | Everything below the neck |
| `body-scan-meditation` | 564×423 (below the glowing outline) | Most of the reclining body |

Five of these are also below the 640×480 minimum. Until the owner chooses an option, the 7
practices keep their SVG illustrations, and there is no seed or migration change. The options are:

- (a) Do not ship them.
- (b) Accept partial upper-body crops.
- (c) Allow derived edits other than cropping (owner approval needed).
- (d) Provide clean files without text.

**Home hero: shipped through crops.** The hero files are cropped to the person only, with none of
the image's headline, subtitle, button, icons, or logo:

- `home-hero-desktop` uses crop `{x 820, y 0, w 852, h 941}` from `md` up. It excludes the
  headline, which ends at about x 795, but it also cuts the man's left hand and forearm.
- `home-hero-mobile` uses crop `{x 0, y 506, w 941, h 774}` below `md`. It shows the whole figure.

> **Superseded 2026-12-09:** the owner replaced the pilot hero and practice images with text-free,
> photo-style images; the shipped Home hero has no Buddha statue, and the "AI-generated visual"
> label was removed everywhere (POLICY §6). The notes below describe the 2026-12-04 pilot only.

Both are WebP files at their native cropped size (about 93 KB and 63 KB). They are decorative
(`alt=""`) because the real Home headline carries the meaning, and they keep the visible
"AI-generated visual" label. Owner-visible notes:

- A small Buddha statue remains in both hero crops and cannot be removed without cutting the person.
- The subject looks younger than the approved concept ("a man in his fifties", §8).

**Owner correction (2026-12-04): practice images shown in full.** The owner then chose to show
all 7 practice images whole, with no text-removing crop. This replaces the crop rule and the
"not shipped" result above for these 7 practices (the Home hero crops are unchanged). Each source is
converted full frame (`{x 0, y 0, w 1448, h 1086}` in `scripts/image-crops.json`) to a 1280×960
WebP and displayed at 4:3 with `object-contain`. The "AI-generated visual" label stays visible,
`is_placeholder` stays true, and the practice text is unchanged. The seed carries the new paths,
and `supabase/migrations/20261204000000_pilot_practice_images.sql` is PROPOSED for the owner to
apply.

- **Retired 2026-12-13.** The owner exception (2026-12-04, POLICY §2) that allowed these 7 pilot
  images to be shown with text printed inside them no longer applies: the owner replaced all 7 on
  2026-12-09 with photo-style images that contain no printed text, and the pilot migration above
  was never applied (superseded by `20261209000000_practice_images.sql`).

**Fallback.** Every SVG illustration stays in the repository as rollback and fallback (§9).
