import type { Route as RoadTripRoute } from "@/types/route";
import { formatRouteMeta, formatRouteRating, formatRouteReviewCount } from "./route-format";

export function RouteCard({ route }: { route: RoadTripRoute }) {
  return <article className="route-card"><img src={route.coverImageUrl} alt={route.title} /><div><b>{route.title}</b><span>{formatRouteMeta(route)}</span><small>★ {formatRouteRating(route)} ({formatRouteReviewCount(route)})</small></div></article>;
}
