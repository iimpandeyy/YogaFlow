import { ClosingBand } from "@/components/home/closing-band";
import { ExplorePractices } from "@/components/home/explore-practices";
import { HomeHero } from "@/components/home/home-hero";
import { RoutineShowcase } from "@/components/home/routine-showcase";
import { pageContainer } from "@/components/layout/page-header";

/**
 * Home (SDD §6.1): hero with entry points and library sizes, the three practice areas, the
 * existing Favorites and Routine features, and a closing band. Visual redesign only: every link
 * goes to an existing route, and counts come through the data-access layer.
 */
export default function HomePage() {
  return (
    <div className="bg-[radial-gradient(ellipse_at_top_right,var(--color-sage-50)_0%,transparent_45%)]">
      <HomeHero />
      <div
        className={`${pageContainer} space-y-16 pt-16 pb-6 sm:space-y-20 sm:pt-20 sm:pb-8 lg:space-y-24`}
      >
        <ExplorePractices />
        <RoutineShowcase />
        <ClosingBand />
      </div>
    </div>
  );
}
