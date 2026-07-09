import { ArrowRight, Compass, ListChecks, Route } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { ProvinceTravelProfile } from "@/types/province";
import type { ProvinceStats } from "./province-card";

export interface ProvinceTravelSummaryProps {
  profile: ProvinceTravelProfile;
  stats: ProvinceStats;
}

const sectionStyle: CSSProperties = {
  padding: 32,
};

const introStyle: CSSProperties = {
  display: "grid",
  gap: 12,
  marginBottom: 28,
};

const kickerStyle: CSSProperties = {
  margin: 0,
  color: "var(--forest)",
  fontSize: 13,
  fontWeight: 900,
};

const titleStyle: CSSProperties = {
  margin: 0,
  color: "var(--slate)",
  fontSize: 30,
  lineHeight: 1.16,
};

const descriptionStyle: CSSProperties = {
  maxWidth: 760,
  margin: 0,
  color: "var(--muted)",
  fontSize: 15,
  lineHeight: 1.75,
};

const stepsStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
  gap: 16,
};

const stepCardStyle: CSSProperties = {
  display: "grid",
  gap: 14,
  border: "1px solid rgba(223,229,223,.95)",
  borderRadius: 16,
  background: "linear-gradient(180deg, rgba(255,255,255,.96), rgba(248,247,242,.92))",
  boxShadow: "0 16px 34px rgba(23,35,31,.08)",
  padding: 20,
};

const iconStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 42,
  height: 42,
  borderRadius: 14,
  background: "#e7f2eb",
  color: "var(--forest)",
};

const stepLabelStyle: CSSProperties = {
  display: "block",
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 900,
};

const stepTitleStyle: CSSProperties = {
  display: "block",
  color: "var(--slate)",
  fontSize: 18,
  lineHeight: 1.25,
};

const stepBodyStyle: CSSProperties = {
  margin: 0,
  color: "var(--muted)",
  fontSize: 13,
  lineHeight: 1.6,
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
  padding: "8px 11px",
  fontSize: 12,
  fontWeight: 850,
};

interface PlanningStepProps {
  body: string;
  children?: ReactNode;
  icon: ReactNode;
  label: string;
  title: string;
}

function PlanningStep({ body, children, icon, label, title }: PlanningStepProps) {
  return (
    <article style={stepCardStyle}>
      <span aria-hidden="true" style={iconStyle}>{icon}</span>
      <div>
        <span style={stepLabelStyle}>{label}</span>
        <b style={stepTitleStyle}>{title}</b>
      </div>
      <p style={stepBodyStyle}>{body}</p>
      {children}
    </article>
  );
}

export function ProvinceTravelSummary({ profile, stats }: ProvinceTravelSummaryProps) {
  return (
    <section className="route-detail-section route-summary-panel panel" style={sectionStyle}>
      <div style={introStyle}>
        <p style={kickerStyle}>Trip Planning</p>
        <h2 style={titleStyle}>เริ่มวางแผนเที่ยวจังหวัดนี้</h2>
        <p style={descriptionStyle}>
          ใช้ข้อมูลจังหวัดนี้เป็นจุดเริ่มต้น เลือกสไตล์ที่ใช่ ดูเส้นทางและสถานที่ที่มีใน Roava แล้วส่งต่อเข้า Planner เมื่อพร้อมจัดทริปจริง
        </p>
      </div>

      <div style={stepsStyle}>
        <PlanningStep
          body={`ช่วงน่าไป: ${profile.bestSeason}`}
          icon={<Compass size={20} />}
          label="ขั้นที่ 1"
          title="เลือกสไตล์ทริป"
        >
          <div style={chipRowStyle}>
            {profile.travelStyles.map((style) => (
              <span key={style} style={chipStyle}>{style}</span>
            ))}
          </div>
        </PlanningStep>

        <PlanningStep
          body={`มี ${stats.routeCount} เส้นทาง และ ${stats.placeCount} สถานที่ให้ใช้เป็นวัตถุดิบในการจัดทริป`}
          icon={<Route size={20} />}
          label="ขั้นที่ 2"
          title="ดูเส้นทางแนะนำ"
        >
          <a className="secondary-button" href="#province-routes">ดูเส้นทาง</a>
        </PlanningStep>

        <PlanningStep
          body="เปิด Planner พร้อมบริบทจังหวัดนี้ แล้วค่อยปรับวันเดินทางและลำดับสถานที่ด้วยตัวเอง"
          icon={<ListChecks size={20} />}
          label="ขั้นที่ 3"
          title="ส่งต่อเข้า Planner"
        >
          <a className="primary-button" href={`/planner?destination=${profile.slug}`}>
            วางแผนทริป <ArrowRight size={16} />
          </a>
        </PlanningStep>
      </div>
    </section>
  );
}
