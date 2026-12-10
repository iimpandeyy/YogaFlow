import { BreathworkIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { TYPE_TONE } from "@/components/practice/type-theme";
import { LoadingState } from "@/components/states/loading-state";

/** Shown while the Breathwork Library reads practices (RC-09): never a blank page. */
export default function BreathworkLoading() {
  return (
    <div>
      <PageHeader
        title="Breathwork"
        intro="Explore beginner-friendly breathing exercises for a calm, focused moment — anytime you need it."
        tone={TYPE_TONE.Breathwork}
        icon={<BreathworkIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        <LoadingState label="Loading Breathwork practices" />
      </div>
    </div>
  );
}
