import type { ProvinceTravelProfile } from "@/types/province";
import type { ProvinceStats } from "./province-card";

export interface ProvinceTravelSummaryProps {
  profile: ProvinceTravelProfile;
  stats: ProvinceStats;
}

export function ProvinceTravelSummary({ profile, stats }: ProvinceTravelSummaryProps) {
  return (
    <section className="route-detail-section route-summary-panel panel">
      <p>Province Guide</p>
      <h2>{profile.intro}</h2>
      <span>ช่วงน่าไป: {profile.bestSeason}</span>
      <div className="route-stats-grid">
        <article>
          <span>เส้นทางในจังหวัด</span>
          <b>{stats.routeCount} เส้นทาง</b>
        </article>
        <article>
          <span>สถานที่ในจังหวัด</span>
          <b>{stats.placeCount} สถานที่</b>
        </article>
        <article>
          <span>สไตล์ทริปเด่น</span>
          <b>{profile.travelStyles.slice(0, 2).join(" / ")}</b>
        </article>
      </div>
      <div className="route-hero-meta">
        {profile.travelStyles.map((style) => (
          <b key={style}>{style}</b>
        ))}
      </div>
      <a className="primary-button" href={`/planner?destination=${profile.slug}`}>
        เริ่มวางแผนจากจังหวัดนี้
      </a>
    </section>
  );
}
