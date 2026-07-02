import type { Province } from "@/types/province";

const provinceFallbackImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 220'%3E%3Crect width='320' height='220' fill='%23e7f2eb'/%3E%3Cpath d='M43 154 105 89l41 44 31-34 100 92H43z' fill='%23165f43' opacity='.9'/%3E%3Ccircle cx='242' cy='64' r='22' fill='%23f39b32' opacity='.9'/%3E%3Ctext x='160' y='198' text-anchor='middle' font-family='Arial,sans-serif' font-size='24' font-weight='700' fill='%23165f43'%3ERoava%3C/text%3E%3C/svg%3E";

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
        <img src={province.coverImageUrl ?? provinceFallbackImage} alt={province.nameTh} />
        <div className="province-card-body">
          <span className="province-region">{province.region}</span>
          <h2>{province.nameTh}</h2>
          <p>{province.description ?? "ข้อมูลจังหวัดกำลังอยู่ในขั้นตอนจัดเตรียม"}</p>
          <div className="province-card-stats" aria-label="Province content counts">
            <span>{stats.routeCount} เส้นทาง</span>
            <span>{stats.placeCount} สถานที่</span>
          </div>
        </div>
      </article>
    </a>
  );
}
