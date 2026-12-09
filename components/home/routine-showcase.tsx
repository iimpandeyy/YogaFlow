import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import { focusRing } from "@/components/layout/focus-ring";
import { ArrowRightIcon, HeartIcon, RoutineIcon, SearchIcon } from "@/components/layout/icons";

/** Only features that exist today (SDD MVP): Favorites, Routine, and Yoga search/filters. */
const CAPABILITIES: readonly {
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
}[] = [
  { href: "/favorites", label: "Save Favorites", Icon: HeartIcon },
  { href: "/routine", label: "Create Routines", Icon: RoutineIcon },
  { href: "/yoga", label: "Search & Filter", Icon: SearchIcon },
];

/** A static example of the existing Routine screen: an ordered list of saved practices. */
const EXAMPLE_ROUTINE: readonly { title: string; type: string; image: string }[] = [
  { title: "Mountain Pose", type: "Yoga", image: "/images/practices/mountain-pose.webp" },
  { title: "Box Breathing", type: "Breathwork", image: "/images/practices/box-breathing.webp" },
  {
    title: "Body Scan Meditation",
    type: "Meditation",
    image: "/images/practices/body-scan-meditation.webp",
  },
];

function RoutinePreview() {
  return (
    <figure className="relative mx-auto w-full max-w-md rounded-[1.75rem] border border-sand-200 bg-white p-4 shadow-lift sm:p-6 lg:mx-0 lg:ml-auto">
      <div className="flex items-center gap-2.5 font-serif text-xl font-semibold text-ink">
        <RoutineIcon className="h-5 w-5 text-sage-700" />
        My Routine
      </div>
      {/* A picture of the feature, not a working list: named once for assistive tech. */}
      <div
        role="img"
        aria-label="Example Routine: 1. Mountain Pose, 2. Box Breathing, 3. Body Scan Meditation"
        className="mt-4 space-y-3"
      >
        {EXAMPLE_ROUTINE.map((item, index) => (
          <div
            key={item.title}
            className="flex items-center gap-3.5 rounded-2xl border border-sand-200 bg-sand-50 p-2.5 pr-4"
          >
            <Image
              src={item.image}
              alt=""
              width={1280}
              height={960}
              sizes="80px"
              className="h-12 w-16 shrink-0 rounded-xl object-cover sm:h-14 sm:w-[4.5rem]"
            />
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-snug break-words text-ink">{item.title}</p>
              <p className="text-sm text-muted">{item.type}</p>
            </div>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-100 text-sm font-semibold text-sage-800">
              {index + 1}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 text-center text-sm text-muted">
        Example. Your Routine shows the practices you add, in order.
      </figcaption>
    </figure>
  );
}

export function RoutineShowcase() {
  return (
    <section
      aria-labelledby="routine-heading"
      className="relative overflow-hidden rounded-[2rem] border border-sand-200 bg-gradient-to-br from-white via-sand-50 to-sage-50 p-6 shadow-card sm:p-10 lg:p-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-gold-300/25 blur-3xl"
      />
      <div className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <h2
            id="routine-heading"
            className="font-serif text-4xl leading-tight font-semibold tracking-tight text-forest-900 sm:text-5xl"
          >
            Build Your Wellness <span className="font-normal text-sage-700 italic">Routine</span>
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            Save the practices you enjoy and organize them into a simple routine.
          </p>
          <p className="mt-2 max-w-lg text-sm text-muted">
            Favorites and your Routine are kept in this browser only.
          </p>
          <ul role="list" className="mt-8 grid max-w-lg grid-cols-3 gap-3">
            {CAPABILITIES.map(({ href, label, Icon }) => (
              <li key={href} className="min-w-0">
                <Link
                  href={href}
                  className={`group flex h-full flex-col items-center gap-2.5 rounded-2xl px-2 py-3 text-center font-semibold text-ink transition-colors duration-200 hover:bg-white/80 ${focusRing}`}
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-sage-700 shadow-card ring-1 ring-sand-200 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:-translate-y-0.5">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span className="text-sm leading-snug sm:text-base">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/routine"
            className={`group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-forest-900 px-7 py-3 font-semibold text-white shadow-card transition-[background-color,box-shadow] duration-200 hover:bg-forest-800 hover:shadow-lift ${focusRing}`}
          >
            View My Routine
            <ArrowRightIcon className="h-4 w-4 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5" />
          </Link>
        </div>
        <RoutinePreview />
      </div>
    </section>
  );
}
