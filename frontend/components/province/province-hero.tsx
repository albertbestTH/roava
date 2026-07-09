import { ArrowRight, CalendarDays, MapPinned, Route } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { Province, ProvinceTravelProfile } from "@/types/province";
import type { ProvinceStats } from "./province-card";

const provinceFallbackImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 720'%3E%3Crect width='1200' height='720' fill='%23eef5ef'/%3E%3Cpath d='M0 500 210 310l160 110 150-190 210 210 120-120 350 260v140H0z' fill='%23165f43' opacity='.88'/%3E%3Ccircle cx='930' cy='170' r='74' fill='%23f39b32' opacity='.88'/%3E%3Ctext x='80' y='130' font-family='Arial,sans-serif' font-size='72' font-weight='700' fill='%23165f43'%3ERoava%3C/text%3E%3C/svg%3E";

const heroStyle: CSSProperties = {
  minHeight: 560,
  isolation: "isolate",
};

const heroOverlayStyle: CSSProperties = {
  position: "absolute",
  inset: 0,
  zIndex: 0,
  background:
    "linear-gradient(90deg, rgba(251,250,247,.98) 0%, rgba(251,250,247,.88) 42%, rgba(22,95,67,.18) 72%, rgba(22,95,67,.10) 100%)",
};

const heroCopyStyle: CSSProperties = {
  padding: "54px 60px 50px",
  maxWidth: 820,
};

const regionBadgeStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  width: "fit-content",
  border: "1px solid rgba(22,95,67,.18)",
  borderRadius: 999,
  background: "rgba(255,255,255,.84)",
  boxShadow: "0 14px 34px rgba(23,35,31,.10)",
  color: "var(--forest)",
  padding: "9px 14px",
  fontSize: 13,
  fontWeight: 900,
};

const styleChipWrapStyle: CSSProperties = {
  margin: "22px 0 24px",
};

const statsGridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
  gap: 12,
  margin: "0 0 24px",
  maxWidth: 720,
};

const statCardStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "38px 1fr",
  gap: 12,
  alignItems: "center",
  border: "1px solid rgba(223,229,223,.92)",
  borderRadius: 16,
  background: "rgba(255,255,255,.88)",
  boxShadow: "0 16px 38px rgba(23,35,31,.10)",
  padding: 16,
  backdropFilter: "blur(10px)",
};

const statIconStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 38,
  height: 38,
  borderRadius: 12,
  background: "#e7f2eb",
  color: "var(--forest)",
};

const statLabelStyle: CSSProperties = {
  display: "block",
  color: "var(--muted)",
  fontSize: 12,
  fontWeight: 850,
};

const statValueStyle: CSSProperties = {
  display: "block",
  marginTop: 5,
  color: "var(--slate)",
  fontSize: 19,
  fontWeight: 950,
  lineHeight: 1.15,
};

export interface ProvinceHeroProps {
  province: Province;
  profile: ProvinceTravelProfile;
  stats: ProvinceStats;
  hasPlaces: boolean;
  hasRoutes: boolean;
}

interface ProvinceHeroStatProps {
  icon: ReactNode;
  label: string;
  value: string;
}

function ProvinceHeroStat({ icon, label, value }: ProvinceHeroStatProps) {
  return (
    <article style={statCardStyle}>
      <span aria-hidden="true" style={statIconStyle}>{icon}</span>
      <span>
        <span style={statLabelStyle}>{label}</span>
        <b style={statValueStyle}>{value}</b>
      </span>
    </article>
  );
}

export function ProvinceHero({ province, profile, stats, hasPlaces, hasRoutes }: ProvinceHeroProps) {
  const secondaryHref = hasRoutes ? "#province-routes" : hasPlaces ? "#province-places" : "/explore";
  const secondaryLabel = hasRoutes ? "ดูเส้นทาง" : hasPlaces ? "ดูสถานที่" : "สำรวจเพิ่มเติม";

  return (
    <section className="roava-shell route-detail-hero province-detail-hero panel" style={heroStyle}>
      <img src={province.coverImageUrl ?? provinceFallbackImage} alt={province.nameTh} />
      <div style={heroOverlayStyle} />
      <div className="route-detail-hero-copy" style={heroCopyStyle}>
        <a className="route-back-link" href="/provinces">← จังหวัดทั้งหมด</a>
        <p style={regionBadgeStyle}><MapPinned size={15} /> {province.region}</p>
        <h1>{province.nameTh}</h1>
        <span>{profile.intro}</span>
        <div className="route-hero-meta" style={styleChipWrapStyle} aria-label="สไตล์การเที่ยว">
          {profile.travelStyles.map((style) => (
            <b key={style}>{style}</b>
          ))}
        </div>
        <div style={statsGridStyle} aria-label="สรุปจังหวัด">
          <ProvinceHeroStat icon={<CalendarDays size={19} />} label="ช่วงน่าไป" value={profile.bestSeason} />
          <ProvinceHeroStat icon={<Route size={19} />} label="เส้นทางพร้อมสำรวจ" value={`${stats.routeCount} เส้นทาง`} />
          <ProvinceHeroStat icon={<MapPinned size={19} />} label="สถานที่แนะนำ" value={`${stats.placeCount} สถานที่`} />
        </div>
        <div className="hero-actions">
          <a className="primary-button" href={`/planner?destination=${province.slug}`}>
            วางแผนทริป <ArrowRight size={16} />
          </a>
          <a className="secondary-button" href={secondaryHref}>{secondaryLabel}</a>
        </div>
      </div>
    </section>
  );
}
