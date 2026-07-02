import type { Place } from "@/types/place";
import { LocationSummary } from "./location-summary";
import { PlaceCategoryBadge } from "./place-category-badge";

export interface PlaceDetailsProps {
  place: Place;
  categoryLabel: string;
  provinceName?: string;
}

export function PlaceDetails({ place, categoryLabel, provinceName }: PlaceDetailsProps) {
  return (
    <section className="route-detail-section place-detail-panel panel">
      <div className="route-section-heading"><p>Place Overview</p><h2>ข้อมูลสถานที่</h2></div>
      {place.shortDescription ? <p className="place-lead">{place.shortDescription}</p> : null}
      {place.roadTripNotes ? <div className="place-note"><b>คำแนะนำสำหรับ Road Trip</b><span>{place.roadTripNotes}</span></div> : null}
      <div className="place-info-grid">
        <article><span>หมวดหมู่</span><b><PlaceCategoryBadge category={place.category} label={categoryLabel} /></b></article>
        <article><span>จังหวัด / พิกัด</span><b><LocationSummary place={place} provinceName={provinceName} /></b></article>
        {place.contactUrl ? <article><span>ลิงก์ติดต่อ</span><b><a href={place.contactUrl} target="_blank" rel="noreferrer">เปิดลิงก์</a></b></article> : null}
      </div>
    </section>
  );
}
