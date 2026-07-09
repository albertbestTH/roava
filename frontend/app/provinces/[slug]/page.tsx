import type { CSSProperties } from "react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProvinceCategoryCards, ProvinceHero, ProvinceNotFound, ProvincePlaceCards, ProvinceRouteCards, ProvinceTravelSummary } from "@/components/province";
import { getProvinceTravelProfile } from "@/lib/data/province-travel-profiles";
import { getCategories, getPlacesByProvinceSlug, getProvinceBySlug, getProvinceStats, getRoutesByProvinceSlug } from "@/lib/mock-db";
import { roavaStyles } from "../../roava-styles";

interface ProvinceDetailPageProps {
  params: Promise<{ slug: string }>;
}

const provinceSectionsStyle: CSSProperties = {
  display: "grid",
  gap: 54,
  paddingTop: 46,
};

const provinceSectionStyle: CSSProperties = {
  scrollMarginTop: 96,
};

const sectionHeadingStyle: CSSProperties = {
  display: "grid",
  gap: 8,
  marginBottom: 22,
};

const sectionKickerStyle: CSSProperties = {
  margin: 0,
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 950,
  letterSpacing: ".02em",
  textTransform: "uppercase",
};

const sectionTitleStyle: CSSProperties = {
  margin: 0,
  color: "var(--slate)",
  fontSize: "clamp(26px, 3vw, 34px)",
  lineHeight: 1.15,
};

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return (
    <div className="route-section-heading" style={sectionHeadingStyle}>
      <p style={sectionKickerStyle}>{kicker}</p>
      <h2 style={sectionTitleStyle}>{title}</h2>
    </div>
  );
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
        <section className="roava-shell province-detail-sections" style={provinceSectionsStyle}>
          <ProvinceTravelSummary profile={profile} stats={stats} />
          <section className="route-detail-section" style={provinceSectionStyle}>
            <SectionHeading kicker="Categories" title="เลือกหมวดสถานที่ในจังหวัดนี้" />
            {categoryShortcuts.length > 0 ? (
              <ProvinceCategoryCards categories={categoryShortcuts} places={places} provinceSlug={province.slug} />
            ) : (
              <div className="province-empty-panel panel">ยังไม่มีหมวดหมู่สถานที่สำหรับจังหวัดนี้</div>
            )}
          </section>
          <section id="province-routes" className="route-detail-section" style={provinceSectionStyle}>
            <SectionHeading kicker="Routes" title={`เส้นทางแนะนำใน ${province.nameTh}`} />
            <ProvinceRouteCards bestSeason={profile.bestSeason} provinceSlug={province.slug} routes={routes} />
          </section>
          <section id="province-places" className="route-detail-section" style={provinceSectionStyle}>
            <SectionHeading kicker="Places" title={`สถานที่ใน ${province.nameTh}`} />
            <ProvincePlaceCards places={places} province={province} />
          </section>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
