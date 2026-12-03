/**
 * The 7 practices that the proposed pilot-image migration (Issue #56, YF-26,
 * supabase/migrations/20261204000000_pilot_practice_images.sql) moves to the owner's AI-generated
 * WebP images. Earlier content migrations still carry these rows' original SVG values, so their
 * tests compare against the values below; the pilot migration then brings the rows to the seed.
 */
export const PILOT_IMAGE_MIGRATION = "20261204000000_pilot_practice_images.sql";

export const PILOT_IMAGE_SLUGS = [
  "mountain-pose",
  "warrior-ii",
  "tree-pose",
  "downward-facing-dog",
  "belly-breathing",
  "box-breathing",
  "body-scan-meditation",
] as const;

/** The only columns the pilot migration changes. */
export const PILOT_IMAGE_COLUMNS = ["image_path", "image_alt", "image_attribution"] as const;

/** The image values these rows had before the pilot (the SVG illustrations, Issues #40 and #50). */
export const PRE_PILOT_IMAGE_VALUES: Record<
  (typeof PILOT_IMAGE_SLUGS)[number],
  { image_path: string; image_alt: string; image_attribution: string }
> = {
  "mountain-pose": {
    image_path: "/images/practices/mountain-pose.svg",
    image_alt:
      "Illustration of a person standing tall in Mountain Pose, arms relaxed at their sides",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "warrior-ii": {
    image_path: "/images/practices/warrior-ii.svg",
    image_alt:
      "Illustration of a person in Warrior II with feet wide apart, front knee bent, and arms stretched out to the sides",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "tree-pose": {
    image_path: "/images/practices/tree-pose.svg",
    image_alt:
      "Illustration of a person balancing in Tree Pose on one leg, the other foot resting on the inner calf and arms raised overhead",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
  "downward-facing-dog": {
    image_path: "/images/practices/downward-facing-dog.svg",
    image_alt:
      "Illustration of a person in Downward-Facing Dog, hips lifted in an upside-down V with knees bent and heels lifted",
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
  "body-scan-meditation": {
    image_path: "/images/practices/body-scan-meditation.svg",
    image_alt:
      "Illustration of a person lying on their back while a soft band of light passes along the body",
    image_attribution: "Placeholder graphic created for YogaFlow",
  },
};

export function isPilotImageSlug(slug: string): slug is (typeof PILOT_IMAGE_SLUGS)[number] {
  return (PILOT_IMAGE_SLUGS as readonly string[]).includes(slug);
}
