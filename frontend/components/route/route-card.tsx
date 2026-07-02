import type { Route as RoadTripRoute } from "@/types/route";
import { formatRouteMeta, formatRouteRating, formatRouteReviewCount } from "./route-format";

const routeFallbackImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 220'%3E%3Crect width='320' height='220' fill='%23e7f2eb'/%3E%3Cpath d='M56 142 118 76l40 43 27-29 79 85H56z' fill='%23165f43' opacity='.88'/%3E%3Ctext x='160' y='190' text-anchor='middle' font-family='Arial,sans-serif' font-size='24' font-weight='700' fill='%23165f43'%3ERoava%3C/text%3E%3C/svg%3E";

export function RouteCard({ route, href = "/routes/" + route.slug }: { route: RoadTripRoute; href?: string }) {
  return (
    <a className="route-card-link" href={href}>
      <article className="route-card">
        <img src={route.coverImageUrl ?? routeFallbackImage} alt={route.title} />
        <div>
          <b>{route.title}</b>
          <span>{formatRouteMeta(route)}</span>
          <small>★ {formatRouteRating(route)} ({formatRouteReviewCount(route)})</small>
        </div>
      </article>
    </a>
  );
}
