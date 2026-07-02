import type { Place } from "@/types/place";
import { PlaceCategoryBadge } from "./place-category-badge";

export interface PlaceCardProps {
  place: Place;
  href?: string;
  categoryLabel?: string;
}

export function PlaceCard({ place, href = "/places/" + place.slug, categoryLabel }: PlaceCardProps) {
  return (
    <a className="place-card-link" href={href}>
      <article className="recommended-stop-card">
        <img src={place.coverImageUrl} alt={place.nameTh} />
        <div>
          <PlaceCategoryBadge category={place.category} label={categoryLabel} />
          <b>{place.nameTh}</b>
          <p>{place.shortDescription ?? place.roadTripNotes}</p>
        </div>
      </article>
    </a>
  );
}
