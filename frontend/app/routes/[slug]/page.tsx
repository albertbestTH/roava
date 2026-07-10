import { ReadyToGoChecklist } from "@/components/route/ready-to-go-checklist";
import { RecommendedStops } from "@/components/route/recommended-stops";
import { RouteDurationSelector } from "@/components/route/route-duration-selector";
import { RouteHero } from "@/components/route/route-hero";
import { RouteItinerary } from "@/components/route/route-itinerary";
import { RouteNotFound } from "@/components/route/route-not-found";
import { RouteStats } from "@/components/route/route-stats";
import type { ResolvedRouteStop, RouteDayWithStops } from "@/components/route/route-detail-types";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { buildRouteProfile, getRouteProfileBySlug } from "@/lib/data/route-profiles";
import { getPlaces, getProvinces, getRouteBySlug } from "@/lib/mock-db";
import type { Place } from "@/types/place";
import { roavaStyles } from "../../roava-styles";

type RouteDetailPageProps = {
  params: Promise<{ slug: string }>;
};

function uniquePlacesFromStops(stops: ResolvedRouteStop[]) {
  const seen = new Set<string>();
  const places: Place[] = [];
  for (const resolvedStop of stops) {
    if (!resolvedStop.place || seen.has(resolvedStop.place.id)) continue;
    seen.add(resolvedStop.place.id);
    places.push(resolvedStop.place);
  }
  return places;
}

export default async function RouteDetailPage({ params }: RouteDetailPageProps) {
  const { slug } = await params;
  const route = getRouteBySlug(slug);

  if (!route) {
    return <><style dangerouslySetInnerHTML={{ __html: roavaStyles }} /><main className="roava-page"><SiteHeader /><RouteNotFound /><SiteFooter /></main></>;
  }

  const placesById = new Map(getPlaces().map((place) => [place.id, place]));
  const provinces = getProvinces().filter((province) => route.provinceIds.includes(province.id));
  const provinceSlugs = provinces.map((province) => province.slug);
  const routeProfile = getRouteProfileBySlug(slug) ?? buildRouteProfile(route, { provinceSlugs });
  const resolvedStops: ResolvedRouteStop[] = [...route.stops]
    .sort((a, b) => a.order - b.order)
    .map((stop) => ({ stop, place: stop.placeId ? placesById.get(stop.placeId) : undefined }));
  const resolvedStopsById = new Map(resolvedStops.map((resolvedStop) => [resolvedStop.stop.id, resolvedStop]));
  const days: RouteDayWithStops[] = route.days.map((day) => ({
    day,
    stops: day.stopIds.map((stopId) => resolvedStopsById.get(stopId)).filter((stop): stop is ResolvedRouteStop => Boolean(stop)),
  }));
  const recommendedStops = uniquePlacesFromStops(resolvedStops).slice(0, 6);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <RouteHero route={route} routeProfile={routeProfile} provinces={provinces} />
        <section className="roava-shell route-detail-layout">
          <div className="route-detail-main">
            <RouteStats route={route} routeProfile={routeProfile} provinces={provinces} />
            <RouteDurationSelector routeProfile={routeProfile} />
            <RouteItinerary days={days} />
            <RecommendedStops places={recommendedStops} />
          </div>
          <ReadyToGoChecklist items={route.readyToGoItems} />
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
