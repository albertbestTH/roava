import { getCategories, getPlaces, getProvinces, getRoutes } from "@/lib/mock-db";
import { HomeDiscoverySections } from "@/components/home/home-discovery-sections";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { homeDiscoveryStyles } from "./home-discovery-styles";
import { roavaStyles } from "./roava-styles";

export default function HomePage() {
  const routes = getRoutes();
  const places = getPlaces();
  const provinces = getProvinces();
  const categories = getCategories();

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles + homeDiscoveryStyles }} />
      <main className="roava-page tx2-home-page">
        <SiteHeader />
        <HomeDiscoverySections routes={routes} places={places} provinces={provinces} categories={categories} />
        <SiteFooter />
      </main>
    </>
  );
}
