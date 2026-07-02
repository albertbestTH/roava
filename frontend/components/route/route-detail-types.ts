import type { Place } from "@/types/place";
import type { RouteDay, RouteStop } from "@/types/route";

export interface ResolvedRouteStop {
  stop: RouteStop;
  place?: Place;
}

export interface RouteDayWithStops {
  day: RouteDay;
  stops: ResolvedRouteStop[];
}
