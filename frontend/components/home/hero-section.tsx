import { Map, MapPin, Mountain, Route } from "lucide-react";
import { CategoryDock } from "./category-dock";
import type { CategoryDockItem } from "./category-dock";

interface HeroDiscoveryStat {
  label: string;
  value: string;
  href: string;
}

interface HeroSectionProps {
  categoryShortcuts: CategoryDockItem[];
  discoveryStats: HeroDiscoveryStat[];
}

export function HeroSection({ categoryShortcuts, discoveryStats }: HeroSectionProps) {
  return (
    <section id="home" className="roava-shell hero-panel">
      <img src="https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=1800&q=90" alt="ถนนภูเขาสำหรับ Road Trip" />
      <div className="hero-copy">
        <span className="hero-kicker"><Mountain size={16} /> Road Trip Community Platform</span>
        <h1>ออกเดินทาง...<em>ง่ายกว่าที่เคย</em></h1>
        <p>วางแผน Road Trip ค้นหาสถานที่ และสร้างเส้นทางในที่เดียว พร้อมข้อมูลที่ช่วยให้ตัดสินใจได้เร็วขึ้น</p>
        <div className="hero-actions">
          <a className="primary-button" href="/routes"><Route size={16} /> สำรวจเส้นทาง</a>
          <a className="secondary-button" href="/places"><MapPin size={16} /> ค้นหาสถานที่</a>
          <a className="secondary-button" href="/provinces"><Map size={16} /> ดูจังหวัด</a>
        </div>
        <div className="hero-discovery-links" aria-label="Roava discovery totals">
          {discoveryStats.map((item) => (
            <a key={item.href} href={item.href}>
              <b>{item.value}</b>
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>
      <CategoryDock shortcuts={categoryShortcuts} />
    </section>
  );
}
