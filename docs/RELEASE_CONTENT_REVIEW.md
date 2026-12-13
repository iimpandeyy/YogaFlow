# YogaFlow release content review checklist

Owner checklist for the final human review before public deployment (Issues #56, #57; POLICY
content governance). Generated from `supabase/seed/practices.json` and `docs/image-provenance.json`
on 2026-12-13. **Nothing here marks any practice as reviewed.** All 41 practices are still
`is_placeholder = true`, with source "Created for the YogaFlow course project with AI assistance." and license "Not yet approved for public release; pending review by the YogaFlow project owner.".

How to use: tick each box only after you have checked it yourself. When a practice passes, tell
AiDev which practices to mark reviewed; AiDev then proposes a content migration for you to review
and apply. AiDev never marks content reviewed, licensed, or approved for release.

## A. What still needs the owner

- [ ] **Three images (plus Cobra, below) still do not match their instructions** (section B): Tree Pose (foot at the
      knee), Seated Forward Fold (no fold), Reclined Bound Angle (one knee upright). The 2026-12-13
      replacements were checked and **not converted**; the earlier images still show on the site.
- [ ] **Cobra Pose: decide** (section B). The 2026-12-13 image is in use as an interim: it is
      safe (small lift, neck long) but shows a Sphinx-like shape (forearms flat, hands well ahead of
      the shoulders, toes tucked), which contradicts the summary and steps 1–2 and looks like the
      separate Sphinx Pose practice. Options: (a) keep it for now and regenerate; (b) go back to
      the 2026-12-09 image (contradicts the safety text, not recommended); (c) change the text
      (not recommended: Cobra would become Sphinx).
- [ ] **Extended Side Angle: accept or reject** the 2026-12-13 image now in use. AiDev and the
      reviewers found no safety conflict; AiDev does not approve images.
- **Accepted 2026-12-13, subject to final human review:** the text corrections (sections B and D),
  in the seed and in the proposed `supabase/migrations/20261213000000_content_corrections.sql`,
  not yet applied.
- [ ] **Final human review of each practice** (section E): say which pass.
- [ ] **Release status after review** (section F): which practices may drop the "not yet approved
      for public release" license line.
- [ ] **Apply the two proposed migrations** yourself, in order, after approving them
      (`docs/SUPABASE_SETUP.md`): `20261209000000_practice_images.sql` (37 of 41 rows
      final; Tree, Seated Forward Fold, Reclined Bound Angle, and Cobra change when matching
      images arrive), then `20261213000000_content_corrections.sql`.
- **Done 2026-12-13:** neutral Home and library wording (section C); POLICY §2 pilot exception
  retired; provenance records corrected (A1).

### A1. Image provenance

**Owner confirmed (2026-12-13):** the new images were generated with OpenAI ChatGPT image
generation for YogaFlow. `generated_on` stays **2026-12-09**, recorded as the date the source files
reached `image-intake/` (file timestamps 05:48–06:46 UTC, 11:18–12:16 IST), because the actual generation date has not
been confirmed. `prompt` is **"not recorded"** on all 43 entries (the 9 that said "manifest" were
changed at the owner's instruction). `model_version` is "not exposed in chat". No date or model
version was invented.

- [ ] Nothing more to confirm unless you have the actual generation dates; if so, tell AiDev.

**Replacements (2026-12-13):** the owner stated the five replacement images were generated with
OpenAI ChatGPT image generation on 2026-12-13 (files dated 2026-12-13 00:44 UTC). The two now in
use record `generated_on: 2026-12-13`, new source and output SHA-256 hashes, and sizes:
`cobra-pose` (source `5315fa604427`, WebP `f7e443970cab`, 46482 bytes); `extended-side-angle` (source `0f9e79280155`, WebP `f50f3dd8b0c2`, 59162 bytes).
The other three replacements were not converted, so the record keeps the images in use.

Entries added by AiDev (32): `alternate-nostril-breathing`, `breath-awareness-meditation`, `bridge-pose`, `butterfly-pose`, `cat-cow`, `chair-pose`, `childs-pose`, `coherent-breathing`, `easy-pose`, `equal-breathing`, `extended-exhale-breathing`, `figure-four-stretch`, `garland-pose`, `gate-pose`, `half-split`, `happy-baby`, `high-lunge`, `humming-breath`, `legs-up-the-wall`, `locust-pose`, `loving-kindness-meditation`, `low-lunge`, `plank-pose`, `puppy-pose`, `reclined-bound-angle`, `seated-forward-fold`, `sphinx-pose`, `staff-pose`, `supine-twist`, `three-part-breath`, `triangle-pose`, `warrior-i`.

Entries you recorded (9): `belly-breathing`, `body-scan-meditation`, `box-breathing`, `downward-facing-dog`, `home-hero-desktop`, `home-hero-mobile`, `mountain-pose`, `tree-pose`, `warrior-ii`.

Replacement entries (2): `cobra-pose`, `extended-side-angle`. Total: 43.

## B. Image and instruction mismatches

The owner keeps the realistic images. No image was replaced with an SVG illustration.

### Text changed to match the kept image (accepted, subject to final human review)

Each change keeps every safety cue and adds only the variation the image shows.

| # | Practice | Image shows | Change in the seed and the content-corrections migration |
|---|---|---|---|
| 1 | Figure Four Stretch | Seated, hugging the lower shin | Seated variation. Caution keeps "bottom foot on the floor", "flex the foot", adds "Draw your knee in only as far as feels comfortable" and "back" to the stop line. |
| 7 | Mountain Pose | Feet together | Step 1: "Stand with your feet together or hip-width apart." |
| 8 | Low Lunge | Arms overhead | Step 3 adds "or reach your arms overhead if you feel steady." |

Note for #1: the image shows a pointed foot, so "flex the foot of your crossed leg" (a knee-safety
cue, kept) still differs from the picture.

### Replacement images checked on 2026-12-13

AiDev compared each 2026-12-13 replacement with the practice's caution and steps. Findings only;
nothing here is an approval.

| Practice | Result | Findings |
|---|---|---|
| Extended Side Angle | **Converted and in use** | Matches: forearm resting on the front thigh, front knee bent over the ankle, back leg straight, top arm reaching long. Minor: the torso is more upright than "one long line". |
| Cobra Pose | **In use as an interim; owner decision** | Safe: small lift, neck long, eyes down, hips on the mat. But it shows a **Sphinx-like shape**: forearms flat on the mat with the hands about a forearm's length ahead of the shoulders, and toes tucked. That contradicts the summary and step 2 ("hands under the shoulders") and step 1 ("tops of your feet on the mat"), and looks like the separate Sphinx Pose practice (found by ux-policy-reviewer; AiDev first rated this minor). Safer than the 2026-12-09 image, which showed the high lift the caution warns against. |
| Tree Pose (also the Yoga Library hero) | **Not converted** | The raised foot rests on the side of the standing knee, which the text says never to do ("never on the knee"). Safety-relevant. |
| Seated Forward Fold | **Not converted** | Knees bent (good), but he sits upright with his hands on his knees: no forward fold from the hips, hands not on the shins or feet. Shows a different pose. |
| Reclined Bound Angle | **Not converted** | Soles together (good), but only the near knee falls open; the far knee stays upright. The text says both knees fall open. |

### Images still to regenerate

The text keeps its safety instructions; the image must change. Same style as the rest of the set
(same man, beige tank top, olive trousers, green mat, sunlit studio with plants; no text, logos,
arrows, or overlays), 4:3 landscape at least 1448×1086, whole body in frame, slightly elevated
three-quarter view. Save as `image-intake/<slug>.png`.

| Practice | File | In use now | The new image must show |
|---|---|---|---|
| Tree Pose (also the Yoga Library hero) | `tree-pose.png` | Raised foot at knee height (2026-12-09 image) | Standing on the left leg; the right sole resting **clearly below the knee, on the inner left calf or at the ankle**, with a visible gap between the foot and the knee; toes may touch the floor; right knee turned out; hands on the hips or together at the chest; the whole mat in frame. |
| Cobra Pose | `cobra-pose.png` | Sphinx-like interim (2026-12-13 image) | Lying on the belly, legs long, **tops of the feet flat on the mat** (toes not tucked); **hands flat under the shoulders, forearms off the mat**, elbows bent and close to the sides; chest lifted a small way, hips on the mat; neck long, eyes on the floor slightly ahead. |
| Seated Forward Fold | `seated-forward-fold.png` | Straight legs, deeply rounded back (2026-12-09 image) | Seated with legs forward and **knees bent**, feet flexed; **torso folded forward from the hips** with a long back (not upright), **hands resting on the shins or feet**; head in line with the spine. |
| Reclined Bound Angle | `reclined-bound-angle.png` | Knees dropped to one side (2026-12-09 image) | Lying on the back, **soles of the feet together, and BOTH knees falling open to the sides** evenly (a diamond shape seen from above; optional cushion under each knee); arms by the sides. A view from above the feet may show this more clearly than a side view. |

Then update their entries in `image-intake/provenance.json` (generator; the generation date only
if you know it) and tell AiDev, who checks each image against the text again, converts the ones
that match, updates the alt text, provenance, and the pending image migration, and shows you the
result before anything is merged.

## C. New Home and library copy (owner approved; applied 2026-12-13)

Applied as ux-policy-reviewer suggested: "mobility, strength, and balance" (Yoga Library hero);
"A simple space to build strength and find a moment of calm." (Home hero; drops a repeated "calm");
"Choose a breath practice to explore." and "Choose a meditation practice to explore."; "Build your
Routine" and "add them to your Routine"; "meditation practices"; "Difficulty:" instead of "Level:".
No visual design changed.

## D. Text findings from the full review of all 41 practices

| Group | Practice | Finding | Status |
|---|---|---|---|
| Meditation | Loving-Kindness Meditation | Step 5 said "before opening your eyes" but no step said to close them. | **Accepted by the owner, in the seed and the proposed migration (not yet applied to the database):** step 1 "Sit comfortably, close your eyes or soften your gaze, and take a few slow, easy breaths." |
| Breathwork | All 8 | Cautions listed different warning signs; three omitted "dizzy". | **Accepted by the owner, in the seed and the proposed migration (not yet applied to the database):** every caution now says "If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing." (keeps Belly Breathing's "uncomfortable" cue, per qa-reviewer) and still ends "Stop if you feel pain or unwell." |
| Yoga | Chair Pose | Benefit "warms up the body" is vague. | **Accepted by the owner, subject to final review:** "Builds strength in the legs and core." |
| Yoga | Figure Four, Mountain, Low Lunge | Image mismatches. | **Accepted by the owner, subject to final review** (section B). |
| Yoga | Extended Side Angle | Image shows the hand on the floor. | **Owner decision:** keep the original, stronger safety text ("Keep your forearm on your thigh rather than reaching for the floor"); the image must change (section B). |
| Breathwork | Coherent Breathing | "about five seconds" pace. | **Kept as written:** accurate for this practice; the caution already offers shorter breaths. |
| Breathwork | Humming Breath | Mouth-breathing option. | **Kept as written:** a neutral comfort option. |
| Breathwork | Gentle Alternate Nostril Breathing | Blocked-nose line; hand instructions. | **Kept as written:** a sensible skip cue; either hand allowed. |
| Breathwork | Coherent, Equal, Three-Part, Humming, Extended Exhale | Images carry soft overlays (rings, waves, arrows). | **Kept** (owner-approved visuals); not text or claims. |
| Yoga | Legs-Up-the-Wall | "one to five minutes"; "pain, tingling, or dizziness". | **Kept as written:** a gentle range and a clear stop cue. |
| Yoga | Bridge Pose | "do not turn it while your hips are lifted". | **Kept as written:** a neck-safety cue. |
| Yoga | Downward-Facing Dog | Caution says bend the knees; the image shows nearly straight legs. | **Kept as written:** a beginner safety cue (owner: keep Yoga safety instructions). |
| Yoga | Garland and Tree | "hands loosely joined". | **Kept as written:** neutral description. |

## E. Per-practice review

For each practice check: **Steps** are clear, safe, and beginner-friendly; **Safety** comes before
the steps and says to stop if you feel pain; **Benefits** make no medical claim (no diagnose, treat,
cure, or prevent); **Image** matches the steps and the alt text; **Source** and license are accurate.


### Yoga

#### 1. Mountain Pose (`mountain-pose`) ✎ text changed to match the image (B)

Difficulty: Beginner. Body focus: Full Body. Page: `/yoga/mountain-pose`

- Summary: A steady standing pose that builds awareness of posture and balance.
- Safety: Keep your knees soft rather than locked. If you feel dizzy or unsteady, stand near a wall or a chair for support. Stop if you feel pain.
- Steps:
  1. Stand with your feet together or hip-width apart.
  2. Spread your toes and press evenly through both feet.
  3. Lengthen through the top of your head and relax your shoulders away from your ears.
  4. Let your arms hang naturally with your palms facing forward or in toward your body.
  5. Breathe slowly and evenly for five to eight breaths.
- Benefits: Encourages body awareness and a calm, upright stance. Often used as a starting point for other standing poses.
- Image: `/images/practices/mountain-pose.webp`, alt: "AI-generated image of a man standing tall in Mountain Pose on a green mat in a sunlit studio, feet together and arms relaxed at his sides"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 2. Child's Pose (`childs-pose`)

Difficulty: Beginner. Body focus: Back, Hips. Page: `/yoga/childs-pose`

- Summary: A gentle resting pose that folds the body forward over the knees.
- Safety: If kneeling feels uncomfortable, place a cushion between your heels and hips or under your knees. Move slowly and stop if you feel pain in your knees, hips, or back.
- Steps:
  1. Kneel on a mat with your big toes touching and your knees comfortably apart.
  2. Sit your hips back toward your heels.
  3. Fold forward and rest your forehead on the mat, a cushion, or your stacked hands.
  4. Stretch your arms forward or rest them alongside your body.
  5. Breathe slowly and notice your back gently rise and fall for five to ten breaths, then walk your hands back to sit up.
- Benefits: Offers a quiet moment to rest and notice the breath. A gentle stretch for the back and hips.
- Image: `/images/practices/childs-pose.webp`, alt: "AI-generated image of a man in Child's Pose on a green mat, hips resting toward his heels, forehead down, and arms stretched forward"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 3. Cat-Cow (`cat-cow`)

Difficulty: Beginner. Body focus: Back, Core. Page: `/yoga/cat-cow`

- Summary: A flowing movement between two shapes on hands and knees, linked with the breath.
- Safety: Keep the movement small and comfortable. Fold your mat or add padding under your knees if needed. Stop if you feel pain in your wrists, knees, or back.
- Steps:
  1. Start on your hands and knees with your wrists under your shoulders and your knees under your hips.
  2. As you breathe in, let your belly lower, lift your chest, and look slightly forward.
  3. As you breathe out, press into your hands, round your back, and let your head relax down.
  4. Continue moving slowly between the two shapes, following your breath.
  5. Repeat for five to ten rounds, then return to a neutral back.
- Benefits: Brings gentle movement to the spine and helps connect movement with breathing.
- Image: `/images/practices/cat-cow.webp`, alt: "AI-generated image in two parts of a man on hands and knees on a green mat, lifting his chest in Cow above and rounding his back in Cat below"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 4. Downward-Facing Dog (`downward-facing-dog`)

Difficulty: Beginner. Body focus: Shoulders, Legs. Page: `/yoga/downward-facing-dog`

- Summary: An upside-down V shape that stretches the back of the legs and engages the arms and shoulders.
- Safety: Bend your knees generously and let your heels stay lifted. Come down to your knees whenever you need a break. Stop if you feel pain in your wrists, shoulders, or back.
- Steps:
  1. Start on your hands and knees with your hands slightly in front of your shoulders.
  2. Tuck your toes under and lift your knees off the mat.
  3. Press your hips up and back so your body forms an upside-down V.
  4. Keep your knees bent as much as you need so your back can stay long.
  5. Hold for three to five breaths, then lower your knees to rest.
- Benefits: Stretches the back of the legs and builds strength in the arms and shoulders.
- Image: `/images/practices/downward-facing-dog.webp`, alt: "AI-generated image of a man in Downward-Facing Dog on a green mat, hips lifted high in an upside-down V with hands and feet on the mat"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 5. Warrior II (`warrior-ii`)

Difficulty: Beginner. Body focus: Legs, Hips. Page: `/yoga/warrior-ii`

- Summary: A wide standing pose with the arms stretched out to the sides and the front knee bent.
- Safety: Keep your front knee in line with your ankle and toes, and shorten your stance if it feels too deep. Lower your arms if your shoulders tire. Stop if you feel pain.
- Steps:
  1. Stand with your feet wide apart, about the length of one leg.
  2. Turn your right foot to point forward along the mat and your left foot slightly inward.
  3. Raise your arms to shoulder height, reaching out to the sides.
  4. Bend your right knee so it points over your right ankle, keeping your back leg straight.
  5. Look past your right hand and breathe for three to five breaths.
  6. Straighten your front leg, turn your feet, and repeat on the other side.
- Benefits: Builds strength and steadiness in the legs and encourages an open, steady stance.
- Image: `/images/practices/warrior-ii.webp`, alt: "AI-generated image of a man in Warrior II on a green mat, feet wide apart, front knee bent, and arms stretched out to the sides"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 6. Plank Pose (`plank-pose`)

Difficulty: Intermediate. Body focus: Core, Shoulders. Page: `/yoga/plank-pose`

- Summary: A strength-building pose that holds the body in one long line, supported by the hands and toes.
- Safety: Lower your knees to the mat to make the pose lighter. Avoid letting your hips sag or lift high. Stop if you feel pain in your wrists, shoulders, or lower back.
- Steps:
  1. Start on your hands and knees with your hands under your shoulders.
  2. Step your feet back one at a time so your body forms a straight line from head to heels.
  3. Press the floor away with your hands and gently draw your belly in.
  4. Keep your neck long and look at the floor slightly ahead of your hands.
  5. Hold for a few steady breaths, then lower your knees to rest.
- Benefits: Builds strength in the core, arms, and shoulders and practices holding a steady position.
- Image: `/images/practices/plank-pose.webp`, alt: "AI-generated image of a man holding Plank Pose on a green mat, arms straight under his shoulders and body in one long line"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 7. Warrior I (`warrior-i`)

Difficulty: Beginner. Body focus: Legs, Hips. Page: `/yoga/warrior-i`

- Summary: A standing lunge with the front knee bent, the back foot turned out, and the arms reaching overhead.
- Safety: Shorten your stance or bend your front knee less if the pose feels too deep. Keep your hands on your hips if raising your arms is uncomfortable. Stop if you feel pain.
- Steps:
  1. Stand at the front of your mat and step your left foot back about one leg's length.
  2. Turn your left foot out slightly and press your back heel into the mat.
  3. Bend your right knee so it points over your right ankle, keeping your back leg straight.
  4. Face your hips and chest toward the front of the mat and raise your arms overhead.
  5. Breathe for three to five breaths, then lower your arms, step forward, and repeat on the other side.
- Benefits: Builds strength in the legs and encourages a tall, steady stance.
- Image: `/images/practices/warrior-i.webp`, alt: "AI-generated image of a man in Warrior I on a green mat, front knee bent, back leg long, and both arms raised overhead"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 8. Triangle Pose (`triangle-pose`)

Difficulty: Beginner. Body focus: Legs, Hips. Page: `/yoga/triangle-pose`

- Summary: A wide standing pose with long legs, the body tilted to one side, and one arm reaching up.
- Safety: Keep a slight bend in your front knee and rest your lower hand higher on your leg or on a block. Look down at the floor if turning your head is uncomfortable. Stop if you feel pain.
- Steps:
  1. Stand with your feet wide apart and turn your right foot to point forward along the mat.
  2. Reach your arms out to the sides at shoulder height.
  3. Shift your hips back and tilt your upper body toward your right leg.
  4. Rest your right hand on your shin or a block and reach your left arm toward the ceiling.
  5. Breathe for three to five breaths, then press into your feet to come up and repeat on the other side.
- Benefits: A gentle stretch for the legs and the sides of the body that encourages a steady stance.
- Image: `/images/practices/triangle-pose.webp`, alt: "AI-generated image of a man in Triangle Pose on a green mat, legs wide and straight, one hand on the front shin and the other arm reaching up"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 9. Extended Side Angle (`extended-side-angle`) ◐ new 2026-12-13 image, check it (B)

Difficulty: Intermediate. Body focus: Legs, Core. Page: `/yoga/extended-side-angle`

- Summary: A wide standing pose with the front knee bent, the forearm resting on the thigh, and the top arm reaching long.
- Safety: Keep your forearm on your thigh rather than reaching for the floor, and shorten your stance if it feels too deep. Lower your top arm if your shoulder tires. Stop if you feel pain.
- Steps:
  1. Stand with your feet wide apart and turn your right foot to point forward along the mat.
  2. Bend your right knee so it points over your right ankle, keeping your back leg straight.
  3. Lean your upper body toward your right leg and rest your right forearm on your right thigh.
  4. Reach your left arm up and over your ear so your body makes one long line from your back foot to your fingertips.
  5. Breathe for three to five breaths, then press into your feet to come up and repeat on the other side.
- Benefits: Builds strength in the legs and stretches the sides of the body.
- Image: `/images/practices/extended-side-angle.webp`, alt: "AI-generated image of a man in Extended Side Angle on a green mat, front knee bent, his forearm resting on his front thigh, and his top arm reaching long overhead"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 10. Tree Pose (`tree-pose`) ⚠ image to regenerate (B)

Difficulty: Beginner. Body focus: Legs, Core. Page: `/yoga/tree-pose`

- Summary: A standing balance pose on one leg with the other foot resting on the inner calf or ankle.
- Safety: Stand near a wall or a chair and keep a hand on it for balance. Keep your toes on the floor if lifting your foot feels unsteady. Stop if you feel pain.
- Steps:
  1. Stand tall with your feet together and shift your weight into your left foot.
  2. Turn your right knee out and place your right foot on your inner left calf or ankle, never on the knee.
  3. Press your foot and leg gently into each other to feel steady.
  4. Rest your hands on your hips, bring them loosely together in front of your chest, or raise your arms overhead.
  5. Breathe for three to five breaths, then lower your foot and repeat on the other side.
- Benefits: Builds steadiness and focus while standing on one leg, and strengthens the standing leg.
- Image: `/images/practices/tree-pose.webp`, alt: "AI-generated image of a man balancing in Tree Pose on one leg on a green mat, the other foot resting on the inner leg and palms together at his chest"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 11. Chair Pose (`chair-pose`)

Difficulty: Beginner. Body focus: Legs, Core. Page: `/yoga/chair-pose`

- Summary: A standing pose with the knees bent and the hips sitting back, as if lowering onto a chair.
- Safety: Bend your knees only as far as feels comfortable and keep them in line with your toes. Stand with your back near a wall for support if needed. Stop if you feel pain in your knees or back.
- Steps:
  1. Stand with your feet hip-width apart.
  2. Bend your knees and sit your hips back as if you were lowering onto a chair.
  3. Lean your upper body slightly forward and keep your back long.
  4. Raise your arms forward and up alongside your ears, or keep your hands on your hips.
  5. Breathe for three to five breaths, then press into your feet to stand up.
- Benefits: Builds strength in the legs and core.
- Image: `/images/practices/chair-pose.webp`, alt: "AI-generated image of a man in Chair Pose on a green mat, knees bent and hips back as if sitting, with arms raised overhead"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 12. High Lunge (`high-lunge`)

Difficulty: Intermediate. Body focus: Legs, Hips. Page: `/yoga/high-lunge`

- Summary: A standing lunge with the front knee bent, the back heel lifted, and the arms reaching up.
- Safety: Bend your back knee or lower it to the mat for more support, and keep your hands on your front thigh if balance is hard. Stop if you feel pain in your knees or hips.
- Steps:
  1. Stand at the front of your mat and step your left foot back into a long stance.
  2. Stay on the ball of your back foot with your back heel lifted.
  3. Bend your right knee so it points over your right ankle.
  4. Raise your arms overhead and keep your upper body long.
  5. Breathe for three to five breaths, then step forward to stand and repeat on the other side.
- Benefits: Builds strength and steadiness in the legs and stretches the front of the hips.
- Image: `/images/practices/high-lunge.webp`, alt: "AI-generated image of a man in High Lunge on a green mat, front knee bent, back heel lifted, and arms raised overhead"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 13. Low Lunge (`low-lunge`) ✎ text changed to match the image (B)

Difficulty: Beginner. Body focus: Hips, Legs. Page: `/yoga/low-lunge`

- Summary: A kneeling lunge with the back knee resting on the mat and the front knee bent, a gentle hip opener.
- Safety: Place a folded blanket or cushion under your back knee. Keep the movement small and your front knee over your ankle. Stop if you feel pain in your knees or hips.
- Steps:
  1. Start on your hands and knees and step your right foot forward between your hands.
  2. Lower your left knee to the mat and slide it back a little.
  3. Lift your upper body and rest your hands on your right thigh, or reach your arms overhead if you feel steady.
  4. Let your hips move gently forward until you feel a stretch at the front of your left hip.
  5. Breathe for three to five breaths, then step back to your hands and knees and repeat on the other side.
- Benefits: A gentle stretch for the hips and the front of the legs.
- Image: `/images/practices/low-lunge.webp`, alt: "AI-generated image of a man in Low Lunge on a green mat, front knee bent, back knee resting on the mat, and arms raised overhead"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 14. Garland Pose (`garland-pose`)

Difficulty: Intermediate. Body focus: Hips, Legs. Page: `/yoga/garland-pose`

- Summary: A low squat with the feet wide, the knees open, and the hands loosely joined in front of the chest.
- Safety: Sit on a block or a folded blanket, or place a rolled blanket under your heels, to make the squat lighter. Stop if you feel pain in your knees, ankles, or hips.
- Steps:
  1. Stand with your feet a little wider than your hips and turn your toes out slightly.
  2. Bend your knees and lower your hips toward the floor.
  3. Bring your hands loosely together in front of your chest and rest your elbows against your inner knees.
  4. Lengthen your back and breathe slowly.
  5. Hold for three to five breaths, then press into your feet to stand up.
- Benefits: Opens and stretches the hips and builds strength in the legs.
- Image: `/images/practices/garland-pose.webp`, alt: "AI-generated image of a man in Garland Pose, squatting low on a green mat with knees wide and palms pressed together at his chest"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 15. Half Split (`half-split`)

Difficulty: Intermediate. Body focus: Legs. Page: `/yoga/half-split`

- Summary: A kneeling stretch with the front leg long and the body folding forward over it.
- Safety: Keep a slight bend in your front knee and place your hands on blocks. Add padding under your back knee. Stop if you feel pain in the back of your leg or your knee.
- Steps:
  1. Start in a low lunge with your right foot forward and your left knee on the mat.
  2. Shift your hips back so they are over your left knee.
  3. Straighten your right leg and flex your foot so your toes point up.
  4. Keep your back long and fold forward from your hips, with your hands on the floor or on blocks.
  5. Breathe for three to five breaths, then bend your front knee to come out and repeat on the other side.
- Benefits: Stretches the back of the legs and encourages slow, steady breathing.
- Image: `/images/practices/half-split.webp`, alt: "AI-generated image of a man in Half Split on a green mat, one knee down, the front leg straight, and hands on the mat beside it as he folds forward"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 16. Gate Pose (`gate-pose`)

Difficulty: Beginner. Body focus: Core, Hips. Page: `/yoga/gate-pose`

- Summary: A kneeling side stretch with one leg reaching out to the side and one arm arching overhead.
- Safety: Place a cushion or folded blanket under your kneeling knee. Keep the side bend small and comfortable. Stop if you feel pain in your knees, hips, or back.
- Steps:
  1. Kneel upright on your mat with your knees under your hips.
  2. Stretch your right leg out to the side with your foot flat on the floor.
  3. Rest your right hand on your right leg.
  4. Breathe in and reach your left arm up, then lean gently to the right.
  5. Breathe for three to five breaths, then come back to upright and repeat on the other side.
- Benefits: A gentle stretch for the sides of the body and the hips.
- Image: `/images/practices/gate-pose.webp`, alt: "AI-generated image of a man in Gate Pose on a green mat, kneeling on one knee with the other leg out to the side and one arm arching overhead"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 17. Puppy Pose (`puppy-pose`)

Difficulty: Beginner. Body focus: Shoulders, Back. Page: `/yoga/puppy-pose`

- Summary: A kneeling forward stretch with the hips over the knees and the arms reaching forward on the mat.
- Safety: Rest your forehead on a cushion and add padding under your knees. Keep the stretch small if your shoulders feel tight. Stop if you feel pain in your shoulders, neck, or back.
- Steps:
  1. Start on your hands and knees with your knees under your hips.
  2. Walk your hands forward a few steps, keeping your hips above your knees.
  3. Lower your chest toward the mat and rest your forehead on the mat or a cushion.
  4. Keep your arms long and let your shoulders soften.
  5. Breathe for five breaths, then walk your hands back to come up.
- Benefits: A gentle stretch for the shoulders, arms, and back.
- Image: `/images/practices/puppy-pose.webp`, alt: "AI-generated image of a man in Puppy Pose on a green mat, hips over his knees, chest lowered toward the mat, and arms stretched forward"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 18. Cobra Pose (`cobra-pose`) ⚠ image to regenerate (B)

Difficulty: Beginner. Body focus: Back. Page: `/yoga/cobra-pose`

- Summary: A gentle backbend lying on the belly, with the hands under the shoulders and the chest lifting slightly.
- Safety: Keep the lift small and comfortable, with your elbows bent. Keep your neck long and look at the floor slightly ahead. Stop if you feel pain in your back or neck.
- Steps:
  1. Lie on your belly with your legs straight behind you and the tops of your feet on the mat.
  2. Place your hands under your shoulders and keep your elbows close to your body.
  3. Press your hips and legs gently into the mat.
  4. Breathe in and lift your head and chest a small way, using your back more than your arms.
  5. Hold for a few breaths, then slowly lower your chest to the mat.
- Benefits: Brings gentle movement to the spine and opens the front of the chest.
- Image: `/images/practices/cobra-pose.webp`, alt: "AI-generated image of a man in a low backbend on a green mat, lying on his front with his forearms and hands resting on the mat ahead of his shoulders, his chest lifted a small way, and his eyes looking down"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 19. Sphinx Pose (`sphinx-pose`)

Difficulty: Beginner. Body focus: Back. Page: `/yoga/sphinx-pose`

- Summary: A gentle backbend lying on the belly, propped up on the forearms with the elbows under the shoulders.
- Safety: Slide your elbows a little forward to make the backbend smaller. Keep it comfortable and lower down whenever you need. Stop if you feel pain in your back or neck.
- Steps:
  1. Lie on your belly with your legs straight behind you.
  2. Place your elbows under your shoulders and rest your forearms on the mat, pointing forward.
  3. Press your forearms down and lift your chest.
  4. Relax your shoulders away from your ears and keep your neck long.
  5. Breathe for five breaths, then slowly lower your chest to the mat.
- Benefits: Brings gentle movement to the spine and opens the front of the chest.
- Image: `/images/practices/sphinx-pose.webp`, alt: "AI-generated image of a man in Sphinx Pose on a green mat, lying on his front and propped up on his forearms with chest lifted"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 20. Locust Pose (`locust-pose`)

Difficulty: Intermediate. Body focus: Back, Core. Page: `/yoga/locust-pose`

- Summary: A backbend lying on the belly, lifting the chest and legs a little off the mat with the arms by the sides.
- Safety: Keep the lift small and comfortable. Lift only your chest or only your legs to make it lighter, and rest between rounds. Stop if you feel pain in your back or neck.
- Steps:
  1. Lie on your belly with your arms alongside your body and your palms facing down.
  2. Rest your forehead on the mat and reach your legs long behind you.
  3. Breathe in and gently lift your head, chest, and arms a small way off the mat.
  4. If it feels comfortable, also lift your legs a little.
  5. Hold for a few breaths, then lower down and rest with your head turned to one side.
- Benefits: Builds strength in the back and the backs of the legs.
- Image: `/images/practices/locust-pose.webp`, alt: "AI-generated image of a man in Locust Pose on a green mat, lying on his front with chest, arms, and legs lifted slightly off the mat"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 21. Bridge Pose (`bridge-pose`)

Difficulty: Beginner. Body focus: Back, Legs. Page: `/yoga/bridge-pose`

- Summary: A gentle backbend lying on the back with the knees bent and the hips lifted off the mat.
- Safety: Lift your hips only as high as feels comfortable, or rest a block under your hips for support. Keep your head still and do not turn it while your hips are lifted. Stop if you feel pain in your back or neck.
- Steps:
  1. Lie on your back with your knees bent and your feet flat on the mat, hip-width apart.
  2. Rest your arms alongside your body with your palms facing down.
  3. Press into your feet and slowly lift your hips off the mat.
  4. Keep your knees pointing forward and your neck relaxed.
  5. Breathe for three to five breaths, then slowly lower your back to the mat.
- Benefits: Builds strength in the legs and the back and opens the front of the hips.
- Image: `/images/practices/bridge-pose.webp`, alt: "AI-generated image of a man in Bridge Pose on a green mat, lying on his back with knees bent, feet flat, and hips lifted"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 22. Staff Pose (`staff-pose`)

Difficulty: Beginner. Body focus: Back, Core. Page: `/yoga/staff-pose`

- Summary: A seated pose with the legs straight out in front and the back tall.
- Safety: Sit on a folded blanket and bend your knees slightly if your back rounds. Stop if you feel pain in your back or legs.
- Steps:
  1. Sit on your mat with your legs straight out in front of you.
  2. Flex your feet so your toes point up.
  3. Place your hands on the mat beside your hips.
  4. Press gently into your hands and sit up tall, lifting through the top of your head.
  5. Breathe for five to eight breaths, then relax your legs.
- Benefits: Encourages an upright seated posture and builds awareness of the back and core.
- Image: `/images/practices/staff-pose.webp`, alt: "AI-generated image of a man sitting tall in Staff Pose on a green mat, legs straight in front of him and hands on the mat beside his hips"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 23. Easy Pose (`easy-pose`)

Difficulty: Beginner. Body focus: Hips, Back. Page: `/yoga/easy-pose`

- Summary: A simple cross-legged seated pose with a tall back and the hands resting on the knees.
- Safety: Sit on a cushion or folded blanket so your hips are higher than your knees, and place cushions under your knees if needed. Stop if you feel pain in your knees, hips, or back.
- Steps:
  1. Sit on your mat or on a cushion and cross your legs at the shins.
  2. Let your knees relax down and out to the sides.
  3. Rest your hands on your knees with your palms facing down or up.
  4. Sit up tall and relax your shoulders.
  5. Breathe slowly for one to two minutes, then switch which shin is in front.
- Benefits: Encourages a calm, steady breath and a gentle opening of the hips.
- Image: `/images/practices/easy-pose.webp`, alt: "AI-generated image of a man sitting cross-legged in Easy Pose on a green mat, back tall, eyes closed, and hands resting on his knees"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 24. Butterfly Pose (`butterfly-pose`)

Difficulty: Beginner. Body focus: Hips. Page: `/yoga/butterfly-pose`

- Summary: A seated hip opener with the soles of the feet together and the knees falling out to the sides.
- Safety: Sit on a folded blanket and move your feet farther from your body to make the stretch lighter. Place cushions under your knees if needed. Stop if you feel pain in your knees or hips.
- Steps:
  1. Sit on your mat and bring the soles of your feet together in front of you.
  2. Let your knees fall open to the sides.
  3. Hold your feet or ankles with your hands.
  4. Sit up tall and let your knees relax without pushing them down.
  5. Breathe for five to eight breaths, then use your hands to bring your knees together.
- Benefits: A gentle stretch for the hips and inner legs.
- Image: `/images/practices/butterfly-pose.webp`, alt: "AI-generated image of a man in Butterfly Pose on a green mat, sitting tall with the soles of his feet together and knees open to the sides"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 25. Seated Forward Fold (`seated-forward-fold`) ⚠ image to regenerate (B)

Difficulty: Beginner. Body focus: Back, Legs. Page: `/yoga/seated-forward-fold`

- Summary: A seated pose that folds forward over the legs, with the knees soft.
- Safety: Keep your knees bent as much as you need and sit on a folded blanket. Fold only as far as feels comfortable and keep your back long. Stop if you feel pain in your back or legs.
- Steps:
  1. Sit on your mat with your legs straight out in front of you.
  2. Bend your knees slightly and flex your feet.
  3. Breathe in and sit up tall.
  4. Breathe out and fold forward from your hips, resting your hands on your shins or feet.
  5. Breathe for five breaths, then slowly roll up to sitting.
- Benefits: Stretches the back of the legs and the back, and offers a quiet moment to slow down.
- Image: `/images/practices/seated-forward-fold.webp`, alt: "AI-generated image of a man in Seated Forward Fold on a green mat, legs straight in front of him and folding forward toward his feet"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 26. Supine Twist (`supine-twist`)

Difficulty: Beginner. Body focus: Back. Page: `/yoga/supine-twist`

- Summary: A resting twist lying on the back, with the bent knees lowered to one side.
- Safety: Place a cushion under your knees so they do not have to reach the floor. Keep the twist small and comfortable. Stop if you feel pain in your back or neck.
- Steps:
  1. Lie on your back with your knees bent and your feet flat on the mat.
  2. Stretch your arms out to the sides at shoulder height.
  3. Breathe out and slowly lower both knees to the right.
  4. Turn your head to the left if it feels comfortable.
  5. Breathe for five to eight breaths, then bring your knees back to the center and repeat on the other side.
- Benefits: A gentle twist for the back that offers a quiet moment to rest.
- Image: `/images/practices/supine-twist.webp`, alt: "AI-generated image of a man in Supine Twist on a green mat, lying on his back with bent knees lowered to one side and arms out wide"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 27. Figure Four Stretch (`figure-four-stretch`) ✎ text changed to match the image (B)

Difficulty: Beginner. Body focus: Hips. Page: `/yoga/figure-four-stretch`

- Summary: A seated hip opener, with one ankle crossed over the opposite knee.
- Safety: Sit on a folded blanket or cushion if sitting upright is hard. Keep your bottom foot on the floor and flex the foot of your crossed leg. Draw your knee in only as far as feels comfortable. Stop if you feel pain in your knees, hips, or back.
- Steps:
  1. Sit on your mat with your knees bent and your feet flat on the mat.
  2. Cross your right ankle over your left knee and let your right knee open to the side.
  3. Sit tall and hold your left shin, or place your hands on the mat behind you for support.
  4. Stay here, or gently draw your left knee toward your chest, only as far as feels comfortable.
  5. Breathe for five to eight breaths, then uncross your legs and repeat on the other side.
- Benefits: A gentle stretch for the hips and the outer legs.
- Image: `/images/practices/figure-four-stretch.webp`, alt: "AI-generated image of a man sitting on a green mat in a seated Figure Four Stretch, one ankle crossed over the opposite knee and hands holding the shin"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 28. Happy Baby (`happy-baby`)

Difficulty: Beginner. Body focus: Hips. Page: `/yoga/happy-baby`

- Summary: A playful hip opener lying on the back, with the knees drawn in and the soles of the feet facing up.
- Safety: Hold the backs of your thighs or your shins if your feet are hard to reach. Keep your head and shoulders on the mat. Stop if you feel pain in your knees, hips, or back.
- Steps:
  1. Lie on your back and draw your knees in toward your chest.
  2. Open your knees a little wider than your body.
  3. Lift your feet so the soles face up and your shins point up.
  4. Hold your shins, ankles, or the outer edges of your feet and gently rock from side to side if you like.
  5. Breathe for five to eight breaths, then lower your feet to the mat.
- Benefits: A gentle stretch for the hips and inner legs that offers a quiet moment to rest.
- Image: `/images/practices/happy-baby.webp`, alt: "AI-generated image of a man in Happy Baby on a green mat, lying on his back with knees bent toward his chest and hands holding his feet"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 29. Reclined Bound Angle (`reclined-bound-angle`) ⚠ image to regenerate (B)

Difficulty: Beginner. Body focus: Hips. Page: `/yoga/reclined-bound-angle`

- Summary: A resting hip opener lying on the back, with the soles of the feet together and the knees falling open.
- Safety: Place cushions or folded blankets under your knees so your legs feel fully supported. Move your feet farther from your body to make it lighter. Stop if you feel pain in your knees, hips, or back.
- Steps:
  1. Lie on your back with your knees bent and your feet flat on the mat.
  2. Bring the soles of your feet together.
  3. Let your knees slowly fall open to the sides.
  4. Rest your arms by your sides or your hands on your belly.
  5. Breathe slowly for one to two minutes, then use your hands to bring your knees together.
- Benefits: A gentle stretch for the hips and inner legs that offers a quiet moment to rest.
- Image: `/images/practices/reclined-bound-angle.webp`, alt: "AI-generated image of a man lying on his back on a green mat with knees bent and lowered to one side and arms resting out to the sides"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 30. Legs-Up-the-Wall (`legs-up-the-wall`)

Difficulty: Beginner. Body focus: Legs. Page: `/yoga/legs-up-the-wall`

- Summary: A resting pose lying on the back with the legs stretched up and supported by a wall.
- Safety: Move your hips a little away from the wall and bend your knees slightly if the backs of your legs feel tight. Keep it gentle and come down slowly. Stop if you feel pain, tingling, or dizziness.
- Steps:
  1. Sit sideways with one hip close to a wall.
  2. Lie back and swing your legs up the wall as you turn to face it.
  3. Rest your back and head on the mat and let your legs relax against the wall.
  4. Rest your arms by your sides with your palms facing up.
  5. Breathe slowly for one to five minutes, then bend your knees, roll to one side, and sit up slowly.
- Benefits: A restful pose that gently stretches the back of the legs and offers a quiet moment to rest.
- Image: `/images/practices/legs-up-the-wall.webp`, alt: "AI-generated image of a man lying on his back on a green mat with his legs resting straight up against a wall and arms relaxed at his sides"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license


### Breathwork

#### 31. Belly Breathing (`belly-breathing`)

Difficulty: Beginner. Page: `/breathwork/belly-breathing`

- Summary: A simple breathing practice that brings attention to the rise and fall of the belly.
- Safety: Keep the breath gentle and never force it. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit comfortably or lie on your back with your knees bent.
  2. Place one hand on your chest and the other on your belly.
  3. Breathe in slowly through your nose and let your belly rise under your hand.
  4. Breathe out slowly and let your belly fall.
  5. Continue for one to three minutes at a relaxed, natural pace.
- Benefits: Encourages slow, unhurried breathing and a moment of focused attention.
- Image: `/images/practices/belly-breathing.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed, one hand on his chest and one on his belly"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 32. Box Breathing (`box-breathing`)

Difficulty: Beginner. Page: `/breathwork/box-breathing`

- Summary: A steady breathing pattern of four equal parts: breathe in, hold, breathe out, hold.
- Safety: Shorten the counts or skip the holds if they feel uncomfortable. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit upright in a comfortable position and relax your shoulders.
  2. Breathe in through your nose for a slow count of four.
  3. Gently hold your breath for a count of four.
  4. Breathe out slowly for a count of four.
  5. Pause for a count of four, then begin the next round.
  6. Repeat for four rounds, or for as long as it feels comfortable.
- Benefits: Gives the mind a simple, steady rhythm to follow.
- Image: `/images/practices/box-breathing.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed, back tall, and hands resting on his knees"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 33. Extended Exhale Breathing (`extended-exhale-breathing`)

Difficulty: Beginner. Page: `/breathwork/extended-exhale-breathing`

- Summary: A relaxed breathing practice in which each breath out is a little longer than the breath in.
- Safety: Choose counts that feel easy for you. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit or lie down comfortably and let your breathing settle.
  2. Breathe in through your nose for a count of three.
  3. Breathe out slowly through your nose or softly parted lips for a count of five.
  4. Keep the breath smooth and quiet, without straining.
  5. Continue for one to three minutes.
- Benefits: Encourages an unhurried pace of breathing.
- Image: `/images/practices/extended-exhale-breathing.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed, breathing out slowly, with a soft line showing the breath leaving"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 34. Coherent Breathing (`coherent-breathing`)

Difficulty: Beginner. Page: `/breathwork/coherent-breathing`

- Summary: A slow, even breathing rhythm, also called resonant breathing, in which each breath in and out lasts about five seconds.
- Safety: Choose a pace that feels easy, and use shorter breaths if the longer ones feel like effort. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit comfortably or lie down and let your shoulders relax.
  2. Breathe in gently through your nose for about five seconds.
  3. Breathe out gently through your nose for about the same length of time as your breath in.
  4. Let each breath flow smoothly into the next, without pausing or straining.
  5. Continue for two to three minutes, then let your breathing return to its natural rhythm.
- Benefits: Gives the mind a smooth, even rhythm to follow.
- Image: `/images/practices/coherent-breathing.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed, surrounded by a soft circle of light suggesting a steady breathing rhythm"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 35. Equal Breathing (`equal-breathing`)

Difficulty: Beginner. Page: `/breathwork/equal-breathing`

- Summary: A simple breathing pattern in which each breath in and each breath out lasts for the same count of four, with no holds.
- Safety: Use a shorter count if four feels like effort, and never force the breath. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit upright in a comfortable position and relax your shoulders.
  2. Breathe in through your nose for a slow count of four.
  3. Without holding, breathe out through your nose for a slow count of four.
  4. Keep the breath smooth and quiet so the breath in and the breath out feel equal.
  5. Continue for one to three minutes, then return to your natural breathing.
- Benefits: Gives the mind a simple, balanced rhythm to follow.
- Image: `/images/practices/equal-breathing.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed, with matching soft waves on each side suggesting equal in-breaths and out-breaths"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 36. Three-Part Breath (`three-part-breath`)

Difficulty: Beginner. Page: `/breathwork/three-part-breath`

- Summary: A gentle breathing practice that fills the belly, ribs, and chest in turn, then empties them in reverse.
- Safety: Keep each part small and easy, and never force the breath. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit comfortably with a tall, relaxed spine, or lie on your back with your knees bent.
  2. Breathe in slowly through your nose and let your belly gently rise.
  3. Keep breathing in softly as your ribs widen, then let the breath reach your upper chest.
  4. Breathe out slowly, letting the chest soften first, then the ribs, then the belly.
  5. Continue for five to ten easy rounds, then return to your natural breathing.
- Benefits: Brings gentle attention to the breath as it moves through the body.
- Image: `/images/practices/three-part-breath.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed, hands on chest and belly, with soft light showing the breath filling the body"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 37. Gentle Alternate Nostril Breathing (`alternate-nostril-breathing`)

Difficulty: Beginner. Page: `/breathwork/alternate-nostril-breathing`

- Summary: A slow, easy breathing practice that moves the breath between the left and right nostrils, with no breath holding.
- Safety: Keep the breath slow and easy, never force it, and do not hold the breath. If your nose feels blocked, skip this practice for now and breathe normally. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit upright in a comfortable position. These steps use the right hand, but use whichever hand is comfortable, and rest the other hand in your lap.
  2. Gently close your right nostril with your right thumb and breathe in slowly through your left nostril.
  3. Close your left nostril with your right ring finger, release your thumb, and breathe out slowly through your right nostril.
  4. Breathe in slowly through your right nostril, then close it with your thumb, release your ring finger, and breathe out slowly through your left nostril.
  5. Continue for five to ten easy rounds without holding the breath, then rest your hand and breathe normally.
- Benefits: Offers a slow, steady pattern to follow and a moment of quiet focus.
- Image: `/images/practices/alternate-nostril-breathing.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed, one hand raised to his nose and the other resting on his knee"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 38. Humming Breath (`humming-breath`)

Difficulty: Beginner. Page: `/breathwork/humming-breath`

- Summary: A gentle breathing practice of making a soft, low humming sound on each slow breath out.
- Safety: Keep the hum soft and quiet, and never push the breath out to make it longer. If you feel lightheaded, dizzy, short of breath, or uncomfortable, stop and return to your normal breathing. Stop if you feel pain or unwell.
- Steps:
  1. Sit comfortably with a tall, relaxed spine, and close your eyes or keep a soft gaze.
  2. Breathe in slowly and gently through your nose. If breathing in through your nose is uncomfortable, breathe in gently through your mouth.
  3. With your lips lightly closed, breathe out slowly while making a soft, low humming sound.
  4. Let the hum last only as long as feels easy, then breathe in again without rushing.
  5. Continue for five to ten rounds, then sit quietly for a few natural breaths.
- Benefits: Gives your attention a soft sound to rest on and encourages an unhurried breath out.
- Image: `/images/practices/humming-breath.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed and lips gently closed, with soft rings around his head suggesting a hum"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license


### Meditation

#### 39. Breath Awareness Meditation (`breath-awareness-meditation`)

Difficulty: Beginner. Page: `/meditation/breath-awareness-meditation`

- Summary: A short meditation that uses the natural breath as a point of focus.
- Safety: Keep your eyes open if closing them feels uncomfortable. If the practice brings up distress, open your eyes or take a break. Stop if you feel pain or unwell.
- Steps:
  1. Sit comfortably with your back upright and your hands resting in your lap.
  2. Close your eyes or soften your gaze toward the floor.
  3. Notice the breath moving in and out without trying to change it.
  4. When your mind wanders, gently bring your attention back to the breath.
  5. Continue for three to five minutes, then slowly open your eyes.
- Benefits: Practices gently returning attention to the present moment.
- Image: `/images/practices/breath-awareness-meditation.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed and hands resting on his knees, quietly noticing his breath"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 40. Body Scan Meditation (`body-scan-meditation`)

Difficulty: Beginner. Page: `/meditation/body-scan-meditation`

- Summary: A guided-attention practice that moves slowly through the body from head to toe.
- Safety: Change position whenever you need to. If focusing on any area brings up discomfort or distress, move your attention elsewhere or open your eyes. Stop if you feel pain or unwell.
- Steps:
  1. Lie on your back or sit comfortably, and let your eyes close or rest your gaze downward.
  2. Take a few slow breaths and notice where your body touches the floor or chair.
  3. Bring your attention to the top of your head, then slowly move it down through your face, neck, and shoulders.
  4. Continue through your arms, chest, belly, hips, legs, and feet, simply noticing each area.
  5. Finish with a few breaths, noticing your whole body at once, then slowly open your eyes.
- Benefits: Builds the habit of noticing sensations in the body with curiosity and without judgment.
- Image: `/images/practices/body-scan-meditation.webp`, alt: "AI-generated image of a man lying on his back on a green mat with eyes closed, legs long and arms resting by his sides"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 41. Loving-Kindness Meditation (`loving-kindness-meditation`)

Difficulty: Beginner. Page: `/meditation/loving-kindness-meditation`

- Summary: A meditation that silently repeats kind wishes for yourself and others.
- Safety: There is no right way to feel during this practice. If it brings up difficult feelings, return to your breath or take a break. Stop if you feel pain or unwell.
- Steps:
  1. Sit comfortably, close your eyes or soften your gaze, and take a few slow, easy breaths.
  2. Silently repeat a few kind phrases for yourself, such as "May I be safe. May I be at ease."
  3. Bring to mind someone you care about and offer them the same wishes.
  4. If you like, extend the wishes to other people and, finally, to everyone.
  5. Rest quietly for a few breaths before opening your eyes.
- Benefits: Practices bringing a friendly, patient attitude to yourself and others.
- Image: `/images/practices/loving-kindness-meditation.webp`, alt: "AI-generated image of a man sitting cross-legged on a green mat with eyes closed and a gentle smile, one hand resting on his heart"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license


## F. Source, attribution, and license wording

**Owner decision (2026-12-13), applied to all 41 in the seed and the content-corrections
migration:**

- Source: "Created for the YogaFlow course project with AI assistance." (the owner's chosen wording)
- License: "Not yet approved for public release; pending review by the YogaFlow project owner." (states the true release status; grants no permission)
- Image attribution: "AI-generated visual created for YogaFlow (OpenAI ChatGPT image generation)" (owner-confirmed generator; unchanged)
- Review status: `is_placeholder = true`, so every practice page also shows "This practice's text
  and visual were created with AI and have not yet been reviewed by a person."

**After your final review (not applied):** for the practices you approve, AiDev proposes setting
`is_placeholder` to `false` and replacing the license line with wording you choose. The source
line stays the same. AiDev claims no professional (instructor or medical) review, no license, and
no permission. Whether AI-assisted text and images can carry a license is for you (and, if needed,
the course or institution) to decide.
