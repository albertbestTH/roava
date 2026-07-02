import { ReadyToGoChecklist } from "@/components/route/ready-to-go-checklist";
import { RecommendedStops } from "@/components/route/recommended-stops";
import { RouteHero } from "@/components/route/route-hero";
import { RouteItinerary } from "@/components/route/route-itinerary";
import { RouteNotFound } from "@/components/route/route-not-found";
import { RouteStats } from "@/components/route/route-stats";
import type { ResolvedRouteStop, RouteDayWithStops } from "@/components/route/route-detail-types";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getPlaces, getProvinces, getRouteBySlug } from "@/lib/mock-db";
import type { Place } from "@/types/place";
import { roavaStyles } from "../../roava-styles";

type RouteDetailPageProps = {
  params: Promise<{ slug: string }>;
};

function getStopQuery(resolvedStop: ResolvedRouteStop) {
  const place = resolvedStop.place;
  if (typeof place?.latitude === "number" && typeof place.longitude === "number") {
    return place.latitude + "," + place.longitude;
  }
  return place?.nameTh ?? resolvedStop.stop.customName ?? "";
}

function createGoogleMapsUrl(stops: ResolvedRouteStop[]) {
  const mappedStops = stops.filter((resolvedStop) => getStopQuery(resolvedStop));
  if (mappedStops.length === 0) return "https://www.google.com/maps";

  const origin = getStopQuery(mappedStops[0]);
  const destination = getStopQuery(mappedStops[mappedStops.length - 1]);
  const waypoints = mappedStops.slice(1, -1).map(getStopQuery).join("|");
  const params = new URLSearchParams({ api: "1", travelmode: "driving", origin, destination });
  if (waypoints) params.set("waypoints", waypoints);
  return "https://www.google.com/maps/dir/?" + params.toString();
}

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
  const resolvedStops: ResolvedRouteStop[] = [...route.stops]
    .sort((a, b) => a.order - b.order)
    .map((stop) => ({ stop, place: stop.placeId ? placesById.get(stop.placeId) : undefined }));
  const resolvedStopsById = new Map(resolvedStops.map((resolvedStop) => [resolvedStop.stop.id, resolvedStop]));
  const days: RouteDayWithStops[] = route.days.map((day) => ({
    day,
    stops: day.stopIds.map((stopId) => resolvedStopsById.get(stopId)).filter((stop): stop is ResolvedRouteStop => Boolean(stop)),
  }));
  const recommendedStops = uniquePlacesFromStops(resolvedStops).slice(0, 6);
  const googleMapsUrl = createGoogleMapsUrl(resolvedStops);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <RouteHero route={route} provinces={provinces} googleMapsUrl={googleMapsUrl} />
        <section className="roava-shell route-detail-layout">
          <div className="route-detail-main">
            <RouteStats route={route} provinces={provinces} />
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
