import type { Place } from "@/types/place";
import { PlaceCategoryBadge } from "./place-category-badge";

export interface PlaceCardProps {
  place: Place;
}

export function PlaceCard({ place }: PlaceCardProps) {
  return (
    <article className="recommended-stop-card">
      <img src={place.coverImageUrl} alt={place.nameTh} />
      <div>
        <PlaceCategoryBadge category={place.category} />
        <b>{place.nameTh}</b>
        <p>{place.shortDescription ?? place.roadTripNotes}</p>
      </div>
    </article>
  );
}
