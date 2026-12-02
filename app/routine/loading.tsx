import { RoutineIcon } from "@/components/layout/icons";
import { PageHeader, pageContainer } from "@/components/layout/page-header";
import { LoadingState } from "@/components/states/loading-state";

export default function RoutineLoading() {
  return (
    <div>
      <PageHeader
        title="Routine"
        tone="sand"
        icon={<RoutineIcon className="h-6 w-6 sm:h-7 sm:w-7" />}
      />
      <div className={`${pageContainer} py-8 sm:py-12`}>
        <LoadingState label="Loading your Routine" />
      </div>
    </div>
  );
}
