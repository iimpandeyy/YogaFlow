import type { ReactNode } from "react";

/**
 * Small decorative line icons (Issue #41). Every icon is hidden from assistive technology: the
 * text next to it always carries the meaning, so nothing relies on an icon or color alone.
 */
type IconProps = { className?: string };

function Svg({ className = "h-5 w-5", children }: IconProps & { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
    >
      {children}
    </svg>
  );
}

/** YogaFlow mark: two leaves over a soft circle. Original, non-religious shapes. */
/**
 * YogaFlow lotus mark: five line-drawn petals over a soft base line. Drawn in `currentColor`
 * (the outline) with a sunrise-gold center petal, so it reads on cream and on forest green.
 */
export function LogoMark({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path
        d="M16 6.5c-2.6 3-3.6 6.2-3 9.6.5 2.8 1.6 4.6 3 6 1.4-1.4 2.5-3.2 3-6 .6-3.4-.4-6.6-3-9.6z"
        fill="#DCB46A"
        fillOpacity="0.28"
        stroke="#C99A45"
      />
      <path d="M13.2 21.6c-3-1-5.1-3.2-6-6.6 2.6-.4 4.8.2 6.6 1.6" />
      <path d="M18.8 21.6c3-1 5.1-3.2 6-6.6-2.6-.4-4.8.2-6.6 1.6" />
      <path d="M12.2 22.4c-3.6.2-6.4-.9-8.4-3.4 2-1.3 4.2-1.7 6.6-1.3" />
      <path d="M19.8 22.4c3.6.2 6.4-.9 8.4-3.4-2-1.3-4.2-1.7-6.6-1.3" />
      <path d="M8.5 25.5h15" />
    </svg>
  );
}

/** Yoga: a simple standing figure with open arms. */
export function YogaIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="4.8" r="1.9" />
      <path d="M4.5 10.5 12 9l7.5 1.5M12 9v5.5M12 14.5l-3.5 6M12 14.5l3.5 6" />
    </Svg>
  );
}

/** Breathwork: flowing air lines. */
export function BreathworkIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3 9h11a3 3 0 1 0-3-3" />
      <path d="M3 13h15a3 3 0 1 1-3 3" />
      <path d="M3 17h6" />
    </Svg>
  );
}

/** Meditation: concentric circles for focused attention. */
export function MeditationIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </Svg>
  );
}

export function HeartIcon({ filled = false, ...props }: IconProps & { filled?: boolean }) {
  return (
    <Svg {...props}>
      <path
        fill={filled ? "currentColor" : "none"}
        d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.7 3.9 4.5 7.2 4.5c2 0 3.6 1.1 4.8 2.8 1.2-1.7 2.8-2.8 4.8-2.8 3.3 0 5.6 3.2 4.4 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"
      />
    </Svg>
  );
}

/** Routine: a short ordered list. */
export function RoutineIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 6.5h11M9 12h11M9 17.5h11" />
      <path d="M4 6.5h.01M4 12h.01M4 17.5h.01" strokeWidth={3} />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </Svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </Svg>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v5.5M12 7.6v.01" strokeWidth={2.2} />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function TrashIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12.5h10L18 7M9.5 7V4.5h5V7" />
    </Svg>
  );
}

export function SearchIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m20 20-4.4-4.4" />
    </Svg>
  );
}
