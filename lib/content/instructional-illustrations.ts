/**
 * Practices whose realistic photo conflicts with their safety instructions (owner decision
 * 2026-12-13). The photo stays as a decorative visual (empty alt text), and the practice's
 * original illustration, a static repository asset that matches the instructions, is shown with
 * the steps as the instructional image. Keyed by practice slug.
 */
export type InstructionalIllustration = { src: string; alt: string };

const ILLUSTRATIONS: Readonly<Record<string, InstructionalIllustration>> = {
  // The photo shows the raised foot at the standing knee; the steps say "never on the knee".
  "tree-pose": {
    src: "/images/practices/tree-pose.svg",
    alt: "Illustration of a person balancing in Tree Pose on one leg, the other foot resting low on the inner calf and arms raised overhead",
  },
};

/** The instructional illustration for a practice, or undefined when its photo is instructional. */
export function instructionalIllustration(slug: string): InstructionalIllustration | undefined {
  return ILLUSTRATIONS[slug];
}

/**
 * Alt text for a practice photo anywhere it appears (cards, lists, details): empty when the photo
 * is decorative because an instructional illustration replaces it, otherwise the record's alt.
 */
export function practicePhotoAlt(practice: { slug: string; image: { alt: string } }): string {
  return ILLUSTRATIONS[practice.slug] ? "" : practice.image.alt;
}
