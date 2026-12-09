import { InfoIcon, LogoMark } from "./icons";
import { WellnessDisclaimerSlot } from "./wellness-disclaimer-slot";

export function SiteFooter() {
  return (
    <footer className="mt-8 bg-forest-950 bg-[linear-gradient(180deg,#142b23_0%,#0d1f19_100%)] text-sand-50">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:gap-10 lg:px-8 lg:py-12">
        <p className="inline-flex shrink-0 items-center gap-2 font-serif text-2xl leading-none font-semibold tracking-tight text-sand-50">
          <LogoMark className="h-9 w-9 text-sage-200" />
          <span>
            Yoga<span className="font-normal text-sage-200 italic">Flow</span>
          </span>
        </p>
        <div className="flex min-w-0 flex-1 gap-3 rounded-2xl border border-white/10 bg-sand-50 p-4 text-sm leading-relaxed text-muted shadow-lift sm:p-5">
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
