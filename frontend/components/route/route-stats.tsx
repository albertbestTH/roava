import type { Province } from "@/types/province";
import type { Route as RoadTripRoute, RouteProfile } from "@/types/route";
import { formatRouteDistance, formatRouteDriveTime, formatRouteRating, getRouteDifficulty } from "./route-format";

function StatCard({ label, value }: { label: string; value: string }) {
  return <article><span>{label}</span><b>{value}</b></article>;
}

export function RouteStats({ route, routeProfile, provinces }: { route: RoadTripRoute; routeProfile: RouteProfile; provinces: Province[] }) {
  const provinceText = provinces.length > 0 ? provinces.map((province) => province.nameTh).join(" / ") : routeProfile.region;
  const lastVerified = route.verification.lastVerifiedAt ? new Intl.DateTimeFormat("th-TH", { dateStyle: "medium" }).format(new Date(route.verification.lastVerifiedAt)) : "กำลังตรวจสอบ";

  return (
    <section className="route-detail-section route-stats-section">
      <div className="route-stats-grid">
        <StatCard label="จังหวัด" value={provinceText} />
        <StatCard label="ภูมิภาค" value={routeProfile.region} />
        <StatCard label="ระยะเวลาแนะนำ" value={routeProfile.recommendedDurationRange.label} />
        <StatCard label="แกนเส้นทาง" value={routeProfile.coreStops.length > 0 ? `${routeProfile.coreStops.length} จุดหลัก` : "เลือกจุดหลักเองได้"} />
        <StatCard label="จุดแวะเสริม" value={routeProfile.optionalStops.length > 0 ? `${routeProfile.optionalStops.length} จุดที่เลือกเพิ่มได้` : "ปรับเพิ่มได้ใน Planner"} />
        <StatCard label="ช่วงน่าไป" value={routeProfile.bestSeason} />
        <StatCard label="ระยะทาง" value={formatRouteDistance(route)} />
        <StatCard label="เวลาขับโดยประมาณ" value={formatRouteDriveTime(route.estimatedDurationMinutes)} />
        <StatCard label="คะแนน" value={formatRouteRating(route)} />
        <StatCard label="ความยาก" value={getRouteDifficulty(route)} />
      </div>
      <div className="route-summary-panel panel">
        <p>Journey Template</p>
        <h2>{routeProfile.adaptiveSummary}</h2>
        <span>ตรวจล่าสุด {lastVerified} · ข้อมูลจาก {route.verification.sourceLabel ?? "Roava mock data"}</span>
      </div>
    </section>
  );
}
