import { PlaceCard } from "@/components/place";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getCategories, getPlaces, getProvinces } from "@/lib/mock-db";
import { roavaStyles } from "../roava-styles";

type PlacesPageProps = {
  searchParams?: Promise<{ category?: string; province?: string }>;
};

function placesHref(filters: { category?: string; province?: string }) {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.province) params.set("province", filters.province);
  const query = params.toString();
  return "/places" + (query ? "?" + query : "");
}

export default async function PlacesPage({ searchParams }: PlacesPageProps) {
  const params = await searchParams;
  const categories = getCategories().filter((category) => category.id !== "route");
  const provinces = getProvinces();
  const places = getPlaces();
  const selectedCategory = categories.find((category) => category.id === params?.category)?.id;
  const selectedProvince = provinces.find((province) => province.slug === params?.province);
  const provinceById = new Map(provinces.map((province) => [province.id, province]));
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const filteredPlaces = places.filter((place) => {
    const matchesCategory = selectedCategory ? place.category === selectedCategory : true;
    const matchesProvince = selectedProvince ? place.provinceId === selectedProvince.id : true;
    return matchesCategory && matchesProvince;
  });
  const placeGroups = categories
    .map((category) => ({
      category,
      places: filteredPlaces.filter((place) => place.category === category.id),
    }))
    .filter((group) => group.places.length > 0);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <section className="roava-shell routes-page-hero places-page-hero">
          <p>Place Discovery</p>
          <h1>สถานที่สำหรับ Road Trip</h1>
          <span>พบ {filteredPlaces.length} จากทั้งหมด {places.length} สถานที่ จัดกลุ่มตามหมวดหมู่ที่มีอยู่ในข้อมูล Roava</span>
        </section>
        <section className="roava-shell places-filter-section">
          <div className="place-filter-panel panel">
            <div>
              <p>หมวดหมู่</p>
              <div className="place-filter-row">
                <a className={!selectedCategory ? "active" : undefined} href={placesHref({ province: selectedProvince?.slug })}>ทั้งหมด</a>
                {categories.map((category) => (
                  <a key={category.id} className={selectedCategory === category.id ? "active" : undefined} href={placesHref({ category: category.id, province: selectedProvince?.slug })}>{category.shortLabelTh ?? category.labelTh}</a>
                ))}
              </div>
            </div>
            <div>
              <p>จังหวัด</p>
              <div className="place-filter-row">
                <a className={!selectedProvince ? "active" : undefined} href={placesHref({ category: selectedCategory })}>ทั้งหมด</a>
                {provinces.map((province) => (
                  <a key={province.id} className={selectedProvince?.slug === province.slug ? "active" : undefined} href={placesHref({ category: selectedCategory, province: province.slug })}>{province.nameTh}</a>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section className="roava-shell routes-grid-section">
          {placeGroups.length > 0 ? (
            <div className="discovery-group-list">
              {placeGroups.map(({ category, places: groupPlaces }) => (
                <section className="discovery-group-block" key={category.id}>
                  <div className="discovery-group-heading">
                    <div>
                      <h3>{category.labelTh}</h3>
                      <span>{category.description ?? "สถานที่ในหมวดหมู่นี้"}</span>
                    </div>
                    <b>{groupPlaces.length} สถานที่</b>
                  </div>
                  <div className="places-page-grid">
                    {groupPlaces.map((place) => <PlaceCard key={place.slug} place={place} categoryLabel={categoryById.get(place.category)?.labelTh} />)}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="place-empty-state panel">
              <p>ไม่พบสถานที่</p>
              <h2>ยังไม่มีสถานที่ที่ตรงกับตัวกรองนี้</h2>
              <span>ลองเลือกหมวดหมู่หรือจังหวัดอื่นจากตัวกรองด้านบน</span>
              <a className="primary-button" href="/places">ล้างตัวกรอง</a>
            </div>
          )}
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
