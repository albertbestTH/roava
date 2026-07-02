import type { Place } from "@/types/place";

export interface LocationSummaryProps {
  place: Pick<Place, "address" | "latitude" | "longitude">;
  provinceName?: string;
}

export function LocationSummary({ place, provinceName }: LocationSummaryProps) {
  const coordinates = typeof place.latitude === "number" && typeof place.longitude === "number"
    ? place.latitude.toFixed(4) + ", " + place.longitude.toFixed(4)
    : undefined;
  const summary = [provinceName, place.address, coordinates].filter(Boolean).join(" · ");

  if (!summary) return null;
  return <span className="location-summary">{summary}</span>;
}
