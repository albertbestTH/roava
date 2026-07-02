import { RouteCard } from "@/components/route/route-card";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getRoutes } from "@/lib/mock-db";
import { roavaStyles } from "../roava-styles";

export default function RoutesPage() {
  const routes = getRoutes();

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <section className="roava-shell routes-page-hero">
          <p>Route Inspiration</p>
          <h1>เส้นทาง Road Trip ทั้งหมด</h1>
          <span>เลือกเส้นทางที่เหมาะกับเวลาของคุณ แล้วเปิดดูรายละเอียด จุดแวะ และเช็กลิสต์ก่อนออกเดินทาง</span>
        </section>
        <section className="roava-shell routes-grid-section">
          <div className="routes-page-grid">
            {routes.map((route) => <RouteCard key={route.slug} route={route} />)}
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
