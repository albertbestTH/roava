import { PlaceTag } from "./place-tag";

export interface PlaceAmenityListProps {
  items: string[];
  limit?: number;
}

export function PlaceAmenityList({ items, limit }: PlaceAmenityListProps) {
  const visibleItems = typeof limit === "number" ? items.slice(0, limit) : items;
  if (visibleItems.length === 0) return null;

  return <div className="place-amenity-list">{visibleItems.map((item) => <PlaceTag key={item} label={item} />)}</div>;
}
