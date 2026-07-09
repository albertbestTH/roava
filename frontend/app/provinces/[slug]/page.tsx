import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PlaceCard } from "@/components/place";
import { ProvinceNotFound, ProvinceTravelSummary } from "@/components/province";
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
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const categoryShortcuts = categories.filter((category) => places.some((place) => place.category === category.id));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <section className="roava-shell route-detail-hero province-detail-hero panel">
          <img src={province.coverImageUrl} alt={province.nameTh} />
          <div className="route-detail-hero-copy">
            <a className="route-back-link" href="/provinces">← จังหวัดทั้งหมด</a>
            <p>{province.region}</p>
            <h1>{province.nameTh}</h1>
            <span>{profile.intro}</span>
            <div className="route-hero-meta">
              <b>{province.nameEn}</b>
              <b>ช่วงน่าไป {profile.bestSeason}</b>
              <b>{stats.routeCount} เส้นทาง</b>
              <b>{stats.placeCount} สถานที่</b>
            </div>
          </div>
        </section>
        <section className="roava-shell province-detail-sections">
          <ProvinceTravelSummary profile={profile} stats={stats} />
          <section className="route-detail-section">
            <div className="route-section-heading"><p>Categories</p><h2>หมวดหมู่ในจังหวัดนี้</h2></div>
            {categoryShortcuts.length > 0 ? (
              <div className="province-category-shortcuts panel">
                {categoryShortcuts.map((category) => (
                  <a key={category.id} href={"/places?category=" + category.id + "&province=" + province.slug}>{category.shortLabelTh ?? category.labelTh}</a>
                ))}
              </div>
            ) : (
              <div className="province-empty-panel panel">ยังไม่มีหมวดหมู่สถานที่สำหรับจังหวัดนี้</div>
            )}
          </section>
          <section className="route-detail-section">
            <div className="route-section-heading"><p>Routes</p><h2>เส้นทางใน {province.nameTh}</h2></div>
            {routes.length > 0 ? (
              <div className="province-route-grid">
                {routes.map((route) => <RouteCard key={route.slug} route={route} />)}
              </div>
            ) : (
              <div className="province-empty-panel panel">ยังไม่มีเส้นทางที่เชื่อมกับจังหวัดนี้</div>
            )}
          </section>
          <section className="route-detail-section">
            <div className="route-section-heading"><p>Places</p><h2>สถานที่ใน {province.nameTh}</h2></div>
            {places.length > 0 ? (
              <div className="province-place-grid">
                {places.map((place) => <PlaceCard key={place.slug} place={place} categoryLabel={categoryById.get(place.category)?.labelTh} />)}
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
