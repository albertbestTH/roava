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
  const regionGroups = Array.from(new Set(provinces.map(({ province }) => province.region)))
    .map((region) => ({
      region,
      provinces: provinces.filter(({ province }) => province.region === region),
    }))
    .filter((group) => group.provinces.length > 0);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <section className="roava-shell routes-page-hero provinces-page-hero">
          <p>Province Discovery</p>
          <h1>ค้นพบจังหวัดสำหรับ Road Trip</h1>
          <span>มีทั้งหมด {provinces.length} จังหวัด จัดกลุ่มตาม 6 ภูมิภาคของ Roava เพื่อให้เลือกพื้นที่ออกเดินทางได้ง่ายขึ้น</span>
        </section>
        <section className="roava-shell routes-grid-section">
          {regionGroups.length > 0 ? (
            <div className="discovery-group-list">
              {regionGroups.map((group) => (
                <section className="discovery-group-block" key={group.region}>
                  <div className="discovery-group-heading">
                    <div>
                      <h3>{group.region}</h3>
                      <span>จังหวัดใน{group.region}ที่เชื่อมกับเส้นทางและสถานที่ของ Roava</span>
                    </div>
                    <b>{group.provinces.length} จังหวัด</b>
                  </div>
                  <div className="provinces-page-grid">
                    {group.provinces.map(({ province, stats }) => <ProvinceCard key={province.slug} province={province} stats={stats} />)}
                  </div>
                </section>
              ))}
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
