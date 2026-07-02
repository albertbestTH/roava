import { Camera, Coffee, Fuel, Home as HomeIcon, Landmark, Map, MapPin, Mountain, Navigation, Play, Route, Search, ShieldCheck, Tent, User, Users, MoreHorizontal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getCategories, getPlaces, getRoutes } from "@/lib/mock-db";
import type { CategoryIconKey, PlaceCategoryId } from "@/types/category";
import type { Route as RoadTripRoute } from "@/types/route";
import { roavaStyles } from "./roava-styles";

type CategoryShortcut = { id: string; icon: LucideIcon; label: string; sub: string };
type Feature = { icon: LucideIcon; title: string; text: string; tone: string };

const categoryIconMap: Record<CategoryIconKey, LucideIcon> = {
  route: Route,
  coffee: Coffee,
  tent: Tent,
  camera: Camera,
  mountain: Mountain,
  fuel: Fuel,
  temple: Landmark,
  users: Users,
};

const categoryData = getCategories();
const categoryShortcuts: CategoryShortcut[] = [
  ...categoryData.slice(0, 6).map((category) => ({
    id: category.id,
    icon: categoryIconMap[category.iconKey],
    label: category.labelTh,
    sub: category.labelEn,
  })),
  { id: "more", icon: MoreHorizontal, label: "เพิ่มเติม", sub: "More" },
];
const routes = getRoutes();
const mapPlaces = getPlaces().slice(0, 8);
const mapPinClasses = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"];

function categoryLabel(id: PlaceCategoryId, fallback: string, options?: { short?: boolean }) {
  const category = categoryData.find((item) => item.id === id);
  return (options?.short ? category?.shortLabelTh : undefined) ?? category?.labelTh ?? fallback;
}

const mapFilterLabels = [
  "ทั้งหมด",
  categoryLabel("route", "เส้นทาง", { short: true }),
  "สถานที่",
  categoryLabel("cafe", "คาเฟ่"),
  categoryLabel("camping", "ลานกางเต็นท์"),
  categoryLabel("viewpoint", "จุดชมวิว"),
];

const features: Feature[] = [
  { icon: Users, title: "Inspiration First", text: "เริ่มจากแรงบันดาลใจ แล้วค่อยเปลี่ยนเป็นแผนเดินทางที่จับต้องได้", tone: "mint" },
  { icon: MapPin, title: "Interactive Map", text: "ดูเส้นทาง สถานที่ และจุดแวะบนแผนที่เดียวกันแบบอ่านง่าย", tone: "blue" },
  { icon: Route, title: "Route Planner", text: "จัดลำดับจุดแวะ เห็นระยะทาง เวลา และความพร้อมก่อนออกเดินทาง", tone: "pink" },
  { icon: ShieldCheck, title: "Community Trust", text: "แสดงข้อมูลล่าสุดและเปิดทางให้ชุมชนช่วยกันอัปเดตในอนาคต", tone: "gold" },
  { icon: Navigation, title: "Ready to Go", text: "รวมข้อมูลสำคัญก่อนออกทริปไว้ใน flow เดียว", tone: "orange" },
  { icon: User, title: "Mobile Ready", text: "มี preview สำหรับทดสอบประสบการณ์บนมือถือแยกจากหน้าเว็บจริง", tone: "gray" },
];

const sideItems = [
  { icon: HomeIcon, label: "หน้าแรก" },
  { icon: Route, label: "เส้นทาง" },
  { icon: MapPin, label: "สถานที่" },
  { icon: Map, label: "แผนที่" },
  { icon: Users, label: "คอมมูนิตี้" },
  { icon: User, label: "โปรไฟล์" },
];

function formatRouteMeta(route: RoadTripRoute) {
  const distance = typeof route.estimatedDistanceKm === "number" ? route.estimatedDistanceKm + " กม." : "กำลังตรวจสอบ";
  return route.durationDays + " วัน " + route.durationNights + " คืน · " + distance;
}

function formatRouteRating(route: RoadTripRoute) {
  return typeof route.editorialRating === "number" ? route.editorialRating.toFixed(1) : "-";
}

function Logo({ large = false }: { large?: boolean }) {
  return <div className={large ? "logo logo-large" : "logo"}><Mountain /><b>Roava</b></div>;
}

function Header() {
  return (
    <header className="public-header">
      <div className="roava-shell public-header-inner">
        <a href="#home" aria-label="Roava home"><Logo /></a>
        <nav className="public-nav" aria-label="Main navigation">
          <a href="#home">หน้าแรก</a>
          <a href="#map">แผนที่</a>
          <a href="#routes">เส้นทาง</a>
          <a href="#features">ฟีเจอร์</a>
          <a className="mobile-preview-link" href="/mobile-preview">ดู Mobile Preview</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="ค้นหา"><Search /></button>
          <button className="primary-button">เข้าสู่ระบบ</button>
          <button className="secondary-button">สมัครใช้งาน</button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="roava-shell hero-panel">
      <img src="https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1800&q=90" alt="ถนนภูเขาสำหรับ Road Trip" />
      <div className="hero-copy">
        <span className="hero-kicker"><Mountain size={16} /> Road Trip Community Platform</span>
        <h1>ออกเดินทาง...<em>ง่ายกว่าที่เคย</em></h1>
        <p>วางแผน Road Trip ค้นหาสถานที่ และสร้างเส้นทางในที่เดียว พร้อมข้อมูลที่ช่วยให้ตัดสินใจได้เร็วขึ้น</p>
        <div className="hero-actions">
          <a className="primary-button" href="#map">เริ่มวางแผนทริป</a>
          <a className="secondary-button" href="#routes"><Play size={16} /> ดูเส้นทางแนะนำ</a>
        </div>
      </div>
      <div className="category-dock" aria-label="หมวดหมู่สถานที่">
        {categoryShortcuts.map((category) => (
          <div key={category.id}><category.icon /><b>{category.label}</b><span>{category.sub}</span></div>
        ))}
      </div>
    </section>
  );
}

function MapPreview() {
  return (
    <section id="map" className="roava-shell section-block">
      <div className="section-heading">
        <div><p>Interactive Map</p><h2>เห็นภาพรวมทริปก่อนเริ่มเดินทาง</h2></div>
        <a href="/mobile-preview">ดู Mobile Preview</a>
      </div>
      <div className="map-layout">
        <div className="panel map-preview">
          <aside>
            {sideItems.map((item, index) => <div key={item.label} className={index === 3 ? "active" : ""}><item.icon /> {item.label}</div>)}
          </aside>
          <div className="map-area">
            <div className="search-box"><Search size={14} />ค้นหาสถานที่, เส้นทาง, จังหวัด...</div>
            <div className="filters">{mapFilterLabels.map((filter) => <span key={filter}>{filter}</span>)}</div>
            {mapPlaces.map((place, index) => <i key={place.id} className={mapPinClasses[index]}>{index + 1}</i>)}
          </div>
        </div>
        <div id="routes" className="panel route-list-panel">
          <h3>เส้นทางแนะนำสำหรับคุณ</h3>
          <div className="route-grid">{routes.map((route) => <RouteCard key={route.slug} route={route} />)}</div>
        </div>
      </div>
    </section>
  );
}

function RouteCard({ route }: { route: RoadTripRoute }) {
  return <article className="route-card"><img src={route.coverImageUrl} alt={route.title} /><div><b>{route.title}</b><span>{formatRouteMeta(route)}</span><small>★ {formatRouteRating(route)} ({route.communityReviewCount ?? 120})</small></div></article>;
}

function FeatureOverview() {
  return (
    <section id="features" className="roava-shell section-block feature-section">
      <div className="feature-intro"><h2>Prototype Overview</h2><p>Roava ถูกออกแบบให้หน้าเว็บจริงยังคงเรียบง่าย ชวนใช้งาน และพาไปสู่การวางแผนทริปได้ทันที</p></div>
      <div className="feature-grid">
        {features.map((feature) => <article className="feature-card" key={feature.title}><div className={feature.tone}><feature.icon /></div><b>{feature.title}</b><p>{feature.text}</p></article>)}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="public-footer">
      <div className="roava-shell public-footer-inner">
        <div><Logo /><p>แพลตฟอร์มวางแผน Road Trip สำหรับค้นหาเส้นทาง สถานที่ และจุดแวะสำคัญในประเทศไทย</p></div>
        <nav className="footer-links" aria-label="Footer links"><a href="#map">แผนที่</a><a href="#routes">เส้นทาง</a><a href="/mobile-preview">ดู Mobile Preview</a></nav>
      </div>
    </footer>
  );
}

export default function HomePage() {
  return <><style dangerouslySetInnerHTML={{ __html: roavaStyles }} /><main className="roava-page"><Header /><Hero /><MapPreview /><FeatureOverview /><Footer /></main></>;
}
