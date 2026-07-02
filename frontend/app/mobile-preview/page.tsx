import { Bell, Camera, Coffee, Fuel, Landmark, Menu, MoreHorizontal, Mountain, Plus, Route, Tent, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { getCategories, getRoutes } from "@/lib/mock-db";
import type { CategoryIconKey, PlaceCategoryId } from "@/types/category";
import type { Route as RoadTripRoute } from "@/types/route";
import { roavaStyles } from "../roava-styles";

type MobileCategory = { id: string; icon: LucideIcon; label: string };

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
const mobileCategoryIds = ["route", "cafe", "camping", "photo_spot", "viewpoint"] as const satisfies readonly PlaceCategoryId[];
const mobileCategoryFallbacks: Record<(typeof mobileCategoryIds)[number], string> = {
  route: "เส้นทาง",
  cafe: "คาเฟ่",
  camping: "แคมป์",
  photo_spot: "จุดถ่ายรูป",
  viewpoint: "จุดชมวิว",
};
const categories: MobileCategory[] = mobileCategoryIds.map((id) => {
  const category = categoryData.find((item) => item.id === id);
  return {
    id,
    icon: category ? categoryIconMap[category.iconKey] : MoreHorizontal,
    label: category?.shortLabelTh ?? category?.labelTh ?? mobileCategoryFallbacks[id],
  };
});
const routes = getRoutes();

function formatRouteMeta(route: RoadTripRoute) {
  const distance = typeof route.estimatedDistanceKm === "number" ? route.estimatedDistanceKm + " กม." : "กำลังตรวจสอบ";
  return route.durationDays + " วัน " + route.durationNights + " คืน · " + distance;
}

function formatRouteRating(route: RoadTripRoute) {
  return typeof route.editorialRating === "number" ? route.editorialRating.toFixed(1) : "-";
}

function Logo() { return <div className="logo"><Mountain /><b>Roava</b></div>; }
function MiniRoute({ route }: { route: RoadTripRoute }) { return <article className="mini-route"><img src={route.coverImageUrl} alt={route.title} /><b>{route.title}</b><span>{formatRouteMeta(route)}</span><small>★ {formatRouteRating(route)} ({route.communityReviewCount ?? 120})</small></article>; }

function MobileHome() {
  return (
    <section className="phone">
      <header><Logo /><Bell /><Menu /></header>
      <h2>สวัสดี, นักเดินทาง! 👋</h2>
      <p>วันนี้จะไปไหนกันดี?</p>
      <div className="phone-cats">{categories.map((category) => <div key={category.id}><category.icon /><span>{category.label}</span></div>)}</div>
      <h3>เส้นทางแนะนำสำหรับคุณ <small>ดูทั้งหมด</small></h3>
      <div className="phone-routes">{routes.slice(0, 2).map((route) => <MiniRoute key={route.slug} route={route} />)}</div>
      <h3>สถานที่ยอดนิยมใกล้คุณ <small>ดูทั้งหมด</small></h3>
      <div className="phone-places">{routes.map((route) => <MiniRoute key={route.slug} route={route} />)}</div>
      <nav className="phone-nav"><span>หน้าแรก</span><span>แผนที่</span><b><Plus /></b><span>คอมมูนิตี้</span><span>โปรไฟล์</span></nav>
    </section>
  );
}

function MobilePlan() {
  return (
    <section className="phone plan-phone">
      <header><span>‹</span><b>วางแผนเส้นทาง</b><MoreHorizontal /></header>
      {["เชียงใหม่", "ปาย", "ปางอุ๋ง", "แม่ฮ่องสอน"].map((stop, index) => <div className="stop" key={stop}><i /><div><small>{index === 0 ? "จุดเริ่มต้น" : index === 3 ? "จุดหมาย" : "จุดแวะ " + index}</small><b>{stop}</b></div><span>›</span></div>)}
      <button className="add-stop"><Plus size={16} />เพิ่มจุดแวะ</button>
      <footer><div><small>ระยะทางรวม</small><b>420 กม.</b></div><div><small>เวลาโดยประมาณ</small><b>10 ชม. 30 นาที</b></div></footer>
      <button className="map-button">ดูเส้นทางบนแผนที่</button>
    </section>
  );
}

export default function MobilePreviewPage() {
  return <><style dangerouslySetInnerHTML={{ __html: roavaStyles }} /><main className="mobile-preview-page"><div className="mobile-preview-stage"><MobileHome /><MobilePlan /></div></main></>;
}
