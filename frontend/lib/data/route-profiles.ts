import { routes } from "@/data/routes";
import type { Route, RouteDay, RouteProfile, RouteProfileDay, RouteProfileStop, RouteStop } from "@/types/route";

const fallbackBestSeason = "ตรวจสอบฤดูกาลและสภาพอากาศก่อนออกเดินทาง";
const fallbackRouteSummary = "เส้นทางนี้เหมาะสำหรับใช้เป็นฐานเริ่มวางแผนทริปในจังหวัดนี้";
const fallbackMidStop = "จุดแวะระหว่างทาง";
const fallbackStart = "เริ่มทริป";
const fallbackMainStop = "จุดแวะหลัก";
const fallbackDestination = "ปลายทาง";

function provinceIdToSlug(provinceId: string) {
  return provinceId.replace(/^province-/, "");
}

export function formatRouteDurationLabel(route: Pick<Route, "durationDays" | "durationNights">) {
  if (!route.durationDays) return "ปรับระยะเวลาเองได้";
  return route.durationNights > 0 ? `${route.durationDays} วัน ${route.durationNights} คืน` : `${route.durationDays} วัน`;
}

export function getRouteTitleParts(route: Pick<Route, "title">) {
  return route.title.split(/\s*[-–—]\s*/).map((part) => part.trim()).filter(Boolean);
}

function getRouteStopLabel(stop: RouteStop, fallback: string) {
  return stop.customName ?? stop.placeId?.replace(/^place-/, "").replace(/-/g, " ") ?? fallback;
}

function getSortedRouteStops(route: Route): RouteProfileStop[] {
  return [...route.stops]
    .sort((a, b) => a.order - b.order)
    .map((stop, index) => ({
      id: stop.id,
      label: getRouteStopLabel(stop, `จุดแวะ ${index + 1}`),
      order: stop.order,
      dayNumber: stop.dayNumber,
      placeId: stop.placeId,
      note: stop.note,
    }));
}

function getStopsForDay(day: RouteDay, routeStops: RouteProfileStop[]) {
  return day.stopIds
    .map((stopId) => routeStops.find((stop) => stop.id === stopId))
    .filter((stop): stop is RouteProfileStop => Boolean(stop));
}

function getRouteTimelineDays(route: Route, routeStops: RouteProfileStop[]): RouteProfileDay[] {
  return [...route.days]
    .sort((a, b) => a.dayNumber - b.dayNumber)
    .map((day) => ({
      dayNumber: day.dayNumber,
      title: day.title ?? `วันที่ ${day.dayNumber}`,
      summary: day.summary,
      stops: getStopsForDay(day, routeStops),
      estimatedDistanceKm: day.estimatedDistanceKm,
      estimatedDurationMinutes: day.estimatedDurationMinutes,
    }));
}

function getRouteTravelStyles(route: Route) {
  const styles = route.tags.length > 0 ? route.tags : route.recommendedVehicleTypes;
  return styles.slice(0, 3).map((style) => style.replace(/_/g, " "));
}

function getRouteSequence(route: Route, routeStops: RouteProfileStop[]): [string, string, string] {
  const stopLabels = routeStops.map((stop) => stop.label).filter(Boolean);

  if (stopLabels.length >= 3) {
    return [stopLabels[0], stopLabels[Math.floor(stopLabels.length / 2)], stopLabels[stopLabels.length - 1]];
  }

  if (stopLabels.length === 2) {
    return [stopLabels[0], fallbackMidStop, stopLabels[1]];
  }

  const titleParts = getRouteTitleParts(route);
  if (titleParts.length >= 3) {
    return [titleParts[0], titleParts[Math.floor(titleParts.length / 2)], titleParts[titleParts.length - 1]];
  }

  if (titleParts.length === 2) {
    return [titleParts[0], fallbackMidStop, titleParts[1]];
  }

  const dayTitle = route.days.find((day) => day.title)?.title;
  return [fallbackStart, dayTitle ?? fallbackMainStop, fallbackDestination];
}

export function buildRouteProfile(route: Route, options: { bestSeason?: string; provinceSlugs?: string[] } = {}): RouteProfile {
  const routeStops = getSortedRouteStops(route);
  const provinceSlugs = options.provinceSlugs ?? route.provinceIds.map(provinceIdToSlug);

  return {
    slug: route.slug,
    title: route.title,
    summary: route.summary ?? route.subtitle ?? fallbackRouteSummary,
    provinceIds: route.provinceIds,
    provinceSlugs,
    region: route.region ?? "Thailand",
    duration: {
      days: route.durationDays,
      nights: route.durationNights,
      label: formatRouteDurationLabel(route),
    },
    stopCount: routeStops.length || route.days.reduce((total, day) => total + day.stopIds.length, 0),
    bestSeason: options.bestSeason ?? fallbackBestSeason,
    travelStyles: getRouteTravelStyles(route),
    routeStops,
    timelineDays: getRouteTimelineDays(route, routeStops),
    sequence: getRouteSequence(route, routeStops),
    plannerContext: {
      routeSlug: route.slug,
      routeTitle: route.title,
      destinationProvinceSlugs: provinceSlugs,
      suggestedDurationDays: route.durationDays || 1,
    },
  };
}

export const routeProfiles: RouteProfile[] = routes
  .filter((route) => route.isPublished)
  .map((route) => buildRouteProfile(route));

export function getRouteProfiles() {
  return routeProfiles;
}

export function getRouteProfileBySlug(slug: string) {
  return routeProfiles.find((profile) => profile.slug === slug);
}
