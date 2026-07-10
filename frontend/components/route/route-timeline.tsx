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

const stopRoleStyle: CSSProperties = {
  display: "inline-flex",
  width: "fit-content",
  borderRadius: 999,
  background: "rgba(22,95,67,.09)",
  color: "var(--forest)",
  padding: "5px 8px",
  fontSize: 10,
  fontWeight: 900,
  textTransform: "uppercase",
};

const stopNameStyle: CSSProperties = {
  display: "block",
  marginTop: 5,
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

function getRoleLabel(role: string) {
  if (role === "anchor") return "Anchor";
  if (role === "core") return "Core";
  return "Optional";
}

export function RouteTimeline({ plan }: { plan: JourneyPlan }) {
  return (
    <div style={timelineStyle}>
      {plan.days.map((day) => (
        <article key={day.dayNumber} style={dayCardStyle}>
          <header style={dayHeaderStyle}>
            <div>
              <span style={dayKickerStyle}>Day {day.dayNumber}</span>
              <h3 style={dayTitleStyle}>{day.title}</h3>
            </div>
            <span style={stopCountStyle}>{day.stops.length} จุดแวะ</span>
          </header>
          <ol style={listStyle}>
            {day.stops.map((stop, index) => (
              <li key={stop.id} style={stopStyle}>
                <i style={markerStyle}>{index + 1}</i>
                <div>
                  <span style={stopRoleStyle}>{getRoleLabel(stop.sourceRole)}</span>
                  <b style={stopNameStyle}>{stop.label}</b>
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
