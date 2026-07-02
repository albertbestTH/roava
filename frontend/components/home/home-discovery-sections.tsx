import { ArrowRight, Compass, Map, MapPin, Route as RouteIcon, Search } from "lucide-react";
import { getCategoryIcon } from "@/components/category/category-icon";
import { RouteCard } from "@/components/route/route-card";
import { formatRouteDistance, formatRouteDuration, getRouteDifficulty } from "@/components/route/route-format";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Category } from "@/types/category";
import type { Place } from "@/types/place";
import type { Province } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";

export interface RegionDiscoveryGroup {
  region: string;
  provinces: Province[];
  routeCount: number;
  placeCount: number;
}

export interface CategoryDiscoveryGroup {
  category: Category;
  placeCount: number;
}

interface FeaturedRoadTripsSectionProps {
  routes: RoadTripRoute[];
}

interface WeekendTripsSectionProps {
  routes: RoadTripRoute[];
}

interface RegionProvinceSectionProps {
  regions: RegionDiscoveryGroup[];
}

interface DestinationCategoriesSectionProps {
  categories: CategoryDiscoveryGroup[];
}

interface FinalDiscoveryCtaProps {
  routeCount: number;
}

function HomeEmptyState({ title, body, href, actionLabel }: { title: string; body: string; href: string; actionLabel: string }) {
  return (
    <div className="home-empty-state panel">
      <p>{title}</p>
      <span>{body}</span>
      <a className="secondary-button" href={href}>{actionLabel}</a>
    </div>
  );
}

function WeekendRouteCard({ route }: { route: RoadTripRoute }) {
  return (
    <a className="weekend-route-card" href={"/routes/" + route.slug}>
      <span>{route.region ?? "Road Trip"}</span>
      <h3>{route.title}</h3>
      <p>{route.summary ?? route.subtitle ?? "เส้นทางสั้นสำหรับออกทริปช่วงสุดสัปดาห์"}</p>
      <div className="weekend-route-meta">
        <b>{formatRouteDuration(route)}</b>
        <b>{formatRouteDistance(route)}</b>
        <b>{getRouteDifficulty(route)}</b>
      </div>
    </a>
  );
}

export function FeaturedRoadTripsSection({ routes }: FeaturedRoadTripsSectionProps) {
  return (
    <section className="roava-shell section-block">
      <SectionHeading
        eyebrow="Featured Road Trips"
        title="เส้นทางเด่นจากหลายภูมิภาค"
        actionHref="/routes"
        actionLabel="ดูเส้นทางทั้งหมด"
      />
      {routes.length > 0 ? (
        <div className="home-featured-grid">
          {routes.map((route) => <RouteCard key={route.id} route={route} />)}
        </div>
      ) : (
        <HomeEmptyState
          title="ยังไม่มีเส้นทางเด่น"
          body="เมื่อมีเส้นทางที่พร้อมแสดงผล ระบบจะแสดงรายการแนะนำในส่วนนี้"
          href="/routes"
          actionLabel="ไปหน้าเส้นทาง"
        />
      )}
    </section>
  );
}

export function WeekendTripsSection({ routes }: WeekendTripsSectionProps) {
  return (
    <section className="roava-shell section-block">
      <SectionHeading
        eyebrow="Weekend Inspiration"
        title="ไอเดียทริปสั้นสำหรับวันหยุด"
        actionHref="/routes"
        actionLabel="สำรวจเพิ่มเติม"
      />
      {routes.length > 0 ? (
        <div className="weekend-route-grid">
          {routes.map((route) => <WeekendRouteCard key={route.id} route={route} />)}
        </div>
      ) : (
        <HomeEmptyState
          title="ยังไม่มีทริปสั้น"
          body="ข้อมูลเส้นทางระยะสั้นจะแสดงที่นี่เมื่อพร้อมใช้งาน"
          href="/routes"
          actionLabel="ดูเส้นทางทั้งหมด"
        />
      )}
    </section>
  );
}

export function RegionProvinceSection({ regions }: RegionProvinceSectionProps) {
  return (
    <section className="roava-shell section-block">
      <SectionHeading
        eyebrow="Thailand Discovery"
        title="สำรวจประเทศไทยตามภูมิภาคและจังหวัด"
        actionHref="/provinces"
        actionLabel="ดูทุกจังหวัด"
      />
      {regions.length > 0 ? (
        <div className="home-region-grid">
          {regions.map((region) => (
            <article className="home-region-card" key={region.region}>
              <header>
                <span>{region.region}</span>
                <b>{region.routeCount} เส้นทาง · {region.placeCount} สถานที่</b>
              </header>
              <div className="home-province-links">
                {region.provinces.slice(0, 7).map((province) => (
                  <a key={province.id} href={"/provinces/" + province.slug}>{province.nameTh}</a>
                ))}
              </div>
              <a className="home-region-action" href="/provinces">
                ดูจังหวัดทั้งหมด <ArrowRight size={15} />
              </a>
            </article>
          ))}
        </div>
      ) : (
        <HomeEmptyState
          title="ยังไม่มีข้อมูลจังหวัด"
          body="เมื่อข้อมูลจังหวัดพร้อม ระบบจะแสดงช่องทางสำรวจตามภูมิภาคในส่วนนี้"
          href="/provinces"
          actionLabel="ไปหน้าจังหวัด"
        />
      )}
    </section>
  );
}

export function DestinationCategoriesSection({ categories }: DestinationCategoriesSectionProps) {
  return (
    <section className="roava-shell section-block">
      <SectionHeading
        eyebrow="Destination Categories"
        title="เลือกจุดแวะตามสไตล์ทริป"
        actionHref="/places"
        actionLabel="ดูสถานที่ทั้งหมด"
      />
      {categories.length > 0 ? (
        <div className="home-category-grid">
          {categories.map(({ category, placeCount }) => {
            const Icon = getCategoryIcon(category.iconKey);
            return (
              <a className="home-category-card" href={"/places?category=" + category.id} key={category.id}>
                <span><Icon size={22} /></span>
                <b>{category.labelTh}</b>
                <small>{placeCount} สถานที่</small>
                {category.description ? <p>{category.description}</p> : null}
              </a>
            );
          })}
        </div>
      ) : (
        <HomeEmptyState
          title="ยังไม่มีหมวดหมู่สถานที่"
          body="หมวดหมู่สถานที่จะช่วยให้ค้นหาจุดแวะได้เร็วขึ้นเมื่อข้อมูลพร้อม"
          href="/places"
          actionLabel="ไปหน้าสถานที่"
        />
      )}
    </section>
  );
}

export function FinalDiscoveryCta({ routeCount }: FinalDiscoveryCtaProps) {
  return (
    <section className="roava-shell section-block">
      <div className="home-final-cta">
        <div>
          <span><Compass size={16} /> พร้อมออกสำรวจ</span>
          <h2>เริ่มจากเส้นทาง Road Trip ทั้ง {routeCount} รายการ</h2>
          <p>เลือกเส้นทางที่เข้ากับเวลา จังหวัด และสไตล์การเดินทางของคุณ แล้วค่อยเปิดรายละเอียดเพื่อดูจุดแวะและเช็กลิสต์ก่อนออกเดินทาง</p>
        </div>
        <div className="home-final-actions">
          <a className="primary-button" href="/explore"><Search size={16} /> เปิด Explore</a>
          <a className="secondary-button" href="/routes"><RouteIcon size={16} /> สำรวจเส้นทางทั้งหมด</a>
          <a className="secondary-button" href="/places"><MapPin size={16} /> ดูจุดแวะ</a>
          <a className="secondary-button" href="/provinces"><Map size={16} /> เลือกจังหวัด</a>
        </div>
      </div>
    </section>
  );
}

export function countPlacesByCategory(places: Place[], categoryId: Category["id"]) {
  return places.filter((place) => place.category === categoryId).length;
}
