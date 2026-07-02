import type { Province } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";
import { formatRouteDistance, formatRouteDriveTime, formatRouteDuration, formatRouteRating, getRouteDifficulty } from "./route-format";

function StatCard({ label, value }: { label: string; value: string }) {
  return <article><span>{label}</span><b>{value}</b></article>;
}

export function RouteStats({ route, provinces }: { route: RoadTripRoute; provinces: Province[] }) {
  const provinceText = provinces.length > 0 ? provinces.map((province) => province.nameTh).join(" / ") : route.region ?? "ประเทศไทย";
  const lastVerified = route.verification.lastVerifiedAt ? new Intl.DateTimeFormat("th-TH", { dateStyle: "medium" }).format(new Date(route.verification.lastVerifiedAt)) : "กำลังตรวจสอบ";

  return (
    <section className="route-detail-section route-stats-section">
      <div className="route-stats-grid">
        <StatCard label="จังหวัด" value={provinceText} />
        <StatCard label="ระยะเวลา" value={formatRouteDuration(route)} />
        <StatCard label="ระยะทาง" value={formatRouteDistance(route)} />
        <StatCard label="เวลาขับโดยประมาณ" value={formatRouteDriveTime(route.estimatedDurationMinutes)} />
        <StatCard label="คะแนน" value={formatRouteRating(route)} />
        <StatCard label="ความยาก" value={getRouteDifficulty(route)} />
      </div>
      <div className="route-summary-panel panel">
        <p>Route Overview</p>
        <h2>{route.summary}</h2>
        <span>ตรวจล่าสุด {lastVerified} · ข้อมูลจาก {route.verification.sourceLabel ?? "Roava mock data"}</span>
      </div>
    </section>
  );
}
