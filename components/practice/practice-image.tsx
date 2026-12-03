import Image from "next/image";
import type { Practice } from "@/lib/content";
import { AiVisualLabel } from "./practice-labels";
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
 * Alt text comes from the content record. Unreviewed AI imagery is labelled "AI-generated visual"
 * in visible text (RC-11). `next/image` serves `.svg` sources unoptimized.
 *
 * WebP images (Issue #56) are the owner's designed 4:3 graphics, with the pose name and icons
 * printed on them, so they are always shown in full: `object-contain` on a cream backdrop and no
 * hover zoom, so no edge is ever clipped. Their badge sits bottom-right, over the floor, away from
 * the logo (top-left) and the icon panel (right). SVG illustrations keep their original look.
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
        alt={practice.image.alt}
        width={fullFrame ? 1280 : 640}
        height={fullFrame ? 960 : 480}
        sizes={sizes}
        preload={preload}
        className={`block h-full w-full ${fit} ${hoverZoom}`}
      />
      {practice.attribution.isPlaceholder ? (
        <span className={`absolute ${fullFrame ? "right-2 bottom-2" : "top-2 left-2"}`}>
          <AiVisualLabel />
        </span>
      ) : null}
    </div>
  );
}

/** A designed raster image (WebP) that must be shown whole, never cropped. */
function isFullFrameImage(path: string): boolean {
  return path.toLowerCase().endsWith(".webp");
}
