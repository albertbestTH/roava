import { RotateCcw } from "lucide-react";
import { PlaceCategoryBadge, VerificationBadge } from "@/components/place";
import { RouteCard } from "@/components/route/route-card";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Category } from "@/types/category";
import type { Place } from "@/types/place";
import type { Province } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";

export interface FilterOption {
  label: string;
  value: string;
  href: string;
  isActive: boolean;
  count?: number;
}

export interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
}

export interface ExploreResultCounts {
  routes: number;
  places: number;
  provinces: number;
}

export interface ExplorePlaceResult {
  place: Place;
  province?: Province;
  categoryLabel?: string;
}

export interface ExploreProvinceResult {
  province: Province;
  routeCount: number;
  placeCount: number;
}

export function ExploreHero({ counts }: { counts: ExploreResultCounts }) {
  return (
    <section className="roava-shell routes-page-hero explore-hero">
      <p>Explore Roava</p>
      <h1>สำรวจเส้นทาง สถานที่ และจังหวัดในที่เดียว</h1>
      <span>กรองข้อมูลตามภูมิภาค จังหวัด หมวดหมู่สถานที่ และระยะเวลาทริป แล้วแชร์ลิงก์มุมมองที่เลือกไว้ได้ทันที</span>
      <div className="explore-count-strip" aria-label="Explore dataset counts">
        <b>{counts.routes} เส้นทาง</b>
        <b>{counts.places} สถานที่</b>
        <b>{counts.provinces} จังหวัด</b>
      </div>
    </section>
  );
}

export function ExploreFilterPanel({ groups, resetHref }: { groups: FilterGroup[]; resetHref: string }) {
  return (
    <section className="roava-shell explore-filter-section">
      <div className="explore-filter-panel panel">
        <div className="explore-filter-header">
          <div>
            <p>ตัวกรอง</p>
            <h2>เลือกมุมมองการสำรวจ</h2>
          </div>
          <a className="secondary-button" href={resetHref}><RotateCcw size={15} /> ล้างตัวกรอง</a>
        </div>
        <div className="explore-filter-groups">
          {groups.map((group) => (
            <div className="explore-filter-group" key={group.id}>
              <p>{group.label}</p>
              <div className="explore-filter-row">
                {group.options.map((option) => (
                  <a className={option.isActive ? "active" : undefined} href={option.href} key={option.value}>
                    {option.label}
                    {typeof option.count === "number" ? <small>{option.count}</small> : null}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ExploreSummary({ counts }: { counts: ExploreResultCounts }) {
  return (
    <section className="roava-shell explore-summary">
      <article>
        <span>Routes</span>
        <b>{counts.routes}</b>
      </article>
      <article>
        <span>Places</span>
        <b>{counts.places}</b>
      </article>
      <article>
        <span>Provinces</span>
        <b>{counts.provinces}</b>
      </article>
    </section>
  );
}

function ExploreEmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="place-empty-state panel">
      <p>ไม่พบผลลัพธ์</p>
      <h2>{title}</h2>
      <span>{body}</span>
      <a className="primary-button" href="/explore">ล้างตัวกรอง</a>
    </div>
  );
}

function ExplorePlaceCard({ result }: { result: ExplorePlaceResult }) {
  const { place, province, categoryLabel } = result;

  return (
    <a className="explore-result-card" href={"/places/" + place.slug}>
      <div className="explore-result-card-header">
        <PlaceCategoryBadge category={place.category} label={categoryLabel} />
        <VerificationBadge verification={place.verification} />
      </div>
      <h3>{place.nameTh}</h3>
      <p>{place.shortDescription ?? place.roadTripNotes ?? "ข้อมูลสถานที่กำลังอยู่ในขั้นตอนจัดเตรียม"}</p>
      <div className="explore-result-meta">
        {province ? <span>{province.nameTh}</span> : null}
        {place.tags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
      </div>
    </a>
  );
}

function ExploreProvinceCard({ result }: { result: ExploreProvinceResult }) {
  const { province, routeCount, placeCount } = result;

  return (
    <a className="explore-result-card province" href={"/provinces/" + province.slug}>
      <span className="province-region">{province.region}</span>
      <h3>{province.nameTh}</h3>
      <p>{province.description ?? "ข้อมูลจังหวัดกำลังอยู่ในขั้นตอนจัดเตรียม"}</p>
      <div className="explore-result-meta">
        <span>{routeCount} เส้นทาง</span>
        <span>{placeCount} สถานที่</span>
      </div>
    </a>
  );
}

export function ExploreRoutesSection({ routes }: { routes: RoadTripRoute[] }) {
  return (
    <section className="roava-shell section-block explore-results-section">
      <SectionHeading eyebrow="Matching Routes" title={"เส้นทางที่ตรงกับตัวกรอง (" + routes.length + ")"} actionHref="/routes" actionLabel="ดูทุกเส้นทาง" />
      {routes.length > 0 ? (
        <div className="routes-page-grid">
          {routes.map((route) => <RouteCard key={route.id} route={route} />)}
        </div>
      ) : (
        <ExploreEmptyState title="ยังไม่มีเส้นทางที่ตรงกับตัวกรองนี้" body="ลองลดจำนวนตัวกรอง หรือเลือกภูมิภาคและระยะเวลาทริปที่กว้างขึ้น" />
      )}
    </section>
  );
}

export function ExplorePlacesSection({ places }: { places: ExplorePlaceResult[] }) {
  return (
    <section className="roava-shell section-block explore-results-section">
      <SectionHeading eyebrow="Matching Places" title={"สถานที่ที่ตรงกับตัวกรอง (" + places.length + ")"} actionHref="/places" actionLabel="ดูทุกสถานที่" />
      {places.length > 0 ? (
        <div className="explore-result-grid">
          {places.map((result) => <ExplorePlaceCard key={result.place.id} result={result} />)}
        </div>
      ) : (
        <ExploreEmptyState title="ยังไม่มีสถานที่ที่ตรงกับตัวกรองนี้" body="ลองเลือกหมวดหมู่หรือจังหวัดอื่นเพื่อดูจุดแวะที่เกี่ยวข้อง" />
      )}
    </section>
  );
}

export function ExploreProvincesSection({ provinces }: { provinces: ExploreProvinceResult[] }) {
  return (
    <section className="roava-shell section-block explore-results-section">
      <SectionHeading eyebrow="Matching Provinces" title={"จังหวัดที่ตรงกับตัวกรอง (" + provinces.length + ")"} actionHref="/provinces" actionLabel="ดูทุกจังหวัด" />
      {provinces.length > 0 ? (
        <div className="explore-result-grid province">
          {provinces.map((result) => <ExploreProvinceCard key={result.province.id} result={result} />)}
        </div>
      ) : (
        <ExploreEmptyState title="ยังไม่มีจังหวัดที่ตรงกับตัวกรองนี้" body="ลองล้างตัวกรอง หรือเลือกภูมิภาคอื่นเพื่อดูจังหวัดที่เกี่ยวข้อง" />
      )}
    </section>
  );
}
