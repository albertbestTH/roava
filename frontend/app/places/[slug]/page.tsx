import { PlaceAmenities, PlaceDetails, PlaceHero, PlaceMapPreview, PlaceNotFound, PlaceOpeningHours, PlaceVerificationPanel } from "@/components/place";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { getCategories, getPlaceBySlug, getProvinces } from "@/lib/mock-db";
import type { Place } from "@/types/place";
import { roavaStyles } from "../../roava-styles";

type PlaceDetailPageProps = {
  params: Promise<{ slug: string }>;
};

function createGoogleMapsUrl(place: Place, provinceName?: string) {
  const query = typeof place.latitude === "number" && typeof place.longitude === "number"
    ? place.latitude + "," + place.longitude
    : [place.nameTh, provinceName].filter(Boolean).join(" ");
  const params = new URLSearchParams({ api: "1", query });
  return "https://www.google.com/maps/search/?" + params.toString();
}

export default async function PlaceDetailPage({ params }: PlaceDetailPageProps) {
  const { slug } = await params;
  const place = getPlaceBySlug(slug);

  if (!place) {
    return <><style dangerouslySetInnerHTML={{ __html: roavaStyles }} /><main className="roava-page"><SiteHeader /><PlaceNotFound /><SiteFooter /></main></>;
  }

  const province = getProvinces().find((item) => item.id === place.provinceId);
  const category = getCategories().find((item) => item.id === place.category);
  const categoryLabel = category?.labelTh ?? place.category;
  const googleMapsUrl = createGoogleMapsUrl(place, province?.nameTh);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: roavaStyles }} />
      <main className="roava-page">
        <SiteHeader />
        <PlaceHero place={place} categoryLabel={categoryLabel} provinceName={province?.nameTh} googleMapsUrl={googleMapsUrl} />
        <section className="roava-shell route-detail-layout place-detail-layout">
          <div className="route-detail-main">
            <PlaceDetails place={place} categoryLabel={categoryLabel} provinceName={province?.nameTh} />
            <PlaceOpeningHours place={place} />
            <PlaceAmenities tags={place.tags} />
            <PlaceMapPreview place={place} googleMapsUrl={googleMapsUrl} />
          </div>
          <PlaceVerificationPanel place={place} />
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
