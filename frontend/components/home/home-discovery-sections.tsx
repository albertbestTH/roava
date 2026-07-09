import {
  type LucideIcon,
  ArrowRight,
  CalendarDays,
  Car,
  Compass,
  Landmark,
  Map as MapIcon,
  Mountain,
  Route as RouteIcon,
  Waves,
} from "lucide-react";
import { getCategoryIcon } from "@/components/category/category-icon";
import type { Category, PlaceCategoryId } from "@/types/category";
import type { Place } from "@/types/place";
import type { Province } from "@/types/province";
import type { Route as RoadTripRoute } from "@/types/route";

interface HomeDiscoverySectionsProps {
  routes: RoadTripRoute[];
  places: Place[];
  provinces: Province[];
  categories: Category[];
}

interface TodayCardItem {
  id: string;
  title: string;
  body: string;
  href: string;
  imageUrl: string;
  icon: LucideIcon;
}

interface JourneyStep {
  id: string;
  step: string;
  title: string;
  body: string;
  href: string;
  actionLabel: string;
  icon: LucideIcon;
}

const routeFallbackImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 640 420'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop stop-color='%23e7f2eb'/%3E%3Cstop offset='.56' stop-color='%23b8cdbf'/%3E%3Cstop offset='1' stop-color='%23165f43'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='640' height='420' fill='url(%23g)'/%3E%3Cpath d='M96 310c78-64 135-88 202-58 36 16 67 10 103-23 43-39 83-43 143-8v199H96z' fill='%23fffaf0' opacity='.58'/%3E%3Cpath d='M110 338c98-35 170-37 235-12 57 22 105 20 165-13' fill='none' stroke='%23fff' stroke-width='16' stroke-linecap='round' opacity='.86'/%3E%3Cpath d='M320 92l32 70h-64l32-70zm0 40l58 98H262l58-98z' fill='%23165f43' opacity='.92'/%3E%3Ctext x='40' y='58' font-family='Arial,sans-serif' font-size='28' font-weight='700' fill='%23165f43'%3ERoava Thailand%3C/text%3E%3C/svg%3E";

const placeFallbackImage =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 420 280'%3E%3Crect width='420' height='280' fill='%23e7f2eb'/%3E%3Cpath d='M210 54l34 74h-68l34-74zm0 48l64 116H146l64-116z' fill='%23165f43' opacity='.85'/%3E%3Ccircle cx='210' cy='224' r='76' fill='%23fffaf0' opacity='.46'/%3E%3C/svg%3E";

const categoryLabels: Record<PlaceCategoryId, string> = {
  route: "เส้นทาง",
  cafe: "คาเฟ่",
  camping: "ลานกางเต็นท์",
  photo_spot: "จุดถ่ายรูป",
  viewpoint: "จุดชมวิว",
  fuel: "ปั๊มน้ำมัน",
  temple: "วัด",
  community: "ชุมชน",
};

const categoryTone: Partial<Record<PlaceCategoryId, string>> = {
  route: "mint",
  cafe: "mint",
  camping: "sand",
  photo_spot: "sky",
  viewpoint: "rose",
  fuel: "sand",
  temple: "sky",
  community: "mint",
};

const journeySteps: JourneyStep[] = [
  { id: "discover", step: "01", title: "สำรวจไอเดีย", body: "เริ่มจากเส้นทาง จังหวัด และจุดแวะที่ตรงกับอารมณ์ทริป", href: "/explore", actionLabel: "เริ่มสำรวจ", icon: Compass },
  { id: "choose", step: "02", title: "เลือกจังหวัดหรือสถานที่", body: "เจาะจังหวัด หมวดหมู่ หรือสถานที่จริงจากฐานข้อมูล Roava", href: "/provinces", actionLabel: "เลือกจุดหมาย", icon: MapIcon },
  { id: "route", step: "03", title: "สร้างเส้นทาง", body: "ดูเส้นทางแนะนำ แล้วเปิดรายละเอียดก่อนเพิ่มลงแผน", href: "/routes", actionLabel: "ดูเส้นทาง", icon: RouteIcon },
  { id: "plan", step: "04", title: "วางแผนแล้วออกเดินทาง", body: "จัดวันเดินทาง จุดแวะ และบันทึกทริปไว้ใช้งานต่อ", href: "/planner", actionLabel: "วางแผนทริป", icon: CalendarDays },
];

function routeImage(route?: RoadTripRoute) {
  return route?.coverImageUrl ?? routeFallbackImage;
}

function placeImage(place?: Place) {
  return place?.coverImageUrl ?? placeFallbackImage;
}

function durationLabel(route: RoadTripRoute) {
  return route.durationNights > 0 ? `${route.durationDays} วัน ${route.durationNights} คืน` : `${route.durationDays} วัน`;
}

function distanceLabel(route: RoadTripRoute) {
  return route.estimatedDistanceKm ? `ประมาณ ${route.estimatedDistanceKm} กม.` : "ระยะทางยืดหยุ่น";
}

function provinceName(provinces: Province[], provinceId?: string) {
  if (!provinceId) return "ทั่วไทย";
  return provinces.find((province) => province.id === provinceId)?.nameTh ?? "ทั่วไทย";
}

function isProvinceInRegion(provinces: Province[], provinceId: string, keywords: string[]) {
  const province = provinces.find((item) => item.id === provinceId);
  return province ? keywords.some((keyword) => province.region.includes(keyword)) : false;
}

function selectBalancedRoutes(routes: RoadTripRoute[], limit: number) {
  const byRegion = new Map<string, RoadTripRoute[]>();
  routes.forEach((route) => {
    const region = route.region ?? "อื่น ๆ";
    byRegion.set(region, [...(byRegion.get(region) ?? []), route]);
  });

  const selected: RoadTripRoute[] = [];
  const seen = new Set<string>();
  while (selected.length < limit) {
    let added = false;
    for (const group of byRegion.values()) {
      const route = group.shift();
      if (!route || seen.has(route.id)) continue;
      selected.push(route);
      seen.add(route.id);
      added = true;
      if (selected.length >= limit) break;
    }
    if (!added) break;
  }
  return selected;
}

function selectHeroVisual(places: Place[], provinces: Province[], routes: RoadTripRoute[]) {
  const templePlace = places.find((place) => place.category === "temple" && place.coverImageUrl);
  const coastalProvince = provinces.find((province) => province.coverImageUrl && /ภูเก็ต|พังงา|กระบี่|ชลบุรี|จันทบุรี|ระนอง/.test(province.nameTh));
  const thaiRoute = routes.find((route) => route.coverImageUrl && /น่าน|เชียงใหม่|เชียงราย|แม่ฮ่องสอน|กาญจนบุรี|ภูเก็ต|พังงา/.test(route.title));

  if (templePlace) return { imageUrl: placeImage(templePlace), label: templePlace.nameTh };
  if (coastalProvince) return { imageUrl: coastalProvince.coverImageUrl ?? routeFallbackImage, label: coastalProvince.nameTh };
  if (thaiRoute) return { imageUrl: routeImage(thaiRoute), label: thaiRoute.title };
  return { imageUrl: routeFallbackImage, label: "Roava Thailand" };
}

function selectWeekendRoutes(routes: RoadTripRoute[], limit: number) {
  return routes.filter((route) => route.durationDays <= 2 || route.tags.includes("weekend-trip")).slice(0, limit);
}

function selectNaturePlaces(places: Place[], limit: number) {
  return places.filter((place) => ["viewpoint", "camping", "community", "temple"].includes(place.category)).slice(0, limit);
}

function selectThailandTodayItems(routes: RoadTripRoute[], places: Place[], provinces: Province[]): TodayCardItem[] {
  const coastalRoute = routes.find((route) => route.provinceIds.some((provinceId) => isProvinceInRegion(provinces, provinceId, ["ใต้", "ตะวันออก"])));
  const mountainRoute = routes.find((route) => route.provinceIds.some((provinceId) => isProvinceInRegion(provinces, provinceId, ["เหนือ"])));
  const templePlace = places.find((place) => place.category === "temple");
  const shortRoute = routes.find((route) => route.durationDays <= 2) ?? routes[0];

  return [
    { id: "beach", title: "ทะเลและชายหาด", body: "เลือกทริปริมทะเล เกาะ และถนนเลียบชายฝั่งจากข้อมูลที่ Roava มีอยู่", href: coastalRoute ? `/routes/${coastalRoute.slug}` : "/explore?region=ภาคใต้", imageUrl: routeFallbackImage, icon: Waves },
    { id: "mountain", title: "ภูเขาและทะเลหมอก", body: "เส้นทางขึ้นเขา จุดชมวิว และเมืองเหนือที่เหมาะกับการขับรถเที่ยว", href: mountainRoute ? `/routes/${mountainRoute.slug}` : "/explore?region=ภาคเหนือ", imageUrl: routeFallbackImage, icon: Mountain },
    { id: "culture", title: "เมืองวัฒนธรรม", body: "วัด เมืองเก่า และชุมชนที่เหมาะกับทริปเดินช้า ๆ แบบไทย ๆ", href: templePlace ? `/places/${templePlace.slug}` : "/places?category=temple", imageUrl: placeFallbackImage, icon: Landmark },
    { id: "road-trip", title: "Road Trip ใกล้ตัว", body: "เริ่มจากเส้นทางสั้น ๆ แล้วต่อยอดเป็นแผนเดินทางของคุณเอง", href: shortRoute ? `/routes/${shortRoute.slug}` : "/routes", imageUrl: routeFallbackImage, icon: Car },
  ];
}

function EmptyState({ title, body, href, actionLabel }: { title: string; body: string; href: string; actionLabel: string }) {
  return <div className="tx2-empty-card"><p>{title}</p><span>{body}</span><a href={href}>{actionLabel} <ArrowRight size={14} /></a></div>;
}

function SectionHeader({ eyebrow, title, body, href }: { eyebrow?: string; title: string; body?: string; href?: string }) {
  return <div className="tx2-section-header"><div>{eyebrow ? <p>{eyebrow}</p> : null}<h2>{title}</h2>{body ? <span>{body}</span> : null}</div>{href ? <a href={href}>ดูทั้งหมด <ArrowRight size={15} /></a> : null}</div>;
}

function RouteFeatureCard({ route, provinces }: { route: RoadTripRoute; provinces: Province[] }) {
  return <a className="tx2-route-feature-card" href={`/routes/${route.slug}`}><img src={routeFallbackImage} alt={route.title} /><div><h3>{route.title}</h3><p>{route.subtitle ?? route.summary ?? "เส้นทางแนะนำสำหรับออกเดินทางครั้งถัดไป"}</p><span>{durationLabel(route)} · {distanceLabel(route)} · {provinceName(provinces, route.provinceIds[0])}</span></div></a>;
}

function WeekendCard({ route, provinces }: { route: RoadTripRoute; provinces: Province[] }) {
  return <a className="tx2-weekend-card" href={`/routes/${route.slug}`}><img src={routeImage(route)} alt={route.title} /><div><h3>{route.title}</h3><p>{durationLabel(route)}</p><span>{provinceName(provinces, route.provinceIds[0])}</span></div></a>;
}

function PlaceMiniCard({ place, provinces }: { place: Place; provinces: Province[] }) {
  return <a className="tx2-place-mini-card" href={`/places/${place.slug}`}><img src={placeImage(place)} alt={place.nameTh} /><div><h3>{place.nameTh}</h3><p>{provinceName(provinces, place.provinceId)}</p></div></a>;
}

function HeroSection({ routes, places, provinces }: { routes: RoadTripRoute[]; places: Place[]; provinces: Province[] }) {
  const heroVisual = selectHeroVisual(places, provinces, routes);
  return <section className="roava-shell tx2-hero-section"><div className="tx2-hero-copy"><span className="tx2-hero-kicker">Roava Thailand</span><h1>เที่ยวไทยแบบมีแผน ตั้งแต่ไอเดียถึงวันออกเดินทาง</h1><p>ค้นหาเส้นทาง จังหวัด และจุดแวะทั่วไทย แล้วจัดเป็นทริปที่ขับได้จริงในที่เดียว</p><div className="tx2-hero-actions"><a className="primary-button" href="/explore">เริ่มสำรวจ <ArrowRight size={16} /></a><a className="secondary-button" href="/planner"><CalendarDays size={16} /> วางแผนทริป</a></div></div><div className="tx2-hero-media"><img src={heroVisual.imageUrl} alt={heroVisual.label} /><span>{heroVisual.label}</span></div></section>;
}

function TravelerJourneySection() {
  return <section className="roava-shell tx2-actions-section tx2-journey-section" aria-label="Roava traveler journey"><div className="tx2-journey-intro"><p>Traveler Journey</p><h2>จากอยากเที่ยว สู่แผนทริปที่พร้อมออกเดินทาง</h2></div><div className="tx2-journey-grid">{journeySteps.map((item) => <a className="tx2-journey-card" href={item.href} key={item.id}><span>{item.step}</span><i><item.icon size={18} /></i><h3>{item.title}</h3><p>{item.body}</p><b>{item.actionLabel} <ArrowRight size={14} /></b></a>)}</div></section>;
}

function ThailandTodaySection({ items }: { items: TodayCardItem[] }) {
  return <section className="roava-shell tx2-section tx2-today-section"><SectionHeader eyebrow="Thailand Today" title="ที่น่าไปช่วงนี้" body="ไอเดียจากข้อมูลเส้นทางและสถานที่ใน Roava ไม่ใช่ข้อมูลสดเรื่องสภาพอากาศหรืออีเวนต์" /><div className="tx2-today-grid">{items.map((item) => <a className="tx2-today-card" href={item.href} key={item.id}><img src={item.imageUrl} alt="" /><div><span><item.icon size={17} /></span><h3>{item.title}</h3><p>{item.body}</p><b>ดูไอเดียนี้ <ArrowRight size={14} /></b></div></a>)}</div></section>;
}

function RecommendedRoutes({ routes, provinces }: { routes: RoadTripRoute[]; provinces: Province[] }) {
  return <section className="roava-shell tx2-section"><SectionHeader title="เส้นทางแนะนำ" href="/routes" />{routes.length > 0 ? <div className="tx2-featured-routes-grid">{routes.slice(0, 3).map((route) => <RouteFeatureCard key={route.id} route={route} provinces={provinces} />)}</div> : <EmptyState title="ยังไม่มีเส้นทางแนะนำ" body="เมื่อมีเส้นทางพร้อมเผยแพร่ ระบบจะแสดงรายการในส่วนนี้" href="/routes" actionLabel="ดูเส้นทางทั้งหมด" />}</section>;
}

function ThailandMapPreview({ provinces, routes, places }: { provinces: Province[]; routes: RoadTripRoute[]; places: Place[] }) {
  const regions = Array.from(new Set(provinces.map((province) => province.region))).slice(0, 6);
  const provincePins = provinces.filter((province) => ["เชียงใหม่", "น่าน", "กรุงเทพมหานคร", "จันทบุรี", "ภูเก็ต"].includes(province.nameTh)).slice(0, 5);
  const flowSteps = ["Thailand", "Region", "Province", "Planner"];

  return <section id="thailand-map" className="roava-shell tx2-map-section"><div className="tx2-map-copy"><p>Thailand Discovery Map</p><h2>เลือกภูมิภาค เจาะจังหวัด แล้วต่อเป็นแผนทริป</h2><span>พรีวิวแผนที่ค้นพบแบบ Roava สำหรับไล่จากภาพรวมทั้งไทย ไปยังภูมิภาค จังหวัด เส้นทาง และแผนเดินทางของคุณ</span><div className="tx2-map-data-chips"><span>{provinces.length} จังหวัด</span><span>{routes.length} เส้นทาง</span><span>{places.length} สถานที่</span></div><div className="tx2-map-flow" aria-label="Thailand to planner flow">{flowSteps.map((step, index) => <span key={step}>{step}{index < flowSteps.length - 1 ? <ArrowRight size={13} /> : null}</span>)}</div><div className="tx2-map-actions"><a className="primary-button" href="/provinces">สำรวจจังหวัด <ArrowRight size={16} /></a><a className="secondary-button" href="/planner"><CalendarDays size={16} /> เปิดวางแผนทริป</a></div></div><div className="tx2-thailand-map" aria-label="ตัวอย่างแผนที่ค้นพบประเทศไทย"><div className="tx2-map-canvas"><div className="tx2-map-shape one" /><div className="tx2-map-shape two" /><div className="tx2-map-shape three" /><div className="tx2-map-shape four" /><div className="tx2-map-route-line" /><div className="tx2-map-pin pin-1" /><div className="tx2-map-pin pin-2" /><div className="tx2-map-pin pin-3" /><div className="tx2-map-pin pin-4" /><div className="tx2-map-pin pin-5" /></div><div className="tx2-region-cluster">{regions.map((region, index) => <a key={region} className={`tx2-region-pill region-${index + 1}`} href={`/explore?region=${encodeURIComponent(region)}`}>{region}</a>)}</div><div className="tx2-province-cluster">{provincePins.map((province) => <a key={province.id} href={`/provinces/${province.slug}`}>{province.nameTh}</a>)}</div><div className="tx2-map-planner-card"><span>ต่อยอดเป็นทริป</span><b>เลือกจังหวัดแล้วส่งเข้า Planner</b><a href="/planner">เริ่มวางแผน <ArrowRight size={14} /></a></div></div></section>;
}

function WeekendInspiration({ routes, provinces }: { routes: RoadTripRoute[]; provinces: Province[] }) {
  return <section className="roava-shell tx2-section"><SectionHeader title="ไอเดียทริปสุดสัปดาห์" href="/routes" />{routes.length > 0 ? <div className="tx2-weekend-strip">{routes.slice(0, 6).map((route) => <WeekendCard key={route.id} route={route} provinces={provinces} />)}</div> : <EmptyState title="ยังไม่มีทริปสุดสัปดาห์" body="เส้นทางระยะสั้นจะแสดงที่นี่เมื่อข้อมูลพร้อม" href="/routes" actionLabel="ดูเส้นทางทั้งหมด" />}</section>;
}

function PopularCategories({ categories, places }: { categories: Category[]; places: Place[] }) {
  const visibleCategories = categories.filter((category) => category.id !== "route").slice(0, 6);
  return <section className="roava-shell tx2-section"><SectionHeader title="หมวดหมู่ยอดนิยม" body="เลือกจุดแวะตามสไตล์ทริปของคุณ" /><div className="tx2-category-row">{visibleCategories.map((category) => { const Icon = getCategoryIcon(category.iconKey); const count = places.filter((place) => place.category === category.id).length; return <a className={`tx2-category-tile ${categoryTone[category.id] ?? "mint"}`} href={`/places?category=${category.id}`} key={category.id}><Icon size={20} /><b>{categoryLabels[category.id]}</b><span>{count} แห่ง</span></a>; })}</div></section>;
}

function EventsSection() {
  return <section className="roava-shell tx2-two-column-section"><div><SectionHeader title="เทศกาลและอีเวนต์" href="/explore" /><EmptyState title="ยังไม่มีข้อมูลอีเวนต์ในชุดข้อมูลปัจจุบัน" body="Roava จะแสดงเทศกาลและกิจกรรมจริงเมื่อมีแหล่งข้อมูลที่ตรวจสอบแล้ว" href="/explore" actionLabel="สำรวจจุดหมายแทน" /></div></section>;
}

function NatureSection({ places, provinces }: { places: Place[]; provinces: Province[] }) {
  return <section className="roava-shell tx2-section tx2-nature-section"><SectionHeader title="อุทยานและธรรมชาติ" href="/places" />{places.length > 0 ? <div className="tx2-nature-list">{places.slice(0, 3).map((place) => <PlaceMiniCard key={place.id} place={place} provinces={provinces} />)}</div> : <EmptyState title="ยังไม่มีสถานที่ธรรมชาติ" body="เมื่อข้อมูลสถานที่พร้อม รายการจะแสดงในส่วนนี้" href="/places" actionLabel="ดูสถานที่ทั้งหมด" />}</section>;
}

function FinalPlannerCta() {
  return <section className="roava-shell tx2-final-cta"><div><p>ออกแบบทริปในแบบของคุณ</p><h2>เลือกที่เที่ยว จัดเส้นทาง บันทึกแผน และแชร์ให้เพื่อนเริ่มเดินทางได้ง่ายขึ้น</h2></div><a className="secondary-button" href="/planner">เริ่มวางแผนทริปของคุณ <ArrowRight size={16} /></a></section>;
}

export function HomeDiscoverySections({ routes, places, provinces, categories }: HomeDiscoverySectionsProps) {
  const featuredRoutes = selectBalancedRoutes(routes, 6);
  const weekendRoutes = selectWeekendRoutes(routes, 6);
  const naturePlaces = selectNaturePlaces(places, 3);
  const todayItems = selectThailandTodayItems(routes, places, provinces);

  return <><HeroSection routes={featuredRoutes.length ? featuredRoutes : routes} places={places} provinces={provinces} /><TravelerJourneySection /><ThailandTodaySection items={todayItems} /><RecommendedRoutes routes={featuredRoutes} provinces={provinces} /><ThailandMapPreview provinces={provinces} routes={routes} places={places} /><WeekendInspiration routes={weekendRoutes} provinces={provinces} /><PopularCategories categories={categories} places={places} /><EventsSection /><NatureSection places={naturePlaces} provinces={provinces} /><FinalPlannerCta /></>;
}
