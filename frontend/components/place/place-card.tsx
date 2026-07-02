import type { Place } from "@/types/place";
import { PlaceCategoryBadge } from "./place-category-badge";

const placeFallbackImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 220'%3E%3Crect width='320' height='220' fill='%23f8f7f2'/%3E%3Ccircle cx='160' cy='96' r='42' fill='%23e7f2eb'/%3E%3Cpath d='M160 58c22 0 40 18 40 40 0 30-40 74-40 74s-40-44-40-74c0-22 18-40 40-40z' fill='%23165f43'/%3E%3Ccircle cx='160' cy='98' r='12' fill='white'/%3E%3Ctext x='160' y='194' text-anchor='middle' font-family='Arial,sans-serif' font-size='24' font-weight='700' fill='%23165f43'%3ERoava%3C/text%3E%3C/svg%3E";

export interface PlaceCardProps {
  place: Place;
  href?: string;
  categoryLabel?: string;
}

export function PlaceCard({ place, href = "/places/" + place.slug, categoryLabel }: PlaceCardProps) {
  return (
    <a className="place-card-link" href={href}>
      <article className="recommended-stop-card">
        <img src={place.coverImageUrl ?? placeFallbackImage} alt={place.nameTh} />
        <div>
          <PlaceCategoryBadge category={place.category} label={categoryLabel} />
          <b>{place.nameTh}</b>
          <p>{place.shortDescription ?? place.roadTripNotes ?? "ข้อมูลสถานที่กำลังอยู่ในขั้นตอนจัดเตรียม"}</p>
        </div>
      </article>
    </a>
  );
}
