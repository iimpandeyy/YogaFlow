import { InfoIcon, LogoMark } from "./icons";
import { WellnessDisclaimerSlot } from "./wellness-disclaimer-slot";

export function SiteFooter() {
  return (
    <footer className="mt-8 border-t border-sand-200 bg-sand-100">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-start md:gap-10 lg:px-8">
        <p className="inline-flex shrink-0 items-center gap-2.5 font-serif text-xl font-semibold tracking-tight text-ink">
          <LogoMark className="h-8 w-8" />
          YogaFlow
        </p>
        <div className="flex min-w-0 flex-1 gap-3 rounded-2xl border border-sand-200 bg-white/80 p-4 text-sm leading-relaxed text-muted shadow-card sm:p-5">
          <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sage-50 text-sage-700 ring-1 ring-sage-200">
            <InfoIcon className="h-4.5 w-4.5" />
          </span>
          <div className="min-w-0 self-center">
            <WellnessDisclaimerSlot />
          </div>
        </div>
      </div>
    </footer>
  );
}
