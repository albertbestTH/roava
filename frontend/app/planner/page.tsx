import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { TripPlanner } from "@/components/planner/trip-planner";
import { getRouteProfileBySlug } from "@/lib/data/route-profiles";
import { getCategories, getPlaces, getProvinces, getRoutes } from "@/lib/mock-db";
import { generateJourneyPlan } from "@/lib/rti/generate-journey-plan";
import type { JourneyPlan } from "@/types/journey";
import type { PlannerCatalogItem, PlannerProvinceOption, PlannerRouteImportDay, PlannerRouteImportPlan, PlannerRouteImportStop } from "@/types/planner";
import type { RouteProfile } from "@/types/route";
import { roavaStyles } from "../roava-styles";
import { plannerStyles } from "./planner-styles";

function formatRouteDuration(days: number, nights: number) {
  return days + " วัน " + nights + " คืน";
}

function isRouteImportStop(stop: PlannerRouteImportStop | null): stop is PlannerRouteImportStop {
  return Boolean(stop);
}

interface PlannerPageProps {
  searchParams?: Promise<{
    destination?: string | string[];
    route?: string | string[];
    days?: string | string[];
  }>;
}

function getFirstSearchParam(value?: string | string[]) {
  return Array.isArray(value) ? value[0] : value;
}

function normalizeJourneyDays(value: string | undefined, profile: RouteProfile) {
  const parsedDays = Number(value);
  if (Number.isFinite(parsedDays) && parsedDays > 0) return Math.floor(parsedDays);

  return profile.recommendedDurationRange.idealDays
    ?? profile.recommendedDurationRange.minDays
    ?? 1;
}

function buildJourneyImportPlan(
  profile: RouteProfile,
  plan: JourneyPlan,
  routeItem: PlannerCatalogItem,
  placesById: Map<string, ReturnType<typeof getPlaces>[number]>,
  provincesById: Map<string, ReturnType<typeof getProvinces>[number]>,
  categoriesById: Map<string, ReturnType<typeof getCategories>[number]>,
): PlannerRouteImportPlan {
  return {
    routeItem: {
      entityType: routeItem.entityType,
      entityId: routeItem.entityId,
      slug: routeItem.slug,
      title: routeItem.title,
      subtitle: routeItem.subtitle,
      image: routeItem.image,
      sourcePath: routeItem.sourcePath,
    },
    routeTitle: profile.title,
    routeSubtitle: profile.adaptiveSummary,
    durationDays: plan.normalizedDays,
    days: plan.days.map((day) => ({
      dayNumber: day.dayNumber,
      title: day.title,
      summary: day.notes.join(" ") || undefined,
      stops: day.stops.flatMap((stop, index): PlannerRouteImportStop[] => {
        if (!stop.placeId) return [];
        const place = placesById.get(stop.placeId);
        if (!place) return [];
        const province = provincesById.get(place.provinceId);
        const category = categoriesById.get(place.category);

        return [{
          entityType: "place",
          entityId: place.id,
          slug: place.slug,
          title: place.nameTh,
          subtitle: [category?.labelTh, province?.nameTh].filter(Boolean).join(" / "),
          image: place.coverImageUrl,
          sourcePath: "/places/" + place.slug,
          stopId: stop.id,
          dayNumber: day.dayNumber,
          order: index + 1,
          note: stop.note,
        }];
      }),
    })),
  };
}

export default async function PlannerPage({ searchParams }: PlannerPageProps) {
  const resolvedSearchParams = await searchParams;
  const initialDestinationSlug = getFirstSearchParam(resolvedSearchParams?.destination);
  const routeSlug = getFirstSearchParam(resolvedSearchParams?.route);
  const daysParam = getFirstSearchParam(resolvedSearchParams?.days);
  const routes = getRoutes();
  const places = getPlaces();
  const provinces = getProvinces();
  const categories = getCategories();
  const provinceById = new Map(provinces.map((province) => [province.id, province]));
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const placeById = new Map(places.map((place) => [place.id, place]));

  const routeCatalog: PlannerCatalogItem[] = routes.map((route) => {
    const routeProvinces = route.provinceIds.map((provinceId) => provinceById.get(provinceId)).filter(Boolean);
    const routeItem = {
      entityType: "route" as const,
      entityId: route.id,
      slug: route.slug,
      title: route.title,
      subtitle: formatRouteDuration(route.durationDays, route.durationNights),
      image: route.coverImageUrl,
      sourcePath: "/routes/" + route.slug,
    };
    const stopById = new Map(route.stops.map((stop) => [stop.id, stop]));
    const importDays: PlannerRouteImportDay[] = route.days.map((day) => ({
      dayNumber: day.dayNumber,
      title: day.title,
      summary: day.summary,
      estimatedDistanceKm: day.estimatedDistanceKm,
      estimatedDurationMinutes: day.estimatedDurationMinutes,
      stops: day.stopIds
        .map((stopId): PlannerRouteImportStop | null => {
          const routeStop = stopById.get(stopId);
          if (!routeStop?.placeId) return null;

          const place = placeById.get(routeStop.placeId);
          if (!place) return null;

          const province = provinceById.get(place.provinceId);
          const category = categoryById.get(place.category);

          return {
            entityType: "place" as const,
            entityId: place.id,
            slug: place.slug,
            title: place.nameTh,
            subtitle: [category?.labelTh, province?.nameTh].filter(Boolean).join(" / "),
            image: place.coverImageUrl,
            sourcePath: "/places/" + place.slug,
            stopId: routeStop.id,
            dayNumber: day.dayNumber,
            order: routeStop.order,
            estimatedArrivalTime: routeStop.estimatedArrivalTime,
            note: routeStop.note,
          };
        })
        .filter(isRouteImportStop),
    }));

    return {
      ...routeItem,
      meta: route.region,
      description: route.summary,
      provinceIds: route.provinceIds,
      provinceNames: routeProvinces.map((province) => province?.nameTh ?? "").filter(Boolean),
      region: route.region,
      durationDays: route.durationDays,
      tags: route.tags,
      importPlan: {
        routeItem,
        routeTitle: route.title,
        routeSubtitle: route.subtitle,
        durationDays: route.durationDays,
        days: importDays,
      },
    };
  });

  const placeCatalog: PlannerCatalogItem[] = places.map((place) => {
    const province = provinceById.get(place.provinceId);
    const category = categoryById.get(place.category);

    return {
      entityType: "place",
      entityId: place.id,
      slug: place.slug,
      title: place.nameTh,
      subtitle: [category?.labelTh, province?.nameTh].filter(Boolean).join(" / "),
      image: place.coverImageUrl,
      sourcePath: "/places/" + place.slug,
      meta: province?.nameTh,
      description: place.shortDescription ?? place.roadTripNotes,
      provinceIds: [place.provinceId],
      provinceNames: province ? [province.nameTh] : [],
      region: province?.region,
      tags: place.tags,
    };
  });

  const provinceOptions: PlannerProvinceOption[] = provinces
    .map((province) => ({
      id: province.id,
      slug: province.slug,
      name: province.nameTh,
      region: province.region,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "th"));

  const journeyProfile = routeSlug ? getRouteProfileBySlug(routeSlug) : undefined;
  const journeyRouteItem = journeyProfile
    ? routeCatalog.find((route) => route.slug === journeyProfile.slug)
    : undefined;
  const journeyImportPlan = journeyProfile && journeyRouteItem
    ? buildJourneyImportPlan(
        journeyProfile,
        generateJourneyPlan(journeyProfile, {
          days: normalizeJourneyDays(daysParam, journeyProfile),
          pace: "balanced",
        }).plan,
        journeyRouteItem,
        placeById,
        provinceById,
        categoryById,
      )
    : undefined;
  const journeyDestinationSlug = journeyProfile?.plannerContext.destinationProvinceSlugs[0];

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles + plannerStyles }} />
      <main className="roava-page planner-page">
        <SiteHeader />
        <TripPlanner
          routeCatalog={routeCatalog}
          placeCatalog={placeCatalog}
          provinceOptions={provinceOptions}
          initialDestinationSlug={initialDestinationSlug ?? journeyDestinationSlug}
          initialJourneyImportPlan={journeyImportPlan}
        />
        <SiteFooter />
      </main>
    </>
  );
}
