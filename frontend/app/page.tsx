import { getCategories, getPlaces, getProvinces, getRoutes } from "@/lib/mock-db";
import { MoreCategoryIcon, getCategoryIcon } from "@/components/category/category-icon";
import {
  DestinationCategoriesSection,
  FeaturedRoadTripsSection,
  FinalDiscoveryCta,
  RegionProvinceSection,
  WeekendTripsSection,
} from "@/components/home/home-discovery-sections";
import type { CategoryDiscoveryGroup, RegionDiscoveryGroup } from "@/components/home/home-discovery-sections";
import { HeroSection } from "@/components/home/hero-section";
import type { CategoryDockItem } from "@/components/home/category-dock";
import { MapPreviewSection } from "@/components/home/map-preview-section";
import { PrototypeOverviewSection } from "@/components/home/prototype-overview-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { PlaceCategoryId } from "@/types/category";
import type { Place } from "@/types/place";
import type { Province } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";
import { homeDiscoveryStyles } from "./home-discovery-styles";
import { roavaStyles } from "./roava-styles";

const categoryData = getCategories();
const allRoutes = getRoutes();
const allPlaces = getPlaces();
const allProvinces = getProvinces();

const categoryShortcuts: CategoryDockItem[] = [
  ...categoryData.slice(0, 6).map((category) => ({
    id: category.id,
    icon: getCategoryIcon(category.iconKey),
    label: category.labelTh,
    subLabel: category.labelEn,
  })),
  { id: "more", icon: MoreCategoryIcon, label: "เพิ่มเติม", subLabel: "More" },
];

const discoveryStats = [
  { label: "เส้นทาง Road Trip", value: String(allRoutes.length), href: "/routes" },
  { label: "สถานที่สำหรับจุดแวะ", value: String(allPlaces.length), href: "/places" },
  { label: "จังหวัดทั่วไทย", value: String(allProvinces.length), href: "/provinces" },
];

function categoryLabel(id: PlaceCategoryId, fallback: string, options?: { short?: boolean }) {
  const category = categoryData.find((item) => item.id === id);
  return (options?.short ? category?.shortLabelTh : undefined) ?? category?.labelTh ?? fallback;
}

function selectBalancedImageRoutes(routes: RoadTripRoute[], limit: number) {
  const groups = new Map<string, RoadTripRoute[]>();

  routes.filter((route) => route.coverImageUrl).forEach((route) => {
    const region = route.region ?? "Road Trip";
    groups.set(region, [...(groups.get(region) ?? []), route]);
  });

  const selected: RoadTripRoute[] = [];
  const selectedIds = new Set<string>();

  while (selected.length < limit) {
    let addedRoute = false;
    for (const group of groups.values()) {
      const nextRoute = group.shift();
      if (!nextRoute || selectedIds.has(nextRoute.id)) continue;
      selected.push(nextRoute);
      selectedIds.add(nextRoute.id);
      addedRoute = true;
      if (selected.length >= limit) break;
    }
    if (!addedRoute) break;
  }

  return selected;
}

function selectWeekendRoutes(routes: RoadTripRoute[], excludedRoutes: RoadTripRoute[], limit: number) {
  const excludedIds = new Set(excludedRoutes.map((route) => route.id));
  const weekendRoutes = routes.filter((route) => (
    !excludedIds.has(route.id) &&
    (route.durationDays <= 2 || route.tags.includes("weekend-trip"))
  ));

  return weekendRoutes.slice(0, limit);
}

function buildRegionGroups(provinces: Province[], routes: RoadTripRoute[], places: Place[]): RegionDiscoveryGroup[] {
  const provinceById = new Map(provinces.map((province) => [province.id, province]));
  const regionMap = new Map<string, RegionDiscoveryGroup & { routeIds: Set<string>; placeIds: Set<string> }>();

  provinces.forEach((province) => {
    const current = regionMap.get(province.region) ?? {
      region: province.region,
      provinces: [],
      routeCount: 0,
      placeCount: 0,
      routeIds: new Set<string>(),
      placeIds: new Set<string>(),
    };
    current.provinces.push(province);
    regionMap.set(province.region, current);
  });

  routes.forEach((route) => {
    route.provinceIds.forEach((provinceId) => {
      const province = provinceById.get(provinceId);
      if (!province) return;
      regionMap.get(province.region)?.routeIds.add(route.id);
    });
  });

  places.forEach((place) => {
    const province = provinceById.get(place.provinceId);
    if (!province) return;
    regionMap.get(province.region)?.placeIds.add(place.id);
  });

  return Array.from(regionMap.values()).map((group) => ({
    region: group.region,
    provinces: group.provinces,
    routeCount: group.routeIds.size,
    placeCount: group.placeIds.size,
  }));
}

function buildCategoryGroups(categories: typeof categoryData, places: Place[]): CategoryDiscoveryGroup[] {
  return categories
    .filter((category) => category.id !== "route")
    .map((category) => ({
      category,
      placeCount: places.filter((place) => place.category === category.id).length,
    }));
}

const mapFilterLabels = [
  "ทั้งหมด",
  categoryLabel("route", "เส้นทาง", { short: true }),
  "สถานที่",
  categoryLabel("cafe", "คาเฟ่"),
  categoryLabel("camping", "ลานกางเต็นท์"),
  categoryLabel("viewpoint", "จุดชมวิว"),
];

const featuredRoutes = selectBalancedImageRoutes(allRoutes, 6);
const weekendRoutes = selectWeekendRoutes(allRoutes, featuredRoutes, 6);
const regionGroups = buildRegionGroups(allProvinces, allRoutes, allPlaces);
const categoryGroups = buildCategoryGroups(categoryData, allPlaces);
const mapPlaces = allPlaces.slice(0, 8);
const mapPreviewRoutes = featuredRoutes.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles + homeDiscoveryStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <HeroSection categoryShortcuts={categoryShortcuts} discoveryStats={discoveryStats} />
        <MapPreviewSection filters={mapFilterLabels} places={mapPlaces} routes={mapPreviewRoutes} />
        <FeaturedRoadTripsSection routes={featuredRoutes} />
        <WeekendTripsSection routes={weekendRoutes} />
        <RegionProvinceSection regions={regionGroups} />
        <DestinationCategoriesSection categories={categoryGroups} />
        <PrototypeOverviewSection />
        <FinalDiscoveryCta routeCount={allRoutes.length} />
        <SiteFooter />
      </main>
    </>
  );
}
