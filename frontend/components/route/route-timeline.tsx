import type { CSSProperties } from "react";
import type { JourneyPlan } from "@/types/journey";

const timelineStyle: CSSProperties = {
  display: "grid",
  gap: 14,
};

const dayCardStyle: CSSProperties = {
  border: "1px solid var(--line)",
  borderRadius: 16,
  background: "white",
  boxShadow: "0 16px 34px rgba(23,35,31,.08)",
  padding: 18,
};

const dayHeaderStyle: CSSProperties = {
  display: "flex",
  alignItems: "start",
  justifyContent: "space-between",
  gap: 16,
  marginBottom: 14,
};

const dayKickerStyle: CSSProperties = {
  display: "block",
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 900,
};

const dayTitleStyle: CSSProperties = {
  margin: "4px 0 0",
  color: "var(--slate)",
  fontSize: 21,
  lineHeight: 1.2,
};

const stopCountStyle: CSSProperties = {
  borderRadius: 999,
  background: "#e7f2eb",
  color: "var(--forest)",
  padding: "7px 10px",
  fontSize: 12,
  fontWeight: 900,
  whiteSpace: "nowrap",
};

const listStyle: CSSProperties = {
  display: "grid",
  gap: 10,
  listStyle: "none",
  margin: 0,
  padding: 0,
};

const stopStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "32px minmax(0, 1fr)",
  gap: 12,
  alignItems: "start",
  borderRadius: 14,
  background: "#f8f7f2",
  padding: 13,
};

const markerColumnStyle: CSSProperties = {
  display: "grid",
  justifyItems: "center",
  gap: 6,
};

const markerStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 28,
  height: 28,
  borderRadius: "50%",
  background: "var(--forest)",
  color: "white",
  fontSize: 11,
  fontStyle: "normal",
  fontWeight: 950,
};

const connectorStyle: CSSProperties = {
  width: 2,
  minHeight: 24,
  borderRadius: 999,
  background: "rgba(22,95,67,.18)",
};

const stopNameStyle: CSSProperties = {
  display: "block",
  color: "var(--slate)",
  fontSize: 15,
  fontWeight: 900,
  lineHeight: 1.35,
};

const noteStyle: CSSProperties = {
  margin: "10px 0 0",
  color: "var(--muted)",
  fontSize: 12,
  lineHeight: 1.55,
};

const travelerStopRoleStyle: CSSProperties = {
  display: "inline-flex",
  width: "fit-content",
  marginTop: 7,
  borderRadius: 999,
  background: "rgba(22,95,67,.09)",
  color: "var(--forest)",
  padding: "5px 8px",
  fontSize: 10,
  fontWeight: 900,
};

function getTravelerStopLabel(index: number, totalStops: number) {
  if (index === 0) return "เริ่มต้น";
  if (index === totalStops - 1) return "ปลายทาง";
  return "จุดแวะ";
}

function getTravelerDayTitle(dayNumber: number, title: string) {
  return title.trim() === `วันที่ ${dayNumber}` ? "จุดแวะของวันนี้" : title;
}

export function RouteTimeline({ plan }: { plan: JourneyPlan }) {
  return (
    <div style={timelineStyle}>
      {plan.days.map((day) => (
        <article key={day.dayNumber} style={dayCardStyle}>
          <header style={dayHeaderStyle}>
            <div>
              <span style={dayKickerStyle}>วันที่ {day.dayNumber}</span>
              <h3 style={dayTitleStyle}>{getTravelerDayTitle(day.dayNumber, day.title)}</h3>
            </div>
            <span style={stopCountStyle}>{day.stops.length} จุดแวะ</span>
          </header>
          <ol style={listStyle}>
            {day.stops.map((stop, index) => (
              <li key={stop.id} style={stopStyle}>
                <div style={markerColumnStyle} aria-hidden="true">
                  <i style={markerStyle}>{index + 1}</i>
                  {index < day.stops.length - 1 ? <span style={connectorStyle} /> : null}
                </div>
                <div>
                  <b style={stopNameStyle}>{stop.label}</b>
                  <span style={travelerStopRoleStyle}>{getTravelerStopLabel(index, day.stops.length)}</span>
                  {stop.note ? <p style={noteStyle}>{stop.note}</p> : null}
                </div>
              </li>
            ))}
          </ol>
          {day.notes.length > 0 ? <p style={noteStyle}>{day.notes.join(" ")}</p> : null}
        </article>
      ))}
    </div>
  );
}
