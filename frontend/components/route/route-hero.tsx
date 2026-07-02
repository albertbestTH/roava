import type { Province } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";
import { formatRouteDistance, formatRouteDuration, formatRouteRating, getRouteDifficulty } from "./route-format";

export function RouteHero({ route, provinces, googleMapsUrl }: { route: RoadTripRoute; provinces: Province[]; googleMapsUrl: string }) {
  const provinceText = provinces.length > 0 ? provinces.map((province) => province.nameTh).join(" / ") : route.region ?? "ประเทศไทย";

  return (
    <section className="roava-shell route-detail-hero panel">
      <img src={route.coverImageUrl} alt={route.title} />
      <div className="route-detail-hero-copy">
        <a className="route-back-link" href="/routes">← เส้นทางทั้งหมด</a>
        <p>{route.region} · {provinceText}</p>
        <h1>{route.title}</h1>
        <span>{route.subtitle}</span>
        <div className="route-hero-meta">
          <b>{formatRouteDuration(route)}</b>
          <b>{formatRouteDistance(route)}</b>
          <b>★ {formatRouteRating(route)}</b>
          <b>{getRouteDifficulty(route)}</b>
        </div>
        <div className="hero-actions">
          <a className="primary-button" href="#itinerary">เริ่มวางแผนจากเส้นทางนี้</a>
          <a className="secondary-button" href={googleMapsUrl} target="_blank" rel="noreferrer">เปิดใน Google Maps</a>
        </div>
      </div>
    </section>
  );
}
