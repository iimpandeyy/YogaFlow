# YogaFlow release content review checklist

Owner checklist for the final human review before public deployment (Issues #56, #57; POLICY
content governance). Generated from `supabase/seed/practices.json` and `docs/image-provenance.json`
on 2026-12-13. **Nothing here marks any practice as reviewed.** All 41 practices are still
`is_placeholder = true`, with source "YogaFlow draft text (AI-written, not yet human-reviewed)" and license "Placeholder: not licensed for release until human review".

How to use: tick each box only after you have checked it yourself. When a practice passes, tell
AiDev which practices to mark reviewed and what source and license wording to use; AiDev then
proposes a content migration for you to review and apply. AiDev never marks content reviewed.

## A. Release-wide items

- [ ] **Image provenance: confirm 34 entries** (table A1 below).
- [ ] **Resolve eight image/instruction mismatches** (section B): two you reviewed, four more where the image shows what the safety text tells beginners to avoid (found by ux-policy-reviewer on 2026-12-13), and two minor ones. Nothing has been changed.
- **Done (owner approved 2026-12-13):** the new Home and library copy and the "Level:" label now use the neutral wording in section C.
- **Done by AiDev (not an owner check): POLICY §2 pilot exception retired** (2026-12-13, at your request). All 7 pilot practices now use the 2026-12-09 text-free images (verified: their recorded source hashes differ from the pilot originals).
- [ ] **Source and license wording** to use for practices you approve (currently placeholder).
- [ ] **Pending image migration** `supabase/migrations/20261209000000_practice_images.sql`
      reviewed and approved for you to apply (see `docs/SUPABASE_SETUP.md`).
- [ ] **Wording flagged earlier for your decision:** Garland and Tree "hands loosely joined";
      Legs-Up-the-Wall caution and duration; Bridge head position; Chair "warms up the body";
      Coherent Breathing ~5-second pacing; Gentle Alternate Nostril blocked-nose and hand lines;
      Humming Breath mouth option; consistent Breathwork caution phrasing.

### A1. Image provenance entries

**Generator confirmed by the owner (2026-12-13):** all newly generated practice images were created
with OpenAI ChatGPT image generation for YogaFlow. The 34 entries below now say so. They also say
plainly what is **not** known: `generated_on` (2026-12-09) is the date each source file reached
`image-intake/` (file timestamps 05:48–06:46 that day), not a confirmed generation date; ChatGPT
does not show a model version; and the prompt text was not recorded (these images do not follow the
`docs/PRACTICE_IMAGE_PROMPTS.md` prompts).

- [ ] **Still to confirm:** may `generated_on: 2026-12-09` stand as the generation date for these 34,
      or should each carry a different date you recorded?
- [ ] **Your own 9 entries** (`belly-breathing`, `body-scan-meditation`, `box-breathing`, `downward-facing-dog`, `home-hero-desktop`, `home-hero-mobile`, `mountain-pose`, `tree-pose`, `warrior-ii`) say `prompt: "manifest"`. Please confirm, or AiDev changes them to "not recorded" like the others.

| Entry | Source file | Generated on | Generator | Source SHA-256 (first 12) | Confirmed |
|---|---|---|---|---|---|
| `alternate-nostril-breathing` | `alternate-nostril-breathing.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `dadf01788a83` | [ ] |
| `breath-awareness-meditation` | `breath-awareness-meditation.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `c09d4abce9a9` | [ ] |
| `bridge-pose` | `bridge-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `e44f9c849243` | [ ] |
| `butterfly-pose` | `butterfly-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `986b8d429a39` | [ ] |
| `cat-cow` | `cat-cow.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `343f4c4668b4` | [ ] |
| `chair-pose` | `chair-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `d9dfb5a7c5da` | [ ] |
| `childs-pose` | `childs-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `f2b4cc1b1919` | [ ] |
| `cobra-pose` | `cobra-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `ae0dc1f35355` | [ ] |
| `coherent-breathing` | `coherent-breathing.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `4d55876df1d2` | [ ] |
| `easy-pose` | `easy-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `ca689b7c0dd2` | [ ] |
| `equal-breathing` | `equal-breathing.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `db49b8d274c8` | [ ] |
| `extended-exhale-breathing` | `extended-exhale-breathing.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `536fd1863b35` | [ ] |
| `extended-side-angle` | `extended-side-angle.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `b115235723e9` | [ ] |
| `figure-four-stretch` | `figure-four-stretch.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `ea845ac9ac0c` | [ ] |
| `garland-pose` | `garland-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `7dae04badc52` | [ ] |
| `gate-pose` | `gate-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `e84b6bd9b665` | [ ] |
| `half-split` | `half-split.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `5fb78d4aa499` | [ ] |
| `happy-baby` | `happy-baby.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `253ea09620bb` | [ ] |
| `high-lunge` | `high-lunge.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `37752e7bb087` | [ ] |
| `humming-breath` | `humming-breath.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `46d5a0e5664f` | [ ] |
| `legs-up-the-wall` | `legs-up-the-wall.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `1b9d354d8116` | [ ] |
| `locust-pose` | `locust-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `2c6ba29b2ec1` | [ ] |
| `loving-kindness-meditation` | `loving-kindness-meditation.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `08308135b9b4` | [ ] |
| `low-lunge` | `low-lunge.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `2f5219915b06` | [ ] |
| `plank-pose` | `plank-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `70df185f2649` | [ ] |
| `puppy-pose` | `puppy-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `b54a1d9413d0` | [ ] |
| `reclined-bound-angle` | `reclined-bound-angle.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `98c0d3900a36` | [ ] |
| `seated-forward-fold` | `seated-forward-fold.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `0d737a718e0c` | [ ] |
| `sphinx-pose` | `sphinx-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `314f24644788` | [ ] |
| `staff-pose` | `staff-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `474c303b5f8a` | [ ] |
| `supine-twist` | `supine-twist.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `e7656f569f8a` | [ ] |
| `three-part-breath` | `three-part-breath.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `5a9bc948c90d` | [ ] |
| `triangle-pose` | `triangle-pose.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `be632dfdb23d` | [ ] |
| `warrior-i` | `warrior-i.png` (1448×1086) | 2026-12-09 | OpenAI ChatGPT image generation | `14d2c13101f7` | [ ] |

## B. Image and instruction mismatches to resolve

**Summary and recommendation (2026-12-13).** The owner prefers to keep the realistic images wherever
they are accurate and safe. Nothing below is applied; no image is replaced until the owner decides.

| # | Practice | Image file | Image shows | Instructions say | Safety-relevant | Recommendation |
|---|---|---|---|---|---|---|
| 1 | Figure Four Stretch | `figure-four-stretch.webp` | Seated, ankle over the opposite knee, hugging the shin | Lie on your back | No (both are safe variations) | **Keep image**; change text to the seated variation (wording below, needs approval) |
| 2 | Reclined Bound Angle | `reclined-bound-angle.webp` | Knees dropped to one side, arms wide (a supine twist) | Soles together, knees falling open | No, but it shows the wrong pose (duplicates Supine Twist) | **Regenerate**; until then show the SVG |
| 3 | Tree Pose (also Yoga Library hero) | `tree-pose.webp` | Raised foot at knee height | Calf or ankle, "never on the knee" | **Yes** | **Regenerate** with foot on calf or ankle; until then show the SVG |
| 4 | Cobra Pose | `cobra-pose.webp` | Arms nearly straight, high lift, head tipped back | Small lift, elbows bent, neck long | **Yes** | **Regenerate** as a low cobra; until then show the SVG |
| 5 | Extended Side Angle (Intermediate) | `extended-side-angle.webp` | Lower hand flat on the mat | Forearm on thigh, "rather than reaching for the floor" | Yes (deeper variation) | **Keep image**; change text to offer the hand-down variation after the forearm option (wording below) |
| 6 | Seated Forward Fold (Beginner) | `seated-forward-fold.webp` | Straight legs, deeply rounded back, holding the feet | Knees bent slightly, back long | **Yes** | **Regenerate** with soft knees and a long back; until then show the SVG |
| 7 | Mountain Pose | `mountain-pose.webp` | Feet together | Feet hip-width apart | No | **Keep image**; step 1: "Stand with your feet together or hip-width apart." |
| 8 | Low Lunge | `low-lunge.webp` | Arms raised overhead | Hands on the front thigh | No | **Keep image**; step 3: "Lift your upper body and rest your hands on your right thigh, or reach your arms overhead if you feel steady." |

Proposed text for #5 (Extended Side Angle) caution: "Rest your forearm on your thigh; place your
hand on a block or the floor only if that feels easy. Shorten your stance if it feels too deep. Lower
your top arm if your shoulder tires. Stop if you feel pain." Step 3 adds: "…or, if it feels easy,
lower your right hand to a block or the floor outside your right foot."

Details for each follow.

You reviewed both images and approved their visual quality; they are kept and not regenerated. The
written instructions were **not** changed. Both mismatches are genuine:

**1. Figure Four Stretch (`figure-four-stretch`).** The image shows a **seated** figure four (sitting
upright, one ankle over the opposite knee, hands holding the shin). The summary and all five steps
describe the **lying** version ("Lie on your back…", "Keep your head and shoulders relaxed on the mat").
The alt text already describes the image accurately. Safe options:

- **(a) Recommended: adopt the seated variation in the text** so the image, alt text, and steps agree.
  Proposed wording for your approval (beginner-friendly; safety still before the steps; stop-if-pain kept):
  - Summary: "A seated hip opener, with one ankle crossed over the opposite knee."
  - Safety: "Sit on a folded blanket or cushion if sitting upright is hard. Keep your bottom foot on the
    floor and flex the foot of your crossed leg. Stop if you feel pain in your knees, hips, or back."
  - Steps: 1. Sit on the mat with your knees bent and your feet flat on the floor. 2. Cross your right
    ankle over your left knee and let your right knee open to the side. 3. Sit tall and hold your right
    shin, or place your hands on the mat behind you for support. 4. Stay here, or gently draw your left
    foot a little closer to you for a deeper stretch. 5. Breathe for five to eight breaths, then uncross
    your legs and repeat on the other side.
- (b) Keep the lying text and show the original SVG illustration (`figure-four-stretch.svg`, which
  shows the lying version) for this practice.

Reviewer notes (ux-policy-reviewer) on option (a): the image shows the lower knee hugged close to the chest, a deeper
variation than step 3, so adding "only as far as feels comfortable" may help; the image shows a
relaxed, pointed foot, so "flex the foot of your crossed leg" still will not match; and the proposed
caution adds "back" to the stop line, which is new safety wording. **Option (b) adds no new safety
wording and is the lowest-risk choice.**

**2. Reclined Bound Angle (`reclined-bound-angle`).** The image shows the knees **lowered to one side
with arms out wide**: a supine twist, the same position as the Supine Twist image. The text describes
soles together with both knees falling open to the sides. A text change cannot make these agree
without turning this practice into a duplicate of Supine Twist. Safe options:

- **(a) Recommended: show the original SVG illustration** `/images/practices/reclined-bound-angle.svg`
  for this practice (it matches the text; its earlier alt text was "Illustration of a person in
  Reclined Bound Angle, lying on the back with soles together and knees open, one knee resting on a
  cushion"). The approved WebP stays in the repository and in your originals for later use.
- (b) Keep the image and accept the mismatch (not recommended: a beginner would see a twist while
  reading about a hip opener).

**3–6. Images that show what the safety text tells beginners to avoid** (found by ux-policy-reviewer,
confirmed by AiDev on 2026-12-13). Changing the text to match these images would drop a beginner
safety cue, so that is **not recommended**. Options per practice: **(a) recommended: show the original
SVG illustration** (it matches the text), (b) regenerate the image, or (c) keep it and accept the
contradiction (not recommended).

| # | Practice | Image shows | Text says |
|---|---|---|---|
| 3 | `tree-pose` (also the Yoga Library hero) | Raised foot resting at knee height on the inner thigh | "place your right foot on your inner left calf or ankle, never on the knee" |
| 4 | `cobra-pose` | Arms nearly straight, high lift, head tipped back | "Keep the lift small… with your elbows bent. Keep your neck long and look at the floor slightly ahead"; alt says "chest gently lifted" |
| 5 | `extended-side-angle` | Lower hand flat on the mat | "Keep your forearm on your thigh rather than reaching for the floor" |
| 6 | `seated-forward-fold` | Straight legs, deeply rounded back, holding the feet | "Bend your knees slightly"; "keep your back long" |

**7–8. Minor (not safety):** `mountain-pose` image shows feet together, steps say hip-width apart;
`low-lunge` image shows arms overhead, steps say hands on the front thigh. Options: accept, show the
SVG, or an owner-approved text tweak.

Each choice is a small content change (seed and the pending migration) that AiDev makes only after you approve it; for Tree Pose, the Yoga Library hero image would follow your choice.
after you approve the exact wording.

## C. New copy and labels (owner approved and applied 2026-12-13)

The redesigns added these strings. None is a medical claim, but wellness wording needs your
sign-off (CLAUDE.md §5). The owner approved ux-policy-reviewer's neutral wording on 2026-12-13 and it is now applied (Home hero reads "A simple space to build strength and find a moment of calm.", which drops a repeated "calm"). The "Difficulty:" label keeps its approved styling.

| Where | Current | Concern | Suggested |
|---|---|---|---|
| `components/practice/yoga-library-hero.tsx` (Yoga Library hero) | "…for mobility, strength, balance and recovery." | "recovery" suggests rehabilitation | "…for mobility, strength, and balance." |
| `components/home/home-hero.tsx` (Home hero) | "…calm your mind, and restore balance." | borderline restorative claim | "…and find a moment of calm." |
| `app/breathwork/page.tsx`, `app/meditation/page.tsx` | "Choose a … practice for your current state." | implies state-based recommendations | "Choose a practice to explore." |
| `components/home/routine-showcase.tsx` | "Create Routines"; "…and organize them into a simple routine" | implies several routines or reordering | "Build your Routine"; "…and add them to your Routine" |
| `components/practice/meditation-library-hero.tsx`, `app/meditation/loading.tsx` | "guided meditations" | can suggest audio guidance | "meditation practices" (or keep "guided meditation practice descriptions") |
| `components/practice/breathwork-browser.tsx`, `meditation-browser.tsx` | "Level:" pill | terminology is "Difficulty:"; pill looks like a filter but is static | "Difficulty:" with plain styling |

## D. Text findings from the full review (2026-12-13)

AiDev read all 41 practices in full. Only these need a correction or your explicit approval; every
other practice reads as clear, beginner-appropriate, with safety before the steps and a stop line.

| Group | Practice | Finding | Type | Proposed |
|---|---|---|---|---|
| Meditation | `loving-kindness-meditation` | Step 5 says "before opening your eyes", but no step says to close them. | Correction | Step 1: "Sit comfortably, close your eyes or soften your gaze, and take a few slow, easy breaths." |
| Breathwork | `belly-breathing`, `box-breathing`, `extended-exhale-breathing` | Caution lists fewer warning signs than the other 5 ("lightheaded or uncomfortable" / "lightheaded or short of breath"). | Approval | Use "If you feel lightheaded, dizzy, or short of breath, return to your normal breathing." in all 8. |
| Breathwork | `coherent-breathing` | "about five seconds" per breath is a fixed pace (the caution already offers shorter breaths). | Approval | Keep, or "about four to six seconds". |
| Breathwork | `humming-breath` | Mouth-breathing option in step 2. | Approval | Keep. |
| Breathwork | `alternate-nostril-breathing` | Blocked-nose line and hand instructions. | Approval | Keep. |
| Breathwork (images) | `coherent-breathing`, `equal-breathing`, `three-part-breath`, `humming-breath` (also `extended-exhale-breathing`) | Images carry graphic overlays (arrows, glowing waves, rings); the image guidelines ask for none. Not text or claims. | Approval | Keep (owner-approved visuals) or regenerate later. |
| Yoga | `legs-up-the-wall` | "one to five minutes" duration. | Approval | Keep. |
| Yoga | `chair-pose` | Benefit "warms up the body". | Approval | Keep, or "builds strength in the legs and core". |
| Yoga | `bridge-pose` | "do not turn your head while your hips are lifted". | Approval | Keep (a standard neck-safety cue). |
| Yoga | `downward-facing-dog` | Caution says "Bend your knees generously and let your heels stay lifted"; the image shows nearly straight legs. Step 4 allows "as much as you need". | Approval | Keep, or add "if your legs feel tight" to the caution. |
| All | 41 practices | Source "AI-written, not yet human-reviewed" and license "Placeholder: not licensed for release until human review". | Owner decision | Tell AiDev the wording for each practice you approve. |

## E. Per-practice review

For each practice check: **Steps** are clear, safe, and beginner-friendly; **Safety** comes before
the steps and says to stop if you feel pain; **Benefits** make no medical claim (no diagnose, treat,
cure, or prevent); **Image** matches the steps and the alt text; **Source** and license are accurate.


### Yoga

#### 1. Mountain Pose (`mountain-pose`) ⚠ image and text disagree (B)

Difficulty: Beginner. Body focus: Full Body. Page: `/yoga/mountain-pose`

- Summary: A steady standing pose that builds awareness of posture and balance.
- Safety: Keep your knees soft rather than locked. If you feel dizzy or unsteady, stand near a wall or a chair for support. Stop if you feel pain.
- Steps:
  1. Stand with your feet hip-width apart.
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

#### 9. Extended Side Angle (`extended-side-angle`) ⚠ image and text disagree (B)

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
- Image: `/images/practices/extended-side-angle.webp`, alt: "AI-generated image of a man in Extended Side Angle on a green mat, front knee bent, lower hand on the mat, and top arm reaching over his head"

- [ ] Steps
- [ ] Safety
- [ ] Benefits
- [ ] Image
- [ ] Source and license

#### 10. Tree Pose (`tree-pose`) ⚠ image and text disagree (B)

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
- Benefits: Builds strength in the legs and core and warms up the body.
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

#### 13. Low Lunge (`low-lunge`) ⚠ image and text disagree (B)

Difficulty: Beginner. Body focus: Hips, Legs. Page: `/yoga/low-lunge`

- Summary: A kneeling lunge with the back knee resting on the mat and the front knee bent, a gentle hip opener.
- Safety: Place a folded blanket or cushion under your back knee. Keep the movement small and your front knee over your ankle. Stop if you feel pain in your knees or hips.
- Steps:
  1. Start on your hands and knees and step your right foot forward between your hands.
  2. Lower your left knee to the mat and slide it back a little.
  3. Lift your upper body and rest your hands on your right thigh.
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

#### 18. Cobra Pose (`cobra-pose`) ⚠ image and text disagree (B)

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
- Image: `/images/practices/cobra-pose.webp`, alt: "AI-generated image of a man in Cobra Pose on a green mat, lying on his front with hands under his shoulders and chest gently lifted"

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

#### 25. Seated Forward Fold (`seated-forward-fold`) ⚠ image and text disagree (B)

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

#### 27. Figure Four Stretch (`figure-four-stretch`) ⚠ image and steps disagree (B)

Difficulty: Beginner. Body focus: Hips. Page: `/yoga/figure-four-stretch`

- Summary: A hip opener lying on the back, with one ankle crossed over the opposite knee.
- Safety: Keep your bottom foot on the floor to make the stretch lighter. Flex the foot of your crossed leg. Stop if you feel pain in your knees or hips.
- Steps:
  1. Lie on your back with your knees bent and your feet flat on the mat.
  2. Cross your right ankle over your left knee and let your right knee open to the side.
  3. Stay here, or hold the back of your left thigh and draw it gently toward you.
  4. Keep your head and shoulders relaxed on the mat.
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

#### 29. Reclined Bound Angle (`reclined-bound-angle`) ⚠ image and steps disagree (B)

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
- Safety: Keep the breath gentle and never force it. If you feel lightheaded or uncomfortable, return to your normal breathing. Stop if you feel pain or unwell.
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
- Safety: Shorten the counts or skip the holds if they feel uncomfortable. If you feel lightheaded or short of breath, return to your normal breathing. Stop if you feel pain or unwell.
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
- Safety: Choose counts that feel easy for you. If you feel lightheaded or short of breath, return to your normal breathing. Stop if you feel pain or unwell.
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
- Safety: Choose a pace that feels easy, and use shorter breaths if the longer ones feel like effort. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.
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
- Safety: Use a shorter count if four feels like effort, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.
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
- Safety: Keep each part small and easy, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.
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
- Safety: Keep the breath slow and easy, never force it, and do not hold the breath. If your nose feels blocked, skip this practice for now and breathe normally. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.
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
- Safety: Keep the hum soft and quiet, and never push the breath out to make it longer. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.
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
  1. Sit comfortably and take a few slow, easy breaths.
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
