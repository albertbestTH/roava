import type { Place } from "@/types/place";

export interface PlaceCategoryBadgeProps {
  category: Place["category"];
  label?: string;
}

export function PlaceCategoryBadge({ category, label }: PlaceCategoryBadgeProps) {
  return <small>{label ?? category}</small>;
}
