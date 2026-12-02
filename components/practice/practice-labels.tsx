import type { BodyFocus, Difficulty, PracticeType } from "@/lib/content";
import { TYPE_ICON, typeTheme } from "./type-theme";

/**
 * Small text labels shared by the practice card and the detail layout (DD-04).
 *
 * Every label carries its meaning in visible text, never color alone (RC-06). Values come from the
 * approved vocabularies in `@/lib/content` (RC-10); raw field names are never rendered.
 */

const badge =
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold leading-5";

export function TypeLabel({ type }: { type: PracticeType }) {
  const Icon = TYPE_ICON[type];
  return (
    <span className={`${badge} ${typeTheme(type).badge}`}>
      <Icon className="h-3.5 w-3.5" />
      {type}
    </span>
  );
}

const DIFFICULTY_STEP: Record<Difficulty, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

/**
 * Difficulty as text plus a decorative three-step level indicator. The text label always carries
 * the meaning; the bars only repeat it.
 */
export function DifficultyLabel({ difficulty }: { difficulty: Difficulty }) {
  const step = DIFFICULTY_STEP[difficulty];
  return (
    <span className={`${badge} border-sand-200 bg-white text-ink`}>
      <span className="sr-only">Difficulty: </span>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 14 12"
        className="h-3 w-3.5 shrink-0 text-sage-700"
      >
        {[0, 1, 2].map((index) => (
          <rect
            key={index}
            x={index * 5}
            y={8 - index * 4}
            width="3.5"
            height={4 + index * 4}
            rx="1"
            fill={index < step ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1"
          />
        ))}
      </svg>
      {difficulty}
    </span>
  );
}

/**
 * Body focus as a visible label followed by small chips. A visually hidden comma separates the
 * chips so the text reads "Body focus: Back, Hips" to assistive technology.
 */
export function BodyFocusList({
  values,
  size = "sm",
}: {
  values: readonly BodyFocus[];
  size?: "sm" | "md";
}) {
  const chip =
    size === "md"
      ? "rounded-full bg-sand-100 px-3 py-1 text-sm font-medium text-ink ring-1 ring-sand-200"
      : "rounded-full bg-sand-100 px-2 py-0.5 text-xs font-medium text-ink ring-1 ring-sand-200";
  return (
    <p
      className={`flex flex-wrap items-center gap-1.5 ${size === "md" ? "text-sm" : "text-xs"} text-muted`}
    >
      <span className="mr-0.5 font-semibold">Body focus:</span>{" "}
      {values.map((value, index) => (
        <span key={value} className="contents">
          <span className={chip}>{value}</span>
          {index < values.length - 1 ? <span className="sr-only">, </span> : null}
        </span>
      ))}
    </p>
  );
}

/** Visible marker for AI-written or not-yet-reviewed text and imagery (RC-11, OQ-02). */
export function PlaceholderLabel() {
  return (
    <span className={`${badge} border-dashed border-amber-800 bg-amber-50 text-amber-950`}>
      Placeholder
    </span>
  );
}
