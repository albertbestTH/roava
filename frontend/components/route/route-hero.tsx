import type { Province } from "@/types/province";
import type { CSSProperties } from "react";
import type { Route as RoadTripRoute, RouteProfile } from "@/types/route";
import { formatRouteDistance, formatRouteRating, getRouteDifficulty } from "./route-format";

const heroKickerStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 9,
  width: "fit-content",
  borderRadius: 999,
  background: "rgba(255,255,255,.88)",
  boxShadow: "0 12px 28px rgba(23,35,31,.10)",
  color: "var(--forest)",
  padding: "9px 14px",
  fontSize: 13,
  fontWeight: 900,
};

const heroLeadStyle: CSSProperties = {
  maxWidth: 680,
};

const journeyStatsStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(148px, 1fr))",
  gap: 10,
  maxWidth: 680,
  margin: "24px 0 24px",
};

const journeyStatStyle: CSSProperties = {
  border: "1px solid rgba(223,229,223,.9)",
  borderRadius: 16,
  background: "rgba(255,255,255,.9)",
  boxShadow: "0 14px 32px rgba(23,35,31,.09)",
  padding: "14px 15px",
};

const journeyStatLabelStyle: CSSProperties = {
  display: "block",
  color: "var(--muted)",
  fontSize: 11,
  fontWeight: 850,
};

const journeyStatValueStyle: CSSProperties = {
  display: "block",
  marginTop: 6,
  color: "var(--slate)",
  fontSize: 17,
  fontWeight: 950,
  lineHeight: 1.2,
};

export function RouteHero({ route, routeProfile, provinces }: { route: RoadTripRoute; routeProfile: RouteProfile; provinces: Province[] }) {
  const provinceText = provinces.length > 0 ? provinces.map((province) => province.nameTh).join(" / ") : routeProfile.region;
  const secondaryHref = routeProfile.stopCount > 0 ? "#itinerary" : provinces[0] ? `/provinces/${provinces[0].slug}` : "/routes";
  const secondaryLabel = routeProfile.stopCount > 0 ? "ดูจุดแวะของเส้นทาง" : provinces[0] ? "ดูจังหวัดที่เกี่ยวข้อง" : "ดูเส้นทางทั้งหมด";
  const coreStopCount = routeProfile.coreStops.length;
  const optionalStopCount = routeProfile.optionalStops.length;

  return (
    <section className="roava-shell route-detail-hero panel">
      <img src={route.coverImageUrl} alt={route.title} />
      <div className="route-detail-hero-copy">
        <a className="route-back-link" href="/routes">← เส้นทางทั้งหมด</a>
        <p style={heroKickerStyle}>Journey Template · {routeProfile.region} · {provinceText}</p>
        <h1>{routeProfile.title}</h1>
        <span style={heroLeadStyle}>{routeProfile.adaptiveSummary}</span>
        <div style={journeyStatsStyle} aria-label="สรุป Journey Template">
          <article style={journeyStatStyle}>
            <span style={journeyStatLabelStyle}>ระยะเวลาแนะนำ</span>
            <b style={journeyStatValueStyle}>{routeProfile.recommendedDurationRange.label}</b>
          </article>
          <article style={journeyStatStyle}>
            <span style={journeyStatLabelStyle}>ความยืดหยุ่น</span>
            <b style={journeyStatValueStyle}>ปรับตามเวลาที่คุณมี</b>
          </article>
          <article style={journeyStatStyle}>
            <span style={journeyStatLabelStyle}>จุดหลักของเส้นทาง</span>
            <b style={journeyStatValueStyle}>{coreStopCount} จุดหลัก</b>
          </article>
          {optionalStopCount > 0 ? (
            <article style={journeyStatStyle}>
              <span style={journeyStatLabelStyle}>จุดแวะเสริม</span>
              <b style={journeyStatValueStyle}>{optionalStopCount} จุดที่เลือกเพิ่มได้</b>
            </article>
          ) : null}
        </div>
        <div className="route-hero-meta">
          <b>{routeProfile.stopCount} จุดแวะ</b>
          <b>{routeProfile.bestSeason}</b>
          {routeProfile.journeyIntents.map((intent) => <b key={intent}>{intent}</b>)}
          <b>{formatRouteDistance(route)}</b>
          <b>★ {formatRouteRating(route)}</b>
          <b>{getRouteDifficulty(route)}</b>
        </div>
        <div className="hero-actions">
          <a className="primary-button" href={`/planner?route=${routeProfile.slug}`}>วางแผนจากเส้นทางนี้</a>
          <a className="secondary-button" href={secondaryHref}>{secondaryLabel}</a>
        </div>
      </div>
    </section>
  );
}
