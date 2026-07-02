import type { Route as RoadTripRoute } from "@/types/route";

export function formatRouteDistance(route: RoadTripRoute) {
  return typeof route.estimatedDistanceKm === "number" ? route.estimatedDistanceKm + " กม." : "กำลังตรวจสอบ";
}

export function formatRouteDuration(route: RoadTripRoute) {
  return route.durationDays + " วัน " + route.durationNights + " คืน";
}

export function formatRouteMeta(route: RoadTripRoute) {
  return formatRouteDuration(route) + " · " + formatRouteDistance(route);
}

export function formatRouteRating(route: RoadTripRoute) {
  return typeof route.editorialRating === "number" ? route.editorialRating.toFixed(1) : "-";
}

export function formatRouteReviewCount(route: RoadTripRoute) {
  return route.communityReviewCount ?? 120;
}

export function formatRouteDriveTime(minutes?: number) {
  if (typeof minutes !== "number") return "กำลังตรวจสอบ";
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours <= 0) return remainingMinutes + " นาที";
  return remainingMinutes > 0 ? hours + " ชม. " + remainingMinutes + " นาที" : hours + " ชม.";
}

export function getRouteDifficulty(route: RoadTripRoute) {
  const distance = route.estimatedDistanceKm ?? 0;
  const isMountainRoute = route.tags.includes("mountain") || route.tags.includes("scenic-road") || route.tags.includes("fog");
  if (distance >= 350 && isMountainRoute) return "ท้าทาย";
  if (distance >= 180 || isMountainRoute || route.durationDays >= 3) return "ปานกลาง";
  return "ง่าย";
}
