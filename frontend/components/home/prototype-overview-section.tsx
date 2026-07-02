import { MapPin, Navigation, Route, ShieldCheck, User, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
  tone: string;
}

const features: Feature[] = [
  { icon: Users, title: "Inspiration First", text: "เริ่มจากแรงบันดาลใจ แล้วค่อยเปลี่ยนเป็นแผนเดินทางที่จับต้องได้", tone: "mint" },
  { icon: MapPin, title: "Interactive Map", text: "ดูเส้นทาง สถานที่ และจุดแวะบนแผนที่เดียวกันแบบอ่านง่าย", tone: "blue" },
  { icon: Route, title: "Route Planner", text: "จัดลำดับจุดแวะ เห็นระยะทาง เวลา และความพร้อมก่อนออกเดินทาง", tone: "pink" },
  { icon: ShieldCheck, title: "Community Trust", text: "แสดงข้อมูลล่าสุดและเปิดทางให้ชุมชนช่วยกันอัปเดตในอนาคต", tone: "gold" },
  { icon: Navigation, title: "Ready to Go", text: "รวมข้อมูลสำคัญก่อนออกทริปไว้ใน flow เดียว", tone: "orange" },
  { icon: User, title: "Mobile Ready", text: "มี preview สำหรับทดสอบประสบการณ์บนมือถือแยกจากหน้าเว็บจริง", tone: "gray" },
];

function FeatureCard({ feature }: { feature: Feature }) {
  return <article className="feature-card"><div className={feature.tone}><feature.icon /></div><b>{feature.title}</b><p>{feature.text}</p></article>;
}

export function PrototypeOverviewSection() {
  return (
    <section id="features" className="roava-shell section-block feature-section">
      <div className="feature-intro"><h2>Prototype Overview</h2><p>Roava ถูกออกแบบให้หน้าเว็บจริงยังคงเรียบง่าย ชวนใช้งาน และพาไปสู่การวางแผนทริปได้ทันที</p></div>
      <div className="feature-grid">
        {features.map((feature) => <FeatureCard feature={feature} key={feature.title} />)}
      </div>
    </section>
  );
}
