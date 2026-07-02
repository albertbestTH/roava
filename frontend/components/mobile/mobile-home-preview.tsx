import type { Route as RoadTripRoute } from "@/types/route";
import { MobileBottomNavigation } from "./mobile-bottom-navigation";
import { MobileCategoryShortcuts } from "./mobile-category-shortcuts";
import { MobileFeaturedRoutes } from "./mobile-featured-routes";
import { MobileHeader } from "./mobile-header";
import { MobilePopularPlaces } from "./mobile-popular-places";
import type { MobileCategoryItem } from "./mobile-types";

export function MobileHomePreview({ categories, routes }: { categories: MobileCategoryItem[]; routes: RoadTripRoute[] }) {
  return (
    <section className="phone">
      <MobileHeader />
      <h2>สวัสดี, นักเดินทาง! 👋</h2>
      <p>วันนี้จะไปไหนกันดี?</p>
      <MobileCategoryShortcuts categories={categories} />
      <MobileFeaturedRoutes routes={routes} />
      <MobilePopularPlaces routes={routes} />
      <MobileBottomNavigation />
    </section>
  );
}
