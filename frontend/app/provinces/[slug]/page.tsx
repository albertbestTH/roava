import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PlaceCard } from "@/components/place";
import { getProvinceCategoryLabel, ProvinceCategoryCards, ProvinceHero, ProvinceNotFound, ProvinceTravelSummary } from "@/components/province";
import { RouteCard } from "@/components/route/route-card";
import { getProvinceTravelProfile } from "@/lib/data/province-travel-profiles";
import { getCategories, getPlacesByProvinceSlug, getProvinceBySlug, getProvinceStats, getRoutesByProvinceSlug } from "@/lib/mock-db";
import { roavaStyles } from "../../roava-styles";

interface ProvinceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProvinceDetailPage({ params }: ProvinceDetailPageProps) {
  const { slug } = await params;
  const province = getProvinceBySlug(slug);

  if (!province) {
    return <><style dangerouslySetInnerHTML={{ __html: roavaStyles }} /><main className="roava-page"><SiteHeader /><ProvinceNotFound /><SiteFooter /></main></>;
  }

  const routes = getRoutesByProvinceSlug(province.slug);
  const places = getPlacesByProvinceSlug(province.slug);
  const stats = getProvinceStats(province.slug);
  const profile = getProvinceTravelProfile(province);
  const categories = getCategories().filter((category) => category.id !== "route");
  const categoryShortcuts = categories.filter((category) => places.some((place) => place.category === category.id));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <ProvinceHero province={province} profile={profile} stats={stats} hasPlaces={places.length > 0} hasRoutes={routes.length > 0} />
        <section className="roava-shell province-detail-sections">
          <ProvinceTravelSummary profile={profile} stats={stats} />
          <section className="route-detail-section">
            <div className="route-section-heading"><p>Categories</p><h2>เลือกหมวดสถานที่ในจังหวัดนี้</h2></div>
            {categoryShortcuts.length > 0 ? (
              <ProvinceCategoryCards categories={categoryShortcuts} places={places} provinceSlug={province.slug} />
            ) : (
              <div className="province-empty-panel panel">ยังไม่มีหมวดหมู่สถานที่สำหรับจังหวัดนี้</div>
            )}
          </section>
          <section id="province-routes" className="route-detail-section">
            <div className="route-section-heading"><p>Routes</p><h2>เส้นทางใน {province.nameTh}</h2></div>
            {routes.length > 0 ? (
              <div className="province-route-grid">
                {routes.map((route) => <RouteCard key={route.slug} route={route} />)}
              </div>
            ) : (
              <div className="province-empty-panel panel">ยังไม่มีเส้นทางที่เชื่อมกับจังหวัดนี้</div>
            )}
          </section>
          <section id="province-places" className="route-detail-section">
            <div className="route-section-heading"><p>Places</p><h2>สถานที่ใน {province.nameTh}</h2></div>
            {places.length > 0 ? (
              <div className="province-place-grid">
                {places.map((place) => <PlaceCard key={place.slug} place={place} categoryLabel={getProvinceCategoryLabel(place.category)} />)}
              </div>
            ) : (
              <div className="province-empty-panel panel">ยังไม่มีสถานที่ที่เชื่อมกับจังหวัดนี้</div>
            )}
          </section>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
