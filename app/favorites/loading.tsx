import { FavoritesHero, favoritesContainer } from "@/components/favorites/favorites-hero";
import { LoadingState } from "@/components/states/loading-state";

export default function FavoritesLoading() {
  return (
    <div className="bg-[#fbf8f1]">
      <FavoritesHero count={null} />
      <div className={`${favoritesContainer} py-10 sm:py-12`}>
        <LoadingState label="Loading your Favorites" />
      </div>
    </div>
  );
}
