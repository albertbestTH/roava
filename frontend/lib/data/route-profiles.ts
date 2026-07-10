import { routes } from "@/data/routes";
import type { Route, RouteDay, RouteProfile, RouteProfileDay, RouteProfileDurationRange, RouteProfileStop, RouteStop } from "@/types/route";

const fallbackBestSeason = "ตรวจสอบฤดูกาลและสภาพอากาศก่อนออกเดินทาง";
const fallbackRouteSummary = "เส้นทางนี้เหมาะสำหรับใช้เป็นฐานเริ่มวางแผนทริปในจังหวัดนี้";
const flexibleJourneySummary = "ปรับได้ตามเวลาที่มี เหมาะกับทริปหลายรูปแบบ";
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

function getRecommendedDurationRange(route: Pick<Route, "durationDays">): RouteProfileDurationRange {
  const idealDays = route.durationDays || 1;
  const minDays = Math.max(1, idealDays - 1);
  const maxDays = Math.max(minDays, idealDays + 2);

  return {
    minDays,
    maxDays,
    idealDays,
    label: minDays === maxDays ? `แนะนำ ${idealDays} วัน` : `แนะนำ ${minDays}–${maxDays} วัน`,
  };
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

function getFallbackTemplateStops(route: Route, sequence: [string, string, string]): RouteProfileStop[] {
  return sequence.map((label, index) => ({
    id: `${route.id}-template-stop-${index + 1}`,
    label,
    order: index + 1,
  }));
}

function uniqueStops(stops: RouteProfileStop[]) {
  const seen = new Set<string>();
  return stops.filter((stop) => {
    if (seen.has(stop.id)) return false;
    seen.add(stop.id);
    return true;
  });
}

function getCoreStops(stops: RouteProfileStop[]) {
  if (stops.length <= 3) return stops;
  return uniqueStops([stops[0], stops[Math.floor(stops.length / 2)], stops[stops.length - 1]]);
}

function getAnchorStops(stops: RouteProfileStop[]) {
  if (stops.length <= 1) return stops;
  return uniqueStops([stops[0], stops[stops.length - 1]]);
}

function getJourneyIntents(route: Route) {
  const tags = new Set([...route.tags, ...route.recommendedVehicleTypes]);
  const intents: string[] = [];

  if (tags.has("mountain") || tags.has("fog") || tags.has("scenic-road")) intents.push("ขับชมวิว");
  if (tags.has("coastal") || tags.has("beach")) intents.push("ทะเลและชายฝั่ง");
  if (tags.has("culture") || tags.has("history") || tags.has("temple") || tags.has("heritage")) intents.push("วัฒนธรรมและเมืองเก่า");
  if (tags.has("nature") || tags.has("park") || tags.has("waterfall") || tags.has("forest")) intents.push("ธรรมชาติและอุทยาน");
  if (tags.has("motorcycle")) intents.push("สายขับขี่");
  if (tags.has("family")) intents.push("ครอบครัว");

  return intents.length > 0 ? intents.slice(0, 4) : ["Road Trip", "ปรับได้ตามสไตล์"];
}

export function buildRouteProfile(route: Route, options: { bestSeason?: string; provinceSlugs?: string[] } = {}): RouteProfile {
  const routeStops = getSortedRouteStops(route);
  const provinceSlugs = options.provinceSlugs ?? route.provinceIds.map(provinceIdToSlug);
  const sequence = getRouteSequence(route, routeStops);
  const templateStops = routeStops.length > 0 ? routeStops : getFallbackTemplateStops(route, sequence);
  const coreStops = getCoreStops(templateStops);
  const anchorStops = getAnchorStops(templateStops);
  const coreStopIds = new Set(coreStops.map((stop) => stop.id));
  const anchorStopIds = new Set(anchorStops.map((stop) => stop.id));
  const summary = route.summary ?? route.subtitle ?? fallbackRouteSummary;
  const recommendedDurationRange = getRecommendedDurationRange(route);

  return {
    slug: route.slug,
    title: route.title,
    summary,
    adaptiveSummary: `${summary} ${flexibleJourneySummary}`,
    provinceIds: route.provinceIds,
    provinceSlugs,
    region: route.region ?? "Thailand",
    duration: {
      days: route.durationDays,
      nights: route.durationNights,
      label: formatRouteDurationLabel(route),
    },
    recommendedDurationRange,
    stopCount: routeStops.length || route.days.reduce((total, day) => total + day.stopIds.length, 0),
    bestSeason: options.bestSeason ?? fallbackBestSeason,
    travelStyles: getRouteTravelStyles(route),
    routeStops,
    coreStops,
    optionalStops: templateStops.filter((stop) => !coreStopIds.has(stop.id) && !anchorStopIds.has(stop.id)),
    anchorStops,
    journeyIntents: getJourneyIntents(route),
    timelineDays: getRouteTimelineDays(route, routeStops),
    sequence,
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
