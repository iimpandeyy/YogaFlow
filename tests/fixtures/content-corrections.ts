/**
 * Values that the proposed content-corrections migration
 * (supabase/migrations/20261213000000_content_corrections.sql, owner approved 2026-12-13) changes.
 * Earlier content migrations still carry these values, so their tests compare against them; the
 * content-corrections migration then brings the rows to the seed. Its rollback restores them.
 */
import type { PracticeRow } from "@/lib/content/types";

export const CONTENT_CORRECTIONS_MIGRATION = "20261213000000_content_corrections.sql";
export const CONTENT_CORRECTIONS_ROLLBACK = "20261213000000_content_corrections_rollback.sql";

export const PRE_CORRECTION_VALUES: Record<string, Partial<PracticeRow>> = {
  "mountain-pose": {
    instructions: [
      "Stand with your feet hip-width apart.",
      "Spread your toes and press evenly through both feet.",
      "Lengthen through the top of your head and relax your shoulders away from your ears.",
      "Let your arms hang naturally with your palms facing forward or in toward your body.",
      "Breathe slowly and evenly for five to eight breaths.",
    ],
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "childs-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "cat-cow": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "downward-facing-dog": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "warrior-ii": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "plank-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "warrior-i": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "triangle-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "extended-side-angle": {
    caution:
      "Keep your forearm on your thigh rather than reaching for the floor, and shorten your stance if it feels too deep. Lower your top arm if your shoulder tires. Stop if you feel pain.",
    instructions: [
      "Stand with your feet wide apart and turn your right foot to point forward along the mat.",
      "Bend your right knee so it points over your right ankle, keeping your back leg straight.",
      "Lean your upper body toward your right leg and rest your right forearm on your right thigh.",
      "Reach your left arm up and over your ear so your body makes one long line from your back foot to your fingertips.",
      "Breathe for three to five breaths, then press into your feet to come up and repeat on the other side.",
    ],
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "tree-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "chair-pose": {
    benefits: "Builds strength in the legs and core and warms up the body.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "high-lunge": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "low-lunge": {
    instructions: [
      "Start on your hands and knees and step your right foot forward between your hands.",
      "Lower your left knee to the mat and slide it back a little.",
      "Lift your upper body and rest your hands on your right thigh.",
      "Let your hips move gently forward until you feel a stretch at the front of your left hip.",
      "Breathe for three to five breaths, then step back to your hands and knees and repeat on the other side.",
    ],
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "garland-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "half-split": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "gate-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "puppy-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "cobra-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "sphinx-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "locust-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "bridge-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "staff-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "easy-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "butterfly-pose": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "seated-forward-fold": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "supine-twist": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "figure-four-stretch": {
    summary: "A hip opener lying on the back, with one ankle crossed over the opposite knee.",
    caution:
      "Keep your bottom foot on the floor to make the stretch lighter. Flex the foot of your crossed leg. Stop if you feel pain in your knees or hips.",
    instructions: [
      "Lie on your back with your knees bent and your feet flat on the mat.",
      "Cross your right ankle over your left knee and let your right knee open to the side.",
      "Stay here, or hold the back of your left thigh and draw it gently toward you.",
      "Keep your head and shoulders relaxed on the mat.",
      "Breathe for five to eight breaths, then uncross your legs and repeat on the other side.",
    ],
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "happy-baby": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "reclined-bound-angle": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "legs-up-the-wall": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "belly-breathing": {
    caution:
      "Keep the breath gentle and never force it. If you feel lightheaded or uncomfortable, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "box-breathing": {
    caution:
      "Shorten the counts or skip the holds if they feel uncomfortable. If you feel lightheaded or short of breath, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "extended-exhale-breathing": {
    caution:
      "Choose counts that feel easy for you. If you feel lightheaded or short of breath, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "coherent-breathing": {
    caution:
      "Choose a pace that feels easy, and use shorter breaths if the longer ones feel like effort. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "equal-breathing": {
    caution:
      "Use a shorter count if four feels like effort, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "three-part-breath": {
    caution:
      "Keep each part small and easy, and never force the breath. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "alternate-nostril-breathing": {
    caution:
      "Keep the breath slow and easy, never force it, and do not hold the breath. If your nose feels blocked, skip this practice for now and breathe normally. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "humming-breath": {
    caution:
      "Keep the hum soft and quiet, and never push the breath out to make it longer. If you feel lightheaded, dizzy, or short of breath, return to your normal breathing. Stop if you feel pain or unwell.",
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "breath-awareness-meditation": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "body-scan-meditation": {
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
  "loving-kindness-meditation": {
    instructions: [
      "Sit comfortably and take a few slow, easy breaths.",
      'Silently repeat a few kind phrases for yourself, such as "May I be safe. May I be at ease."',
      "Bring to mind someone you care about and offer them the same wishes.",
      "If you like, extend the wishes to other people and, finally, to everyone.",
      "Rest quietly for a few breaths before opening your eyes.",
    ],
    source: "YogaFlow draft text (AI-written, not yet human-reviewed)",
    license: "Placeholder: not licensed for release until human review",
  },
};

/** The row as it was before the content corrections. */
export function beforeContentCorrections(row: PracticeRow): PracticeRow {
  return { ...row, ...PRE_CORRECTION_VALUES[row.slug] };
}
