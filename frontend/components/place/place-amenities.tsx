import { PlaceAmenityList } from "./place-amenity-list";

export interface PlaceAmenitiesProps {
  tags: string[];
}

export function PlaceAmenities({ tags }: PlaceAmenitiesProps) {
  if (tags.length === 0) return null;

  return (
    <section className="route-detail-section place-detail-panel panel">
      <div className="route-section-heading"><p>Tags</p><h2>แท็กและจุดเด่น</h2></div>
      <PlaceAmenityList items={tags} />
    </section>
  );
}
