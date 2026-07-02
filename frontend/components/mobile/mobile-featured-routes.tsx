import type { Route as RoadTripRoute } from "@/types/route";
import { MiniRouteCard } from "@/components/route/mini-route-card";

export function MobileFeaturedRoutes({ routes }: { routes: RoadTripRoute[] }) {
  return (
    <>
      <h3>เส้นทางแนะนำสำหรับคุณ <small>ดูทั้งหมด</small></h3>
      <div className="phone-routes">{routes.slice(0, 2).map((route) => <MiniRouteCard key={route.slug} route={route} />)}</div>
    </>
  );
}
