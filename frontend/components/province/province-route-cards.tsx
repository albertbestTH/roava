import { ArrowRight, CalendarDays, ListChecks, MapPinned, Route as RouteIcon } from "lucide-react";
import type { CSSProperties } from "react";
import type { ProvinceTravelProfile } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";

const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: 16,
};

const cardStyle: CSSProperties = {
  display: "grid",
  minHeight: 430,
  border: "1px solid rgba(223,229,223,.95)",
  borderRadius: 18,
  background: "rgba(255,255,255,.96)",
  boxShadow: "0 18px 40px rgba(23,35,31,.10)",
  color: "inherit",
  overflow: "hidden",
};

const visualStyle: CSSProperties = {
  position: "relative",
  minHeight: 150,
  background:
    "radial-gradient(circle at 18% 28%, rgba(243,155,50,.34), transparent 22%), radial-gradient(circle at 74% 26%, rgba(231,242,235,.95), transparent 26%), linear-gradient(135deg, #dfeee4 0%, #b7d6c3 48%, #165f43 100%)",
  overflow: "hidden",
};

const roadStyle: CSSProperties = {
  position: "absolute",
  left: "-8%",
  right: "-8%",
  bottom: 24,
  height: 52,
  borderTop: "2px solid rgba(255,255,255,.80)",
  borderRadius: "50% 50% 0 0",
  transform: "rotate(-4deg)",
  background: "linear-gradient(90deg, rgba(22,95,67,.18), rgba(22,95,67,.62))",
};

const bodyStyle: CSSProperties = {
  display: "grid",
  gap: 14,
  padding: 18,
};

const titleStyle: CSSProperties = {
  margin: 0,
  color: "var(--slate)",
  fontSize: 21,
  lineHeight: 1.25,
};

const descriptionStyle: CSSProperties = {
  margin: 0,
  color: "var(--muted)",
  fontSize: 13,
  lineHeight: 1.65,
};

const metaGridStyle: CSSProperties = {
  display: "grid",
  gap: 9,
};

const metaItemStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "28px 1fr",
  gap: 9,
  alignItems: "center",
  color: "var(--muted)",
  fontSize: 12,
  fontWeight: 850,
};

const iconStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 28,
  height: 28,
  borderRadius: 10,
  background: "#e7f2eb",
  color: "var(--forest)",
};

const chipRowStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
};

const chipStyle: CSSProperties = {
  borderRadius: 999,
  background: "#f8f7f2",
  color: "var(--forest)",
  padding: "8px 10px",
  fontSize: 12,
  fontWeight: 850,
};

const actionRowStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: 10,
  marginTop: "auto",
};

export interface ProvinceRouteCardsProps {
  bestSeason: ProvinceTravelProfile["bestSeason"];
  provinceSlug: string;
  routes: RoadTripRoute[];
}

function formatDuration(route: RoadTripRoute): string {
  if (!route.durationDays) return "ปรับระยะเวลาเองได้";
  return route.durationNights > 0 ? `${route.durationDays} วัน ${route.durationNights} คืน` : `${route.durationDays} วัน`;
}

function getRouteSummary(route: RoadTripRoute): string {
  return route.summary ?? route.subtitle ?? "เส้นทางนี้เหมาะสำหรับใช้เป็นฐานเริ่มวางแผนทริปในจังหวัดนี้";
}

function getRouteStyles(route: RoadTripRoute): string[] {
  const styles = route.tags.length > 0 ? route.tags : route.recommendedVehicleTypes;
  return styles.slice(0, 3).map((style) => style.replace(/_/g, " "));
}

export function ProvinceRouteCards({ bestSeason, provinceSlug, routes }: ProvinceRouteCardsProps) {
  if (routes.length === 0) {
    return <div className="province-empty-panel panel">ยังไม่มีเส้นทางที่เชื่อมกับจังหวัดนี้</div>;
  }

  return (
    <div style={gridStyle}>
      {routes.map((route) => {
        const styles = getRouteStyles(route);
        const stopCount = route.stops.length || route.days.reduce((total, day) => total + day.stopIds.length, 0);

        return (
          <article key={route.slug} style={cardStyle}>
            <div aria-hidden="true" style={visualStyle}>
              <span style={roadStyle} />
            </div>
            <div style={bodyStyle}>
              <div>
                <h3 style={titleStyle}>{route.title}</h3>
                <p style={descriptionStyle}>{getRouteSummary(route)}</p>
              </div>
              <div style={metaGridStyle}>
                <span style={metaItemStyle}><span aria-hidden="true" style={iconStyle}><CalendarDays size={16} /></span>{formatDuration(route)}</span>
                <span style={metaItemStyle}><span aria-hidden="true" style={iconStyle}><MapPinned size={16} /></span>{stopCount > 0 ? `${stopCount} จุดแวะ` : "เลือกจุดแวะเองได้"}</span>
                <span style={metaItemStyle}><span aria-hidden="true" style={iconStyle}><RouteIcon size={16} /></span>ช่วงน่าไป: {bestSeason}</span>
              </div>
              <div style={chipRowStyle}>
                {(styles.length > 0 ? styles : ["Road Trip"]).map((style) => (
                  <span key={style} style={chipStyle}>{style}</span>
                ))}
              </div>
              <div style={actionRowStyle}>
                <a className="primary-button" href={`/routes/${route.slug}`}>ดูเส้นทาง <ArrowRight size={16} /></a>
                <a className="secondary-button" href={`/planner?destination=${provinceSlug}`}><ListChecks size={16} /> เริ่มวางแผน</a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
