import { YogaIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { TYPE_TONE } from "@/components/practice/type-theme";
import { LoadingState } from "@/components/states/loading-state";

/** Shown while the Yoga Library reads practices (RC-09): never a blank page. */
export default function YogaLoading() {
  return (
    <div>
      <PageHeader
        title="Yoga"
        intro="Browse a curated set of yoga poses."
        tone={TYPE_TONE.Yoga}
        icon={<YogaIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        <LoadingState label="Loading Yoga practices" />
      </div>
    </div>
  );
}
