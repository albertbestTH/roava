import type { Province } from "@/types/province";

export interface ProvinceStats {
  routeCount: number;
  placeCount: number;
}

export interface ProvinceCardProps {
  province: Province;
  stats: ProvinceStats;
}

export function ProvinceCard({ province, stats }: ProvinceCardProps) {
  return (
    <a className="province-card-link" href={"/provinces/" + province.slug}>
      <article className="province-card">
        <img src={province.coverImageUrl} alt={province.nameTh} />
        <div className="province-card-body">
          <span className="province-region">{province.region}</span>
          <h2>{province.nameTh}</h2>
          <p>{province.description}</p>
          <div className="province-card-stats" aria-label="Province content counts">
            <span>{stats.routeCount} เส้นทาง</span>
            <span>{stats.placeCount} สถานที่</span>
          </div>
        </div>
      </article>
    </a>
  );
}
