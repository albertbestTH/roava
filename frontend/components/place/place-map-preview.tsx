import type { Place } from "@/types/place";

export interface PlaceMapPreviewProps {
  place: Pick<Place, "latitude" | "longitude" | "nameTh">;
  googleMapsUrl: string;
}

export function PlaceMapPreview({ place, googleMapsUrl }: PlaceMapPreviewProps) {
  const hasCoordinates = typeof place.latitude === "number" && typeof place.longitude === "number";
  const coordinateText = hasCoordinates ? place.latitude?.toFixed(5) + ", " + place.longitude?.toFixed(5) : "ยังไม่มีพิกัดใน mock data";

  return (
    <section className="route-detail-section place-map-panel panel">
      <div className="place-map-visual"><i /></div>
      <div className="place-map-copy">
        <p>Map Preview</p>
        <h2>{place.nameTh}</h2>
        <span>{coordinateText}</span>
        <a className="secondary-button" href={googleMapsUrl} target="_blank" rel="noreferrer">เปิดใน Google Maps</a>
      </div>
    </section>
  );
}
