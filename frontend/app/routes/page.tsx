import { RouteCard } from "@/components/route/route-card";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getRoutes } from "@/lib/mock-db";
import type { Route } from "@/types/route";
import { roavaStyles } from "../roava-styles";

interface RouteGroup {
  id: string;
  title: string;
  description: string;
  routes: Route[];
}

function groupRoutesByDuration(routes: Route[]): RouteGroup[] {
  return [
    {
      id: "short",
      title: "ทริปสั้น 1-2 วัน",
      description: "เหมาะกับวันหยุดสั้นหรือเริ่มต้นจากเมืองใกล้เคียง",
      routes: routes.filter((route) => route.durationDays <= 2),
    },
    {
      id: "standard",
      title: "ทริปมาตรฐาน 3 วัน",
      description: "มีเวลาเก็บจุดแวะสำคัญและขับต่อได้สบายขึ้น",
      routes: routes.filter((route) => route.durationDays === 3),
    },
    {
      id: "long",
      title: "ทริปยาว 4 วันขึ้นไป",
      description: "เหมาะกับการข้ามจังหวัดหรือขับลึกขึ้นในภูมิภาค",
      routes: routes.filter((route) => route.durationDays >= 4),
    },
  ].filter((group) => group.routes.length > 0);
}

function groupRoutesByRegion(routes: Route[]): RouteGroup[] {
  return Array.from(new Set(routes.map((route) => route.region ?? "ไม่ระบุภูมิภาค")))
    .map((region) => ({
      id: region,
      title: region,
      description: "เส้นทาง Road Trip ใน" + region,
      routes: routes.filter((route) => (route.region ?? "ไม่ระบุภูมิภาค") === region),
    }))
    .filter((group) => group.routes.length > 0);
}

function groupRoutesByTravelStyle(routes: Route[]): RouteGroup[] {
  const styles = [
    { id: "motorcycle", title: "สายมอเตอร์ไซค์", tags: ["motorcycle", "mountain", "scenic-road"] },
    { id: "scenic", title: "ชมวิวและถ่ายรูป", tags: ["scenic", "scenic-road", "view", "coastal"] },
    { id: "nature", title: "ธรรมชาติและอุทยาน", tags: ["nature", "park", "waterfall", "forest", "mountain"] },
    { id: "culture", title: "วัฒนธรรมและเมืองเก่า", tags: ["culture", "history", "temple", "heritage", "community"] },
  ];

  return styles
    .map((style) => ({
      id: style.id,
      title: style.title,
      description: "คัดจาก tags และประเภทยานพาหนะที่มีอยู่ในข้อมูลเส้นทาง",
      routes: routes.filter((route) => (
        route.recommendedVehicleTypes.includes("motorcycle") && style.id === "motorcycle"
      ) || style.tags.some((tag) => route.tags.includes(tag))),
    }))
    .filter((group) => group.routes.length > 0);
}

function RouteGroupSection({ eyebrow, groups }: { eyebrow: string; groups: RouteGroup[] }) {
  return (
    <section className="roava-shell discovery-group-section">
      <div className="route-section-heading">
        <p>{eyebrow}</p>
        <h2>{groups.length} กลุ่ม</h2>
      </div>
      <div className="discovery-group-list">
        {groups.map((group) => (
          <section className="discovery-group-block" key={group.id}>
            <div className="discovery-group-heading">
              <div>
                <h3>{group.title}</h3>
                <span>{group.description}</span>
              </div>
              <b>{group.routes.length} เส้นทาง</b>
            </div>
            <div className="routes-page-grid">
              {group.routes.map((route) => <RouteCard key={route.slug} route={route} />)}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}

export default function RoutesPage() {
  const routes = getRoutes();
  const durationGroups = groupRoutesByDuration(routes);
  const regionGroups = groupRoutesByRegion(routes);
  const styleGroups = groupRoutesByTravelStyle(routes);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <section className="roava-shell routes-page-hero">
          <p>Route Inspiration</p>
          <h1>เส้นทาง Road Trip ทั้งหมด</h1>
          <span>มีทั้งหมด {routes.length} เส้นทาง เลือกตามระยะเวลา ภูมิภาค หรือสไตล์การเดินทาง แล้วเปิดดูรายละเอียด จุดแวะ และเช็กลิสต์ก่อนออกเดินทาง</span>
        </section>
        <RouteGroupSection eyebrow="ตามระยะเวลา" groups={durationGroups} />
        <RouteGroupSection eyebrow="ตามภูมิภาค" groups={regionGroups} />
        <RouteGroupSection eyebrow="ตามสไตล์การเดินทาง" groups={styleGroups} />
        <SiteFooter />
      </main>
    </>
  );
}
