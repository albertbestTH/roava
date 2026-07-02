import type { Route as RoadTripRoute } from "@/types/route";
import { formatRouteMeta, formatRouteRating, formatRouteReviewCount } from "./route-format";

export function RouteCard({ route, href = "/routes/" + route.slug }: { route: RoadTripRoute; href?: string }) {
  return <a className="route-card-link" href={href}><article className="route-card"><img src={route.coverImageUrl} alt={route.title} /><div><b>{route.title}</b><span>{formatRouteMeta(route)}</span><small>★ {formatRouteRating(route)} ({formatRouteReviewCount(route)})</small></div></article></a>;
}
