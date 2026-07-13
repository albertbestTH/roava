"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { generateJourneyPlan } from "@/lib/rti/generate-journey-plan";
import type { RouteProfile } from "@/types/route";
import { AdaptiveJourneyPreview } from "./adaptive-journey-preview";

const sectionStyle: CSSProperties = {
  display: "grid",
  gap: 16,
  scrollMarginTop: 96,
};

const introStyle: CSSProperties = {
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

const buttonRowStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 10,
};

const buttonBaseStyle: CSSProperties = {
  display: "grid",
  gap: 3,
  borderWidth: 1,
  borderStyle: "solid",
  borderColor: "var(--line)",
  borderRadius: 999,
  background: "white",
  color: "var(--forest)",
  cursor: "pointer",
  padding: "10px 14px",
  font: "inherit",
  fontSize: 13,
  fontWeight: 900,
};

const recommendedLabelStyle: CSSProperties = {
  fontSize: 10,
  fontWeight: 900,
  opacity: 0.72,
};

const selectedButtonStyle: CSSProperties = {
  ...buttonBaseStyle,
  borderColor: "var(--forest)",
  background: "var(--forest)",
  color: "white",
  boxShadow: "0 14px 30px rgba(22,95,67,.18)",
};

function getDurationChoices(profile: RouteProfile) {
  const minDays = Math.max(1, Math.floor(profile.recommendedDurationRange.minDays));
  const maxDays = Math.max(minDays, Math.floor(profile.recommendedDurationRange.maxDays));
  return Array.from({ length: maxDays - minDays + 1 }, (_, index) => minDays + index);
}

function getInitialDuration(profile: RouteProfile, choices: number[]) {
  const idealDays = profile.recommendedDurationRange.idealDays;
  return typeof idealDays === "number" && choices.includes(idealDays) ? idealDays : choices[0];
}

export function RouteDurationSelector({ routeProfile }: { routeProfile: RouteProfile }) {
  const durationChoices = useMemo(() => getDurationChoices(routeProfile), [routeProfile]);
  const [selectedDays, setSelectedDays] = useState(() => getInitialDuration(routeProfile, durationChoices));
  const idealDays = routeProfile.recommendedDurationRange.idealDays;
  const generatedResult = useMemo(
    () => generateJourneyPlan(routeProfile, { days: selectedDays, pace: "balanced" }),
    [routeProfile, selectedDays],
  );
  const plannerHref = `/planner?route=${encodeURIComponent(generatedResult.plan.templateSlug)}&days=${selectedDays}`;

  return (
    <section className="route-detail-section" id="itinerary" style={sectionStyle}>
      <div style={introStyle}>
        <div>
          <p style={eyebrowStyle}>แผนที่ปรับได้</p>
          <h2 style={titleStyle}>เลือกจำนวนวันเดินทาง</h2>
          <span style={leadStyle}>
            ปรับเส้นทางตามเวลาที่คุณมี Roava จะจัดกลุ่มจุดแวะให้เหมาะกับจำนวนวันที่เลือก โดยยังคงลำดับการเดินทางเดิม
          </span>
        </div>
        <div style={buttonRowStyle} aria-label="เลือกจำนวนวันเดินทาง">
          {durationChoices.map((days) => {
            const isSelected = days === selectedDays;
            const isRecommended = typeof idealDays === "number" && days === idealDays;
            return (
              <button
                aria-label={`${days} วัน${isRecommended ? " แนะนำ" : ""}`}
                aria-pressed={isSelected}
                key={days}
                onClick={() => setSelectedDays(days)}
                style={isSelected ? selectedButtonStyle : buttonBaseStyle}
                type="button"
              >
                <span>{days} วัน</span>
                {isRecommended ? <span style={recommendedLabelStyle}>แนะนำ</span> : null}
              </button>
            );
          })}
        </div>
      </div>
      <AdaptiveJourneyPreview plannerHref={plannerHref} result={generatedResult} />
    </section>
  );
}
