import { MeditationIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { TYPE_TONE } from "@/components/practice/type-theme";
import { LoadingState } from "@/components/states/loading-state";

/** Shown while the Meditation Library reads practices (RC-09): never a blank page. */
export default function MeditationLoading() {
  return (
    <div>
      <PageHeader
        title="Meditation"
        intro="Explore beginner-friendly meditation practices for a quiet, focused moment — anytime you need it."
        tone={TYPE_TONE.Meditation}
        icon={<MeditationIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        <LoadingState label="Loading Meditation practices" />
      </div>
    </div>
  );
}
