/**
 * The 41 practices that the proposed practice-image migration (Issues #56, YF-26,
 * supabase/migrations/20261209000000_practice_images.sql) moves to the owner's AI-generated
 * WebP images. Earlier content migrations still carry these rows' original SVG values, so their
 * tests compare against the values below; the practice-image migration then brings the rows to the
 * seed. The SVG files stay in the repository for rollback.
 */
export const PRACTICE_IMAGE_MIGRATION = "20261209000000_practice_images.sql";

export const PRACTICE_IMAGE_SLUGS = [
  "mountain-pose",
  "childs-pose",
  "cat-cow",
  "downward-facing-dog",
  "warrior-ii",
  "plank-pose",
  "warrior-i",
  "triangle-pose",
  "extended-side-angle",
  "tree-pose",
  "chair-pose",
  "high-lunge",
  "low-lunge",
  "garland-pose",
  "half-split",
  "gate-pose",
  "puppy-pose",
  "cobra-pose",
  "sphinx-pose",
  "locust-pose",
  "bridge-pose",
  "staff-pose",
  "easy-pose",
  "butterfly-pose",
  "seated-forward-fold",
  "supine-twist",
  "figure-four-stretch",
  "happy-baby",
  "reclined-bound-angle",
  "legs-up-the-wall",
  "belly-breathing",
  "box-breathing",
  "extended-exhale-breathing",
  "coherent-breathing",
  "equal-breathing",
  "three-part-breath",
  "alternate-nostril-breathing",
  "humming-breath",
  "breath-awareness-meditation",
  "body-scan-meditation",
  "loving-kindness-meditation",
] as const;

export type PracticeImageSlug = (typeof PRACTICE_IMAGE_SLUGS)[number];

/** The only columns the practice-image migration changes. */
export const PRACTICE_IMAGE_COLUMNS = ["image_path", "image_alt", "image_attribution"] as const;

/** The image values these rows had before the WebP images (the SVG illustrations, Issues #40, #50, #51, #52). */
export const PRE_WEBP_IMAGE_VALUES: Record<
  PracticeImageSlug,
  { image_path: string; image_alt: string; image_attribution: string }
> = {
  "mountain-pose": {
    image_path: "/images/practices/mountain-pose.svg",
    image_alt:
      "Illustration of a person standing tall in Mountain Pose, arms relaxed at their sides",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "childs-pose": {
    image_path: "/images/practices/childs-pose.svg",
    image_alt:
      "Illustration of a person in Child's Pose, kneeling and folded forward with forehead on the mat and arms reaching ahead",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "cat-cow": {
    image_path: "/images/practices/cat-cow.svg",
    image_alt:
      "Illustration of a person on hands and knees with a rounded back, moving through Cat-Cow",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "downward-facing-dog": {
    image_path: "/images/practices/downward-facing-dog.svg",
    image_alt:
      "Illustration of a person in Downward-Facing Dog, hips lifted in an upside-down V with knees bent and heels lifted",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "warrior-ii": {
    image_path: "/images/practices/warrior-ii.svg",
    image_alt:
      "Illustration of a person in Warrior II with feet wide apart, front knee bent, and arms stretched out to the sides",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "plank-pose": {
    image_path: "/images/practices/plank-pose.svg",
    image_alt:
      "Illustration of a person in Plank Pose, body in one straight line from head to heels, supported on hands and toes",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "warrior-i": {
    image_path: "/images/practices/warrior-i.svg",
    image_alt:
      "Illustration of a person in Warrior I, front knee bent, back leg straight, and arms raised overhead",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "triangle-pose": {
    image_path: "/images/practices/triangle-pose.svg",
    image_alt:
      "Illustration of a person in Triangle Pose, legs wide and long, body tilted sideways with one hand on the shin and the other arm reaching up",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "extended-side-angle": {
    image_path: "/images/practices/extended-side-angle.svg",
    image_alt:
      "Illustration of a person in Extended Side Angle, front knee bent, forearm resting on the thigh, and top arm reaching on a long diagonal",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "tree-pose": {
    image_path: "/images/practices/tree-pose.svg",
    image_alt:
      "Illustration of a person balancing in Tree Pose on one leg, the other foot resting on the inner calf and arms raised overhead",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "chair-pose": {
    image_path: "/images/practices/chair-pose.svg",
    image_alt:
      "Illustration of a person in Chair Pose, knees bent, hips back, and arms raised forward and up",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "high-lunge": {
    image_path: "/images/practices/high-lunge.svg",
    image_alt:
      "Illustration of a person in High Lunge, front knee bent, back heel lifted, and arms reaching overhead",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "low-lunge": {
    image_path: "/images/practices/low-lunge.svg",
    image_alt:
      "Illustration of a person in Low Lunge, back knee resting on a cushion, front knee bent, and hands resting on the front thigh",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "garland-pose": {
    image_path: "/images/practices/garland-pose.svg",
    image_alt:
      "Illustration of a person in Garland Pose, squatting low with knees wide and hands loosely joined in front of the chest",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "half-split": {
    image_path: "/images/practices/half-split.svg",
    image_alt:
      "Illustration of a person in Half Split, kneeling on one knee with the front leg long and hands resting on a block",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "gate-pose": {
    image_path: "/images/practices/gate-pose.svg",
    image_alt:
      "Illustration of a person in Gate Pose, kneeling on one knee with the other leg out to the side and one arm arching overhead",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "puppy-pose": {
    image_path: "/images/practices/puppy-pose.svg",
    image_alt:
      "Illustration of a person in Puppy Pose, hips above the knees, chest lowered, and arms stretched forward along the mat",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "cobra-pose": {
    image_path: "/images/practices/cobra-pose.svg",
    image_alt:
      "Illustration of a person in Cobra Pose, lying on the belly with hands under the shoulders and the chest gently lifted",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "sphinx-pose": {
    image_path: "/images/practices/sphinx-pose.svg",
    image_alt:
      "Illustration of a person in Sphinx Pose, lying on the belly and propped up on the forearms with the chest lifted",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "locust-pose": {
    image_path: "/images/practices/locust-pose.svg",
    image_alt:
      "Illustration of a person in Locust Pose, lying on the belly with the chest and legs lifted slightly and arms reaching back",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "bridge-pose": {
    image_path: "/images/practices/bridge-pose.svg",
    image_alt:
      "Illustration of a person in Bridge Pose, lying on the back with knees bent, feet on the mat, and hips lifted",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "staff-pose": {
    image_path: "/images/practices/staff-pose.svg",
    image_alt:
      "Illustration of a person in Staff Pose, sitting tall with legs straight ahead and hands on the mat beside the hips",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "easy-pose": {
    image_path: "/images/practices/easy-pose.svg",
    image_alt:
      "Illustration of a person in Easy Pose, sitting cross-legged on a cushion with hands resting on the knees",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "butterfly-pose": {
    image_path: "/images/practices/butterfly-pose.svg",
    image_alt:
      "Illustration of a person in Butterfly Pose, sitting with the soles of the feet together and knees open to the sides",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "seated-forward-fold": {
    image_path: "/images/practices/seated-forward-fold.svg",
    image_alt:
      "Illustration of a person in Seated Forward Fold, legs extended with knees soft and the body folding forward with hands on the shins",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "supine-twist": {
    image_path: "/images/practices/supine-twist.svg",
    image_alt:
      "Illustration of a person in Supine Twist, lying on the back with bent knees lowered to one side onto a cushion",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "figure-four-stretch": {
    image_path: "/images/practices/figure-four-stretch.svg",
    image_alt:
      "Illustration of a person lying on the back in Figure Four Stretch, one ankle crossed over the opposite bent knee",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "happy-baby": {
    image_path: "/images/practices/happy-baby.svg",
    image_alt:
      "Illustration of a person in Happy Baby, lying on the back with knees drawn in, soles facing up, and hands reaching toward the shins",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "reclined-bound-angle": {
    image_path: "/images/practices/reclined-bound-angle.svg",
    image_alt:
      "Illustration of a person in Reclined Bound Angle, lying on the back with soles together and knees open, one knee resting on a cushion",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "legs-up-the-wall": {
    image_path: "/images/practices/legs-up-the-wall.svg",
    image_alt:
      "Illustration of a person in Legs-Up-the-Wall, lying on the back with legs resting straight up against a wall",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "belly-breathing": {
    image_path: "/images/practices/belly-breathing.svg",
    image_alt:
      "Illustration of a person lying on their back with knees bent and a hand on the belly, with soft waves rising above",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "box-breathing": {
    image_path: "/images/practices/box-breathing.svg",
    image_alt:
      "Illustration of a rounded square with an arrow on each side around a calm center, one side for each equal part of a breath",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "extended-exhale-breathing": {
    image_path: "/images/practices/extended-exhale-breathing.svg",
    image_alt:
      "Illustration of a breath curve with a short rise for the breath in and a longer, gentler fall for the breath out",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "coherent-breathing": {
    image_path: "/images/practices/coherent-breathing.svg",
    image_alt:
      "Illustration of a person sitting cross-legged beside two smooth, even waves that rise and fall at a steady pace",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "equal-breathing": {
    image_path: "/images/practices/equal-breathing.svg",
    image_alt:
      "Illustration of a person sitting upright between two matching arcs, one for the breath in and one for the breath out",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "three-part-breath": {
    image_path: "/images/practices/three-part-breath.svg",
    image_alt:
      "Illustration of a person sitting cross-legged beside three soft, stacked bands for the belly, ribs, and chest, with a small arrow pointing upward",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "alternate-nostril-breathing": {
    image_path: "/images/practices/alternate-nostril-breathing.svg",
    image_alt:
      "Illustration of a person sitting upright with one hand raised near the face and a gentle curve weaving from side to side above them",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "humming-breath": {
    image_path: "/images/practices/humming-breath.svg",
    image_alt:
      "Illustration of a person sitting cross-legged with eyes closed and soft, rounded sound ripples spreading outward",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "breath-awareness-meditation": {
    image_path: "/images/practices/breath-awareness-meditation.svg",
    image_alt:
      "Illustration of a person sitting cross-legged with hands resting on the knees, surrounded by a soft glow",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "body-scan-meditation": {
    image_path: "/images/practices/body-scan-meditation.svg",
    image_alt:
      "Illustration of a person lying on their back while a soft band of light passes along the body",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "loving-kindness-meditation": {
    image_path: "/images/practices/loving-kindness-meditation.svg",
    image_alt:
      "Illustration of a person sitting cross-legged with hands at the chest beneath a softly glowing heart",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
};

export function isPracticeImageSlug(slug: string): slug is PracticeImageSlug {
  return (PRACTICE_IMAGE_SLUGS as readonly string[]).includes(slug);
}
