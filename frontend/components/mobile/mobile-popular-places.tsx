import type { Route as RoadTripRoute } from "@/types/route";
import { MiniRouteCard } from "@/components/route/mini-route-card";

export function MobilePopularPlaces({ routes }: { routes: RoadTripRoute[] }) {
  return (
    <>
      <h3>สถานที่ยอดนิยมใกล้คุณ <small>ดูทั้งหมด</small></h3>
      <div className="phone-places">{routes.map((route) => <MiniRouteCard key={route.slug} route={route} />)}</div>
    </>
  );
}
