import type { Place } from "@/types/place";
import { AddToTripButton } from "@/components/planner/add-to-trip-button";
import { LocationSummary } from "./location-summary";
import { PlaceStatusBadge } from "./place-status-badge";

export interface PlaceHeroProps {
  place: Place;
  categoryLabel: string;
  provinceName?: string;
  googleMapsUrl: string;
}

export function PlaceHero({ place, categoryLabel, provinceName, googleMapsUrl }: PlaceHeroProps) {
  return (
    <section className="roava-shell route-detail-hero place-detail-hero panel">
      <img src={place.coverImageUrl} alt={place.nameTh} />
      <div className="route-detail-hero-copy">
        <a className="route-back-link" href="/places">← สถานที่ทั้งหมด</a>
        <p>{categoryLabel} · {provinceName ?? "ประเทศไทย"}</p>
        <h1>{place.nameTh}</h1>
        {place.nameEn ? <span>{place.nameEn}</span> : null}
        <div className="route-hero-meta">
          <b>{categoryLabel}</b>
          <b><PlaceStatusBadge place={place} /></b>
          <b><LocationSummary place={place} provinceName={provinceName} /></b>
        </div>
        <div className="hero-actions">
          <AddToTripButton
            item={{
              entityType: "place",
              entityId: place.id,
              slug: place.slug,
              title: place.nameTh,
              subtitle: [categoryLabel, provinceName].filter(Boolean).join(" / "),
              image: place.coverImageUrl,
              sourcePath: "/places/" + place.slug,
            }}
          />
          <a className="secondary-button" href={googleMapsUrl} target="_blank" rel="noreferrer">เปิดใน Google Maps</a>
        </div>
      </div>
    </section>
  );
}
