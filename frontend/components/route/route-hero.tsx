import type { Province } from "@/types/province";
import type { Route as RoadTripRoute, RouteProfile } from "@/types/route";
import { formatRouteDistance, formatRouteRating, getRouteDifficulty } from "./route-format";

export function RouteHero({ route, routeProfile, provinces }: { route: RoadTripRoute; routeProfile: RouteProfile; provinces: Province[] }) {
  const provinceText = provinces.length > 0 ? provinces.map((province) => province.nameTh).join(" / ") : routeProfile.region;
  const secondaryHref = routeProfile.stopCount > 0 ? "#itinerary" : provinces[0] ? `/provinces/${provinces[0].slug}` : "/routes";
  const secondaryLabel = routeProfile.stopCount > 0 ? "ดูจุดแวะของเส้นทาง" : provinces[0] ? "ดูจังหวัดที่เกี่ยวข้อง" : "ดูเส้นทางทั้งหมด";

  return (
    <section className="roava-shell route-detail-hero panel">
      <img src={route.coverImageUrl} alt={route.title} />
      <div className="route-detail-hero-copy">
        <a className="route-back-link" href="/routes">← เส้นทางทั้งหมด</a>
        <p>{routeProfile.region} · {provinceText}</p>
        <h1>{routeProfile.title}</h1>
        <span>{routeProfile.adaptiveSummary}</span>
        <div className="route-hero-meta">
          <b>{routeProfile.recommendedDurationRange.label}</b>
          <b>ปรับได้ตามเวลาที่มี</b>
          <b>{routeProfile.stopCount} จุดแวะ</b>
          <b>{routeProfile.bestSeason}</b>
          {routeProfile.journeyIntents.map((intent) => <b key={intent}>{intent}</b>)}
          <b>{formatRouteDistance(route)}</b>
          <b>★ {formatRouteRating(route)}</b>
          <b>{getRouteDifficulty(route)}</b>
        </div>
        <div className="hero-actions">
          <a className="primary-button" href={`/planner?route=${routeProfile.slug}`}>วางแผนจากเส้นทางนี้</a>
          <a className="secondary-button" href={secondaryHref}>{secondaryLabel}</a>
        </div>
      </div>
    </section>
  );
}
