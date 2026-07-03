import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { TripPlanner } from "@/components/planner/trip-planner";
import { getCategories, getPlaces, getProvinces, getRoutes } from "@/lib/mock-db";
import type { PlannerCatalogItem, PlannerProvinceOption } from "@/types/planner";
import { roavaStyles } from "../roava-styles";
import { plannerStyles } from "./planner-styles";

function formatRouteDuration(days: number, nights: number) {
  return days + " วัน " + nights + " คืน";
}

export default function PlannerPage() {
  const routes = getRoutes();
  const places = getPlaces();
  const provinces = getProvinces();
  const categories = getCategories();
  const provinceById = new Map(provinces.map((province) => [province.id, province]));
  const categoryById = new Map(categories.map((category) => [category.id, category]));

  const routeCatalog: PlannerCatalogItem[] = routes.map((route) => {
    const routeProvinces = route.provinceIds.map((provinceId) => provinceById.get(provinceId)).filter(Boolean);

    return {
      entityType: "route",
      entityId: route.id,
      slug: route.slug,
      title: route.title,
      subtitle: formatRouteDuration(route.durationDays, route.durationNights),
      image: route.coverImageUrl,
      sourcePath: "/routes/" + route.slug,
      meta: route.region,
      description: route.summary,
      provinceIds: route.provinceIds,
      provinceNames: routeProvinces.map((province) => province?.nameTh ?? "").filter(Boolean),
      region: route.region,
      durationDays: route.durationDays,
      tags: route.tags,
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

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles + plannerStyles }} />
      <main className="roava-page planner-page">
        <SiteHeader />
        <TripPlanner routeCatalog={routeCatalog} placeCatalog={placeCatalog} provinceOptions={provinceOptions} />
        <SiteFooter />
      </main>
    </>
  );
}