import type { ComponentType } from "react";
import { BreathworkIcon, MeditationIcon, YogaIcon } from "@/components/layout/icons";
import type { PracticeType } from "@/lib/content";

/**
 * One accent per practice type (Issue #41): Yoga → sage, Breathwork → breath (teal),
 * Meditation → calm (lavender). Every screen uses the same components; only the accent differs.
 * Accents are decorative: the type is always also named in text (RC-06, WCAG 1.4.1).
 *
 * Class strings are written out in full so Tailwind can find them.
 */
export type Tone = "sage" | "breath" | "calm" | "sand";

export type ToneClasses = {
  /** Soft page-header band. */
  band: string;
  /** Tinted surface, for example behind an illustration. */
  surface: string;
  /** Badge: tinted background, matching border, text-safe foreground. */
  badge: string;
  /** Round icon holder. */
  iconWrap: string;
  /** Text-safe accent foreground. */
  text: string;
};

export const TONES: Record<Tone, ToneClasses> = {
  sage: {
    band: "bg-gradient-to-br from-sage-100 via-sage-50 to-sand-50",
    surface: "bg-sage-50",
    badge: "border-sage-200 bg-sage-50 text-sage-700",
    iconWrap: "bg-white text-sage-700 ring-1 ring-sage-200",
    text: "text-sage-700",
  },
  breath: {
    band: "bg-gradient-to-br from-breath-100 via-breath-50 to-sand-50",
    surface: "bg-breath-50",
    badge: "border-breath-200 bg-breath-50 text-breath-700",
    iconWrap: "bg-white text-breath-700 ring-1 ring-breath-200",
    text: "text-breath-700",
  },
  calm: {
    band: "bg-gradient-to-br from-calm-100 via-calm-50 to-sand-50",
    surface: "bg-calm-50",
    badge: "border-calm-200 bg-calm-50 text-calm-700",
    iconWrap: "bg-white text-calm-700 ring-1 ring-calm-200",
    text: "text-calm-700",
  },
  sand: {
    band: "bg-gradient-to-br from-sand-200 via-sand-100 to-sand-50",
    surface: "bg-sand-100",
    badge: "border-sand-200 bg-sand-100 text-clay-700",
    iconWrap: "bg-white text-clay-700 ring-1 ring-sand-200",
    text: "text-clay-700",
  },
};

export const TYPE_TONE: Record<PracticeType, Tone> = {
  Yoga: "sage",
  Breathwork: "breath",
  Meditation: "calm",
};

export const TYPE_ICON: Record<PracticeType, ComponentType<{ className?: string }>> = {
  Yoga: YogaIcon,
  Breathwork: BreathworkIcon,
  Meditation: MeditationIcon,
};

export function typeTheme(type: PracticeType): ToneClasses {
  return TONES[TYPE_TONE[type]];
}
