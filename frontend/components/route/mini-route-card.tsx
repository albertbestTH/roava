import type { Route as RoadTripRoute } from "@/types/route";
import { formatRouteMeta, formatRouteRating, formatRouteReviewCount } from "./route-format";

export function MiniRouteCard({ route }: { route: RoadTripRoute }) {
  return <article className="mini-route"><img src={route.coverImageUrl} alt={route.title} /><b>{route.title}</b><span>{formatRouteMeta(route)}</span><small>★ {formatRouteRating(route)} ({formatRouteReviewCount(route)})</small></article>;
}
