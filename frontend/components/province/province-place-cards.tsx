import { ArrowRight, ListPlus, MapPinned, Tag } from "lucide-react";
import type { CSSProperties } from "react";
import type { Province } from "@/types/province";
import type { Place } from "@/types/place";
import { getProvinceCategoryLabel } from "./province-category-cards";

const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
  gap: 16,
};

const cardStyle: CSSProperties = {
  display: "grid",
  minHeight: 390,
  border: "1px solid rgba(223,229,223,.95)",
  borderRadius: 18,
  background: "rgba(255,255,255,.96)",
  boxShadow: "0 18px 40px rgba(23,35,31,.09)",
  color: "inherit",
  overflow: "hidden",
};

const visualStyle: CSSProperties = {
  position: "relative",
  minHeight: 136,
  background:
    "radial-gradient(circle at 24% 30%, rgba(243,155,50,.32), transparent 20%), radial-gradient(circle at 78% 22%, rgba(255,255,255,.66), transparent 24%), linear-gradient(135deg, #f3efe3 0%, #cfe3d4 44%, #165f43 100%)",
  overflow: "hidden",
};

const imageStyle: CSSProperties = {
  width: "100%",
  height: 136,
  objectFit: "cover",
};

const markerStyle: CSSProperties = {
  position: "absolute",
  left: "50%",
  top: "48%",
  display: "grid",
  placeItems: "center",
  width: 46,
  height: 46,
  border: "4px solid rgba(255,255,255,.78)",
  borderRadius: "50% 50% 50% 12px",
  background: "#165f43",
  color: "white",
  boxShadow: "0 18px 34px rgba(23,35,31,.22)",
  transform: "translate(-50%, -50%) rotate(-45deg)",
};

const markerIconStyle: CSSProperties = {
  transform: "rotate(45deg)",
};

const bodyStyle: CSSProperties = {
  display: "grid",
  gap: 13,
  padding: 18,
};

const titleStyle: CSSProperties = {
  margin: 0,
  color: "var(--slate)",
  fontSize: 20,
  lineHeight: 1.25,
};

const descriptionStyle: CSSProperties = {
  margin: 0,
  color: "var(--muted)",
  fontSize: 13,
  lineHeight: 1.65,
};

const metaStyle: CSSProperties = {
  display: "grid",
  gap: 9,
};

const metaItemStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "28px 1fr",
  gap: 9,
  alignItems: "center",
  color: "var(--muted)",
  fontSize: 12,
  fontWeight: 850,
};

const iconStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 28,
  height: 28,
  borderRadius: 10,
  background: "#e7f2eb",
  color: "var(--forest)",
};

const chipRowStyle: CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 8,
};

const chipStyle: CSSProperties = {
  borderRadius: 999,
  background: "#f8f7f2",
  color: "var(--forest)",
  padding: "8px 10px",
  fontSize: 12,
  fontWeight: 850,
};

const actionRowStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr",
  gap: 10,
  marginTop: "auto",
};

export interface ProvincePlaceCardsProps {
  places: Place[];
  province: Province;
}

function isSafeLocalPlaceImagePath(path: string | undefined): path is string {
  if (!path) return false;
  if (!path.startsWith("/") || path.startsWith("//")) return false;
  if (path.includes("://") || path.startsWith("/maps/")) return false;
  return /\.(avif|jpe?g|png|webp)$/i.test(path.split("?")[0]);
}

function getSafeLocalPlaceImage(place: Place): string | undefined {
  return [place.coverImageUrl, ...place.galleryImageUrls].find(isSafeLocalPlaceImagePath);
}

function getPlaceDescription(place: Place): string {
  return place.shortDescription ?? place.roadTripNotes ?? "สถานที่นี้เหมาะสำหรับใช้เป็นจุดแวะในแผนทริปของจังหวัดนี้";
}

function getPlaceTags(place: Place): string[] {
  const categoryLabel = getProvinceCategoryLabel(place.category);
  return [categoryLabel, ...place.tags].filter(Boolean).slice(0, 3);
}

function PlaceVisual({ imagePath, place, province }: { imagePath?: string; place: Place; province: Province }) {
  if (imagePath) {
    return <img className="province-polish-visual" src={imagePath} alt={`${place.nameTh} ใน${province.nameTh}`} style={imageStyle} />;
  }

  return (
    <div aria-hidden="true" className="province-polish-visual" style={visualStyle}>
      <span style={markerStyle}><MapPinned size={21} style={markerIconStyle} /></span>
    </div>
  );
}

export function ProvincePlaceCards({ places, province }: ProvincePlaceCardsProps) {
  if (places.length === 0) {
    return <div className="province-empty-panel panel">ยังไม่มีสถานที่ที่เชื่อมกับจังหวัดนี้</div>;
  }

  return (
    <div style={gridStyle}>
      {places.map((place) => {
        const categoryLabel = getProvinceCategoryLabel(place.category);
        const tags = getPlaceTags(place);
        const imagePath = getSafeLocalPlaceImage(place);

        return (
          <article className="province-polish-card" key={place.slug} style={cardStyle}>
            <PlaceVisual imagePath={imagePath} place={place} province={province} />
            <div style={bodyStyle}>
              <div>
                <h3 style={titleStyle}>{place.nameTh}</h3>
                <p style={descriptionStyle}>{getPlaceDescription(place)}</p>
              </div>
              <div style={metaStyle}>
                <span style={metaItemStyle}><span aria-hidden="true" style={iconStyle}><Tag size={15} /></span>{categoryLabel}</span>
                <span style={metaItemStyle}><span aria-hidden="true" style={iconStyle}><MapPinned size={15} /></span>{place.address ?? province.nameTh}</span>
              </div>
              <div style={chipRowStyle}>
                {tags.map((tag) => (
                  <span key={tag} style={chipStyle}>{tag}</span>
                ))}
              </div>
              <div style={actionRowStyle}>
                <a className="primary-button" href={`/places/${place.slug}`}>ดูสถานที่ <ArrowRight size={16} /></a>
                <a className="secondary-button" href={`/planner?destination=${province.slug}`}><ListPlus size={16} /> เริ่มวางแผน</a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
