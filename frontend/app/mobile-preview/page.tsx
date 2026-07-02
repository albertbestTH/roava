import { Bell, Camera, Coffee, Menu, MoreHorizontal, Mountain, Plus, Route, Tent } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { roavaStyles } from "../roava-styles";

type Category = { icon: LucideIcon; label: string };
type RouteItem = { title: string; meta: string; rating: string; image: string };

const categories: Category[] = [
  { icon: Route, label: "เส้นทาง" },
  { icon: Coffee, label: "คาเฟ่" },
  { icon: Tent, label: "แคมป์" },
  { icon: Camera, label: "จุดถ่ายรูป" },
  { icon: Mountain, label: "จุดชมวิว" },
];

const routes: RouteItem[] = [
  { title: "เชียงใหม่ - ปาย - แม่ฮ่องสอน", meta: "3 วัน 2 คืน · 420 กม.", rating: "4.8", image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=900&q=85" },
  { title: "เขาค้อ - ภูทับเบิก", meta: "2 วัน 1 คืน · 180 กม.", rating: "4.7", image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85" },
  { title: "น่าน - บ่อเกลือ - สะปัน", meta: "3 วัน 2 คืน · 260 กม.", rating: "4.9", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85" },
];

function Logo() { return <div className="logo"><Mountain /><b>Roava</b></div>; }
function MiniRoute({ route }: { route: RouteItem }) { return <article className="mini-route"><img src={route.image} alt={route.title} /><b>{route.title}</b><span>{route.meta}</span><small>★ {route.rating} (120)</small></article>; }

function MobileHome() {
  return (
    <section className="phone">
      <header><Logo /><Bell /><Menu /></header>
      <h2>สวัสดี, นักเดินทาง! 👋</h2>
      <p>วันนี้จะไปไหนกันดี?</p>
      <div className="phone-cats">{categories.map((category) => <div key={category.label}><category.icon /><span>{category.label}</span></div>)}</div>
      <h3>เส้นทางแนะนำสำหรับคุณ <small>ดูทั้งหมด</small></h3>
      <div className="phone-routes">{routes.slice(0, 2).map((route) => <MiniRoute key={route.title} route={route} />)}</div>
      <h3>สถานที่ยอดนิยมใกล้คุณ <small>ดูทั้งหมด</small></h3>
      <div className="phone-places">{routes.map((route) => <MiniRoute key={route.title} route={route} />)}</div>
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
