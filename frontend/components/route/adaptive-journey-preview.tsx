import type { CSSProperties } from "react";
import type { GenerateJourneyPlanResult } from "@/types/journey";
import { RouteTimeline } from "./route-timeline";

const panelStyle: CSSProperties = {
  display: "grid",
  gap: 18,
  border: "1px solid var(--line)",
  borderRadius: 20,
  background: "rgba(255,255,255,.96)",
  boxShadow: "0 20px 44px rgba(23,35,31,.10)",
  padding: 22,
};

const headerStyle: CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "start",
  gap: 18,
  flexWrap: "wrap",
};

const eyebrowStyle: CSSProperties = {
  margin: "0 0 8px",
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 900,
};

const titleStyle: CSSProperties = {
  margin: 0,
  color: "var(--slate)",
  fontSize: 26,
  lineHeight: 1.16,
};

const leadStyle: CSSProperties = {
  display: "block",
  maxWidth: 620,
  marginTop: 10,
  color: "var(--muted)",
  fontSize: 14,
  lineHeight: 1.65,
};

const countStyle: CSSProperties = {
  borderRadius: 999,
  background: "#e7f2eb",
  color: "var(--forest)",
  padding: "9px 12px",
  fontSize: 12,
  fontWeight: 900,
};

const warningStyle: CSSProperties = {
  display: "grid",
  gap: 8,
  border: "1px solid rgba(243,155,50,.24)",
  borderRadius: 14,
  background: "#fff8ea",
  color: "#7a5412",
  padding: 14,
  fontSize: 13,
  lineHeight: 1.55,
};

const explanationStyle: CSSProperties = {
  display: "grid",
  gap: 8,
  borderRadius: 14,
  background: "#f8f7f2",
  padding: 14,
};

const explanationTitleStyle: CSSProperties = {
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 900,
};

const explanationListStyle: CSSProperties = {
  display: "grid",
  gap: 6,
  margin: 0,
  paddingLeft: 18,
  color: "var(--muted)",
  fontSize: 13,
  lineHeight: 1.55,
};

function toTravelerWarning(warning: string) {
  return warning
    .replaceAll("anchor", "จุดหลัก")
    .replaceAll("core", "จุดสำคัญ")
    .replaceAll("optional", "จุดเสริม")
    .replaceAll("Journey Template", "เส้นทางต้นแบบ")
    .replaceAll("Journey", "เส้นทาง")
    .replaceAll("Pace", "จังหวะการเดินทาง")
    .replaceAll("balanced", "สมดุล");
}

function toTravelerExplanation(explanation: string) {
  if (explanation.includes("Pace")) {
    return "จัดจำนวนจุดแวะต่อวันให้เหมาะกับจังหวะการเดินทางแบบสมดุล";
  }

  if (explanation.includes("anchor") || explanation.includes("core") || explanation.includes("optional")) {
    return "ให้ความสำคัญกับจุดหลักของเส้นทางก่อน แล้วเติมจุดแวะเสริมเมื่อจำนวนวันเอื้อ";
  }

  if (explanation.includes("Journey Template")) {
    return "รักษาลำดับการเดินทางจากเส้นทางต้นแบบเดิม";
  }

  return toTravelerWarning(explanation);
}

export function AdaptiveJourneyPreview({ result }: { result: GenerateJourneyPlanResult }) {
  const { plan, warnings } = result;
  const travelerWarnings = warnings.map(toTravelerWarning);
  const travelerExplanations = plan.explanations.map(toTravelerExplanation);

  return (
    <section style={panelStyle} aria-live="polite">
      <header style={headerStyle}>
        <div>
          <p style={eyebrowStyle}>แผนแนะนำ</p>
          <h2 style={titleStyle}>แผนการเดินทางที่ Roava แนะนำ</h2>
          <span style={leadStyle}>
            ปรับเส้นทางตามเวลาที่คุณมี แผนนี้จัดกลุ่มจากเส้นทางต้นแบบเดิม และยังนำไปแก้ไขต่อใน Planner ได้เสมอ
          </span>
        </div>
        <span style={countStyle}>{plan.normalizedDays} วัน · {plan.selectedStopCount} จุดแวะ</span>
      </header>
      {warnings.length > 0 ? (
        <div style={warningStyle} role="status">
          {travelerWarnings.map((warning) => <span key={warning}>{warning}</span>)}
        </div>
      ) : null}
      <RouteTimeline plan={plan} />
      {travelerExplanations.length > 0 ? (
        <aside style={explanationStyle}>
          <b style={explanationTitleStyle}>เหตุผลที่ Roava แนะนำ</b>
          <ul style={explanationListStyle}>
            {travelerExplanations.map((explanation, index) => <li key={`${explanation}-${index}`}>{explanation}</li>)}
          </ul>
        </aside>
      ) : null}
    </section>
  );
}
