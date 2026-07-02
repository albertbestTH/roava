import type { Route as RoadTripRoute } from "@/types/route";

export function formatRouteMeta(route: RoadTripRoute) {
  const distance = typeof route.estimatedDistanceKm === "number" ? route.estimatedDistanceKm + " กม." : "กำลังตรวจสอบ";
  return route.durationDays + " วัน " + route.durationNights + " คืน · " + distance;
}

export function formatRouteRating(route: RoadTripRoute) {
  return typeof route.editorialRating === "number" ? route.editorialRating.toFixed(1) : "-";
}

export function formatRouteReviewCount(route: RoadTripRoute) {
  return route.communityReviewCount ?? 120;
}
