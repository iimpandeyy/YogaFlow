import { RoutineHero, routineContainer } from "@/components/routine/routine-hero";
import { LoadingState } from "@/components/states/loading-state";

export default function RoutineLoading() {
  return (
    <div className="bg-[#fbf8f1]">
      <RoutineHero count={null} />
      <div className={`${routineContainer} pt-8 pb-12 sm:pt-10 sm:pb-14`}>
        <LoadingState label="Loading your Routine" />
      </div>
    </div>
  );
}
