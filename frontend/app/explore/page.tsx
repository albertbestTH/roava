import {
  ExploreFilterPanel,
  ExploreHero,
  ExplorePlacesSection,
  ExploreProvincesSection,
  ExploreRoutesSection,
  ExploreSummary,
} from "@/components/explore/explore-sections";
import type { FilterGroup, ExplorePlaceResult, ExploreProvinceResult } from "@/components/explore/explore-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getCategories, getPlaces, getProvinceStats, getProvinces, getRoutes } from "@/lib/mock-db";
import type { Category } from "@/types/category";
import type { Place } from "@/types/place";
import type { Province } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";
import { roavaStyles } from "../roava-styles";
import { exploreStyles } from "./explore-styles";

type ExploreSearchParams = {
  region?: string;
  province?: string;
  category?: string;
  duration?: string;
};

type ExplorePageProps = {
  searchParams?: Promise<ExploreSearchParams>;
};

type DurationFilterId = "short" | "standard" | "long";

const durationOptions: Array<{ id: DurationFilterId; label: string }> = [
  { id: "short", label: "1-2 วัน" },
  { id: "standard", label: "3 วัน" },
  { id: "long", label: "4 วันขึ้นไป" },
];

function exploreHref(current: ExploreSearchParams, updates: Partial<Record<keyof ExploreSearchParams, string | undefined>>) {
  const params = new URLSearchParams();
  const nextParams = { ...current, ...updates };

  Object.entries(nextParams).forEach(([key, value]) => {
    if (value) params.set(key, value);
  });

  const query = params.toString();
  return "/explore" + (query ? "?" + query : "");
}

function uniqueValues(values: string[]) {
  return Array.from(new Set(values)).filter(Boolean);
}

function routePlaceIds(route: RoadTripRoute) {
  return route.stops.map((stop) => stop.placeId).filter((placeId): placeId is string => Boolean(placeId));
}

function routeMatchesDuration(route: RoadTripRoute, duration?: string) {
  if (!duration) return true;
  if (duration === "short") return route.durationDays <= 2;
  if (duration === "standard") return route.durationDays === 3;
  if (duration === "long") return route.durationDays >= 4;
  return true;
}

function routeMatchesRegion(route: RoadTripRoute, region: string | undefined, provinceById: Map<string, Province>) {
  if (!region) return true;
  return route.provinceIds.some((provinceId) => provinceById.get(provinceId)?.region === region);
}

function routeMatchesProvince(route: RoadTripRoute, province: Province | undefined) {
  if (!province) return true;
  return route.provinceIds.includes(province.id);
}

function routeMatchesCategory(route: RoadTripRoute, category: Category["id"] | undefined, placeById: Map<string, Place>) {
  if (!category) return true;
  return routePlaceIds(route).some((placeId) => placeById.get(placeId)?.category === category);
}

function placeMatchesDuration(place: Place, duration: string | undefined, routes: RoadTripRoute[]) {
  if (!duration) return true;
  return routes
    .filter((route) => routeMatchesDuration(route, duration))
    .some((route) => routePlaceIds(route).includes(place.id));
}

function provinceMatchesDuration(province: Province, duration: string | undefined, routes: RoadTripRoute[]) {
  if (!duration) return true;
  return routes
    .filter((route) => routeMatchesDuration(route, duration))
    .some((route) => route.provinceIds.includes(province.id));
}

function buildFilterGroups({
  current,
  regions,
  provinces,
  categories,
  routes,
  places,
}: {
  current: ExploreSearchParams;
  regions: string[];
  provinces: Province[];
  categories: Category[];
  routes: RoadTripRoute[];
  places: Place[];
}): FilterGroup[] {
  return [
    {
      id: "region",
      label: "ภูมิภาค",
      options: [
        { label: "ทั้งหมด", value: "all", href: exploreHref(current, { region: undefined }), isActive: !current.region },
        ...regions.map((region) => ({
          label: region,
          value: region,
          href: exploreHref(current, { region }),
          isActive: current.region === region,
          count: provinces.filter((province) => province.region === region).length,
        })),
      ],
    },
    {
      id: "province",
      label: "จังหวัด",
      options: [
        { label: "ทั้งหมด", value: "all", href: exploreHref(current, { province: undefined }), isActive: !current.province },
        ...provinces.map((province) => {
          const stats = getProvinceStats(province.slug);
          return {
            label: province.nameTh,
            value: province.slug,
            href: exploreHref(current, { province: province.slug }),
            isActive: current.province === province.slug,
            count: stats.routeCount + stats.placeCount,
          };
        }),
      ],
    },
    {
      id: "category",
      label: "หมวดหมู่สถานที่",
      options: [
        { label: "ทั้งหมด", value: "all", href: exploreHref(current, { category: undefined }), isActive: !current.category },
        ...categories.map((category) => ({
          label: category.shortLabelTh ?? category.labelTh,
          value: category.id,
          href: exploreHref(current, { category: category.id }),
          isActive: current.category === category.id,
          count: places.filter((place) => place.category === category.id).length,
        })),
      ],
    },
    {
      id: "duration",
      label: "ระยะเวลาทริป",
      options: [
        { label: "ทั้งหมด", value: "all", href: exploreHref(current, { duration: undefined }), isActive: !current.duration },
        ...durationOptions.map((option) => ({
          label: option.label,
          value: option.id,
          href: exploreHref(current, { duration: option.id }),
          isActive: current.duration === option.id,
          count: routes.filter((route) => routeMatchesDuration(route, option.id)).length,
        })),
      ],
    },
  ];
}

export default async function ExplorePage({ searchParams }: ExplorePageProps) {
  const params = (await searchParams) ?? {};
  const routes = getRoutes();
  const places = getPlaces();
  const provinces = getProvinces();
  const categories = getCategories().filter((category) => category.id !== "route");
  const provinceById = new Map(provinces.map((province) => [province.id, province]));
  const provinceBySlug = new Map(provinces.map((province) => [province.slug, province]));
  const placeById = new Map(places.map((place) => [place.id, place]));
  const categoryById = new Map(categories.map((category) => [category.id, category]));

  const selectedRegion = uniqueValues(provinces.map((province) => province.region)).find((region) => region === params.region);
  const selectedProvince = params.province ? provinceBySlug.get(params.province) : undefined;
  const selectedCategory = params.category ? categories.find((category) => category.id === params.category)?.id : undefined;
  const selectedDuration = durationOptions.some((option) => option.id === params.duration) ? params.duration : undefined;
  const currentFilters: ExploreSearchParams = {
    region: selectedRegion,
    province: selectedProvince?.slug,
    category: selectedCategory,
    duration: selectedDuration,
  };

  const filteredRoutes = routes.filter((route) => (
    routeMatchesRegion(route, selectedRegion, provinceById) &&
    routeMatchesProvince(route, selectedProvince) &&
    routeMatchesCategory(route, selectedCategory, placeById) &&
    routeMatchesDuration(route, selectedDuration)
  ));

  const filteredPlaces = places.filter((place) => {
    const province = provinceById.get(place.provinceId);
    const matchesRegion = selectedRegion ? province?.region === selectedRegion : true;
    const matchesProvince = selectedProvince ? place.provinceId === selectedProvince.id : true;
    const matchesCategory = selectedCategory ? place.category === selectedCategory : true;
    const matchesDuration = placeMatchesDuration(place, selectedDuration, filteredRoutes.length > 0 ? filteredRoutes : routes);
    return matchesRegion && matchesProvince && matchesCategory && matchesDuration;
  });

  const filteredProvinces = provinces.filter((province) => {
    const matchesRegion = selectedRegion ? province.region === selectedRegion : true;
    const matchesProvince = selectedProvince ? province.id === selectedProvince.id : true;
    const matchesCategory = selectedCategory ? places.some((place) => place.provinceId === province.id && place.category === selectedCategory) : true;
    const matchesDuration = provinceMatchesDuration(province, selectedDuration, filteredRoutes.length > 0 ? filteredRoutes : routes);
    return matchesRegion && matchesProvince && matchesCategory && matchesDuration;
  });

  const placeResults: ExplorePlaceResult[] = filteredPlaces.map((place) => ({
    place,
    province: provinceById.get(place.provinceId),
    categoryLabel: categoryById.get(place.category)?.labelTh,
  }));

  const provinceResults: ExploreProvinceResult[] = filteredProvinces.map((province) => {
    const stats = getProvinceStats(province.slug);
    return { province, routeCount: stats.routeCount, placeCount: stats.placeCount };
  });

  const filterGroups = buildFilterGroups({
    current: currentFilters,
    regions: uniqueValues(provinces.map((province) => province.region)),
    provinces,
    categories,
    routes,
    places,
  });

  const counts = {
    routes: filteredRoutes.length,
    places: filteredPlaces.length,
    provinces: filteredProvinces.length,
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles + exploreStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <ExploreHero counts={counts} />
        <ExploreFilterPanel groups={filterGroups} resetHref="/explore" />
        <ExploreSummary counts={counts} />
        <ExploreRoutesSection routes={filteredRoutes} />
        <ExplorePlacesSection places={placeResults} />
        <ExploreProvincesSection provinces={provinceResults} />
        <SiteFooter />
      </main>
    </>
  );
}
