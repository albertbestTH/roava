import type { Route as RoadTripRoute } from "@/types/route";
import { RouteCard } from "@/components/route/route-card";

export function FeaturedRoutesPanel({ routes }: { routes: RoadTripRoute[] }) {
  return (
    <div id="routes" className="panel route-list-panel">
      <h3>เส้นทางแนะนำสำหรับคุณ</h3>
      <div className="route-grid">{routes.map((route) => <RouteCard key={route.slug} route={route} />)}</div>
    </div>
  );
}
