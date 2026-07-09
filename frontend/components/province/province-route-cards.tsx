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
  minHeight: 188,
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
  background: "rgba(255,255,255,.88)",
  color: "var(--forest)",
  boxShadow: "0 12px 26px rgba(23,35,31,.12)",
  padding: "8px 11px",
  fontSize: 12,
  fontWeight: 900,
};

const timelineWrapStyle: CSSProperties = {
  position: "absolute",
  left: 22,
  right: 22,
  top: 72,
  display: "grid",
  gap: 14,
};

const timelineLineStyle: CSSProperties = {
  position: "relative",
  display: "grid",
  gridTemplateColumns: "repeat(3, 1fr)",
  alignItems: "center",
  minHeight: 46,
};

const connectorStyle: CSSProperties = {
  position: "absolute",
  left: 20,
  right: 20,
  top: 21,
  height: 4,
  borderRadius: 999,
  background: "linear-gradient(90deg, #165f43 0%, #f39b32 50%, #165f43 100%)",
  boxShadow: "0 8px 18px rgba(22,95,67,.18)",
};

const dotWrapStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  display: "grid",
  justifyItems: "center",
};

const dotStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 42,
  height: 42,
  border: "5px solid #fffefa",
  borderRadius: "50%",
  background: "#165f43",
  color: "white",
  boxShadow: "0 14px 26px rgba(23,35,31,.18)",
};

const middleDotStyle: CSSProperties = {
  ...dotStyle,
  background: "#f39b32",
};

const timelineLabelsStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: 10,
};

const timelineLabelStyle: CSSProperties = {
  display: "grid",
  gap: 4,
  minWidth: 0,
  color: "var(--forest)",
};

const timelineKickerStyle: CSSProperties = {
  color: "rgba(22,95,67,.72)",
  fontSize: 10,
  fontWeight: 900,
  textTransform: "uppercase",
};

const timelineNameStyle: CSSProperties = {
  overflow: "hidden",
  color: "var(--slate)",
  fontSize: 12,
  fontWeight: 950,
  lineHeight: 1.25,
  textOverflow: "ellipsis",
  whiteSpace: "nowrap",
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

function getRouteTitleParts(route: RoadTripRoute): string[] {
  return route.title.split(/[-–—]/).map((part) => part.trim()).filter(Boolean);
}

function getRouteSequence(route: RoadTripRoute): [string, string, string] {
  const customStops = route.stops
    .sort((a, b) => a.order - b.order)
    .map((stop) => stop.customName)
    .filter((name): name is string => Boolean(name));

  if (customStops.length >= 3) {
    return [customStops[0], customStops[Math.floor(customStops.length / 2)], customStops[customStops.length - 1]];
  }

  if (customStops.length === 2) {
    return [customStops[0], "จุดแวะระหว่างทาง", customStops[1]];
  }

  const titleParts = getRouteTitleParts(route);
  if (titleParts.length >= 3) {
    return [titleParts[0], titleParts[Math.floor(titleParts.length / 2)], titleParts[titleParts.length - 1]];
  }

  if (titleParts.length === 2) {
    return [titleParts[0], "จุดแวะระหว่างทาง", titleParts[1]];
  }

  const dayTitle = route.days.find((day) => day.title)?.title;
  return ["เริ่มทริป", dayTitle ?? "จุดแวะหลัก", "ปลายทาง"];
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
        const [startLabel, stopLabel, destinationLabel] = getRouteSequence(route);

        return (
          <article className="province-polish-card" key={route.slug} style={cardStyle}>
            <div aria-hidden="true" className="province-polish-visual" style={visualStyle}>
              <span style={routeBadgeStyle}><RouteIcon size={15} /> เส้นทางขับรถ</span>
              <div style={timelineWrapStyle}>
                <div style={timelineLineStyle}>
                  <span style={connectorStyle} />
                  <span style={dotWrapStyle}><span style={dotStyle}><MapPin size={15} /></span></span>
                  <span style={dotWrapStyle}><span style={middleDotStyle}>2</span></span>
                  <span style={dotWrapStyle}><span style={dotStyle}><Flag size={15} /></span></span>
                </div>
                <div style={timelineLabelsStyle}>
                  <span style={timelineLabelStyle}><small style={timelineKickerStyle}>Start</small><b style={timelineNameStyle}>{startLabel}</b></span>
                  <span style={{ ...timelineLabelStyle, textAlign: "center" }}><small style={timelineKickerStyle}>Stop</small><b style={timelineNameStyle}>{stopLabel}</b></span>
                  <span style={{ ...timelineLabelStyle, textAlign: "right" }}><small style={timelineKickerStyle}>Destination</small><b style={timelineNameStyle}>{destinationLabel}</b></span>
                </div>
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
