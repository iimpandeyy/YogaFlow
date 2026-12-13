import Image from "next/image";
import type { Practice } from "@/lib/content";
import { instructionalIllustration } from "@/lib/content/instructional-illustrations";
import { typeTheme } from "./type-theme";

type PracticeImageProps = {
  practice: Practice;
  /** `sizes` hint for responsive loading. */
  sizes: string;
  /** Set on the most prominent image of a page (for example the detail header). */
  preload?: boolean;
  /** Frame shape: a card's top edge, or a large rounded detail illustration. */
  variant?: "card" | "detail";
};

/**
 * The practice's static repository image (ARCHITECTURE: static images are repository assets).
 * Alt text comes from the content record. AI disclosure for unreviewed content is the sentence in
 * the detail page's Source & attribution section (owner decision 2026-12-09: no image badge).
 * `next/image` serves `.svg` sources unoptimized (SVGs stay for rollback).
 *
 * WebP images (Issue #56) are the owner's 4:3 photo-style images, shown whole with `object-contain`
 * (same aspect as the frame, so nothing is letterboxed) and no hover zoom. SVG illustrations keep
 * their original look.
 *
 * When a practice has an instructional illustration (its photo conflicts with its safety
 * instructions; owner decision 2026-12-13), the photo is decorative: empty alt text, so screen
 * readers skip it. The illustration with the steps carries the description.
 */
export function PracticeImage({
  practice,
  sizes,
  preload = false,
  variant = "card",
}: PracticeImageProps) {
  const fullFrame = isFullFrameImage(practice.image.path);
  const frame =
    // A card clips its own image to its rounded corners, so the card frame adds none here.
    variant === "card" ? "" : "rounded-3xl shadow-card ring-1 ring-black/5";
  const backdrop = fullFrame ? "bg-sand-50" : typeTheme(practice.type).surface;
  const fit = fullFrame ? "object-contain" : "object-cover";
  const hoverZoom =
    variant === "card" && !fullFrame
      ? "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.04]"
      : "";
  return (
    <div
      data-image-fit={fullFrame ? "contain" : "cover"}
      className={`relative aspect-[4/3] w-full overflow-hidden ${backdrop} ${frame}`}
    >
      <Image
        src={practice.image.path}
        alt={instructionalIllustration(practice.slug) ? "" : practice.image.alt}
        width={fullFrame ? 1280 : 640}
        height={fullFrame ? 960 : 480}
        sizes={sizes}
        preload={preload}
        className={`block h-full w-full ${fit} ${hoverZoom}`}
      />
    </div>
  );
}

/** A designed raster image (WebP) that must be shown whole, never cropped. */
function isFullFrameImage(path: string): boolean {
  return path.toLowerCase().endsWith(".webp");
}
