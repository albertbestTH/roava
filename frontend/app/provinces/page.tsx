import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ProvinceCard } from "@/components/province";
import { getProvinceStats, getProvinces } from "@/lib/mock-db";
import { roavaStyles } from "../roava-styles";

export default function ProvincesPage() {
  const provinces = getProvinces().map((province) => ({
    province,
    stats: getProvinceStats(province.slug),
  }));

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <section className="roava-shell routes-page-hero provinces-page-hero">
          <p>Province Discovery</p>
          <h1>ค้นพบจังหวัดสำหรับ Road Trip</h1>
          <span>เลือกจังหวัดที่อยากออกเดินทาง แล้วดูเส้นทางและสถานที่แนะนำที่เชื่อมกับ mock data ของ Roava</span>
        </section>
        <section className="roava-shell routes-grid-section">
          {provinces.length > 0 ? (
            <div className="provinces-page-grid">
              {provinces.map(({ province, stats }) => <ProvinceCard key={province.slug} province={province} stats={stats} />)}
            </div>
          ) : (
            <div className="place-empty-state panel">
              <p>ยังไม่มีจังหวัด</p>
              <h2>ยังไม่มี province mock data</h2>
              <span>เมื่อเพิ่มจังหวัดใน data/provinces.ts รายการจะปรากฏในหน้านี้อัตโนมัติ</span>
            </div>
          )}
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
