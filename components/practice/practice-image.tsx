import Image from "next/image";
import type { Practice } from "@/lib/content";
import { PlaceholderLabel } from "./practice-labels";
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
 * Alt text comes from the content record. Placeholder imagery is labelled in visible text
 * (RC-11). `next/image` serves `.svg` sources unoptimized.
 */
export function PracticeImage({
  practice,
  sizes,
  preload = false,
  variant = "card",
}: PracticeImageProps) {
  const frame =
    variant === "card" ? "rounded-t-2xl" : "rounded-3xl shadow-card ring-1 ring-black/5";
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden ${typeTheme(practice.type).surface} ${frame}`}
    >
      <Image
        src={practice.image.path}
        alt={practice.image.alt}
        width={640}
        height={480}
        sizes={sizes}
        preload={preload}
        className={`block h-full w-full object-cover ${
          variant === "card"
            ? "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
            : ""
        }`}
      />
      {practice.attribution.isPlaceholder ? (
        <span className="absolute top-3 left-3 rounded-full shadow-sm">
          <PlaceholderLabel />
        </span>
      ) : null}
    </div>
  );
}
