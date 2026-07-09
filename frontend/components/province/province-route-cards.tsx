import { ArrowRight, CalendarDays, Flag, ListChecks, MapPin, Route as RouteIcon } from "lucide-react";
import type { CSSProperties } from "react";
import type { ProvinceTravelProfile } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";

const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: 16,
};

const cardStyle: CSSProperties = {
  display: "grid",
  minHeight: 460,
  border: "1px solid rgba(223,229,223,.95)",
  borderRadius: 18,
  background: "rgba(255,255,255,.97)",
  boxShadow: "0 20px 44px rgba(23,35,31,.11)",
  color: "inherit",
  overflow: "hidden",
};

const visualStyle: CSSProperties = {
  position: "relative",
  minHeight: 178,
  background:
    "linear-gradient(135deg, #f8f7f2 0%, #e7f2eb 42%, #b9d8c4 100%)",
  overflow: "hidden",
};

const routeBadgeStyle: CSSProperties = {
  position: "absolute",
  left: 16,
  top: 16,
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
  borderRadius: 999,
  background: "rgba(255,255,255,.86)",
  color: "var(--forest)",
  boxShadow: "0 12px 26px rgba(23,35,31,.12)",
  padding: "8px 11px",
  fontSize: 12,
  fontWeight: 900,
};

const routeLineStyle: CSSProperties = {
  position: "absolute",
  left: 28,
  right: 28,
  top: 94,
  height: 62,
};

const pathStyle: CSSProperties = {
  position: "absolute",
  left: 0,
  right: 0,
  top: 18,
  height: 26,
  borderTop: "4px solid #165f43",
  borderRadius: "50% 50% 0 0",
  transform: "rotate(-3deg)",
  boxShadow: "0 -1px 0 rgba(255,255,255,.8)",
};

const stopStyle: CSSProperties = {
  position: "absolute",
  top: 7,
  display: "grid",
  placeItems: "center",
  width: 28,
  height: 28,
  border: "4px solid #fffefa",
  borderRadius: "50%",
  background: "#165f43",
  color: "white",
  boxShadow: "0 12px 24px rgba(23,35,31,.18)",
};

const routeLabelsStyle: CSSProperties = {
  position: "absolute",
  left: 20,
  right: 20,
  bottom: 16,
  display: "grid",
  gridTemplateColumns: "1fr auto 1fr",
  alignItems: "center",
  gap: 10,
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 900,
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

function getRouteEndpoints(route: RoadTripRoute): { destination: string; start: string } {
  const parts = route.title.split(/[-–—]/).map((part) => part.trim()).filter(Boolean);
  if (parts.length >= 2) {
    return { start: parts[0], destination: parts[parts.length - 1] };
  }

  return { start: "เริ่มทริป", destination: "ปลายทาง" };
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
        const endpoints = getRouteEndpoints(route);

        return (
          <article key={route.slug} style={cardStyle}>
            <div aria-hidden="true" style={visualStyle}>
              <span style={routeBadgeStyle}><RouteIcon size={15} /> เส้นทางขับรถ</span>
              <div style={routeLineStyle}>
                <span style={pathStyle} />
                <span style={{ ...stopStyle, left: 0 }}><MapPin size={13} /></span>
                <span style={{ ...stopStyle, left: "calc(50% - 14px)", background: "#f39b32" }}>2</span>
                <span style={{ ...stopStyle, right: 0 }}><Flag size={13} /></span>
              </div>
              <div style={routeLabelsStyle}>
                <span>{endpoints.start}</span>
                <span>→</span>
                <span style={{ textAlign: "right" }}>{endpoints.destination}</span>
              </div>
            </div>
            <div style={bodyStyle}>
              <div>
                <h3 style={titleStyle}>{route.title}</h3>
                <p style={descriptionStyle}>{getRouteSummary(route)}</p>
              </div>
              <div style={metaGridStyle}>
                <span style={metaItemStyle}><span aria-hidden="true" style={iconStyle}><CalendarDays size={16} /></span>{formatDuration(route)}</span>
                <span style={metaItemStyle}><span aria-hidden="true" style={iconStyle}><MapPin size={16} /></span>{stopCount > 0 ? `${stopCount} จุดแวะ` : "เลือกจุดแวะเองได้"}</span>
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
