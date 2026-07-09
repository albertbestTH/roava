import { ArrowRight, Camera, Coffee, Fuel, Landmark, MapPinned, Mountain, Tent, Users } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { Category, PlaceCategoryId } from "@/types/category";
import type { Place } from "@/types/place";

const categoryMeta: Record<Exclude<PlaceCategoryId, "route">, { helper: string; icon: ReactNode; label: string; useCase: string }> = {
  cafe: {
    helper: "จุดพักระหว่างทาง คาเฟ่ และมุมแวะชิลที่ช่วยให้ทริปไม่เร่งเกินไป",
    icon: <Coffee size={21} />,
    label: "คาเฟ่",
    useCase: "เหมาะสำหรับพักรถ",
  },
  camping: {
    helper: "ลานกางเต็นท์และที่พักสายธรรมชาติสำหรับทริปค้างคืน",
    icon: <Tent size={21} />,
    label: "แคมป์",
    useCase: "เหมาะสำหรับค้างคืน",
  },
  community: {
    helper: "ชุมชน หมู่บ้าน และจุดหมายท้องถิ่นที่ทำให้ทริปมีเรื่องเล่า",
    icon: <Users size={21} />,
    label: "ชุมชน",
    useCase: "เหมาะสำหรับเที่ยวช้า ๆ",
  },
  fuel: {
    helper: "จุดเติมน้ำมันและจุดพักรถที่ช่วยให้วางแผนเส้นทางได้มั่นใจขึ้น",
    icon: <Fuel size={21} />,
    label: "ปั๊มน้ำมัน",
    useCase: "เหมาะสำหรับเช็กระยะทาง",
  },
  photo_spot: {
    helper: "จุดถ่ายรูปและเช็กอินที่เหมาะกับการหยุดพักระหว่างทริป",
    icon: <Camera size={21} />,
    label: "จุดถ่ายรูป",
    useCase: "เหมาะสำหรับแวะสั้น ๆ",
  },
  temple: {
    helper: "วัดและสถานที่วัฒนธรรมที่เพิ่มมิติให้การเดินทาง",
    icon: <Landmark size={21} />,
    label: "วัด",
    useCase: "เหมาะสำหรับสายวัฒนธรรม",
  },
  viewpoint: {
    helper: "จุดชมวิวและถนนสวยสำหรับสายขับรถเที่ยว",
    icon: <Mountain size={21} />,
    label: "จุดชมวิว",
    useCase: "เหมาะสำหรับโร้ดทริป",
  },
};

const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
  gap: 15,
  padding: 18,
};

const cardStyle: CSSProperties = {
  position: "relative",
  display: "grid",
  gap: 14,
  minHeight: 214,
  border: "1px solid rgba(223,229,223,.95)",
  borderRadius: 18,
  background: "linear-gradient(180deg, rgba(255,255,255,.98), rgba(248,247,242,.95))",
  boxShadow: "0 18px 38px rgba(23,35,31,.09)",
  color: "inherit",
  overflow: "hidden",
  padding: 18,
};

const cardAccentStyle: CSSProperties = {
  position: "absolute",
  inset: "auto -22px -46px auto",
  width: 120,
  height: 120,
  borderRadius: "50%",
  background: "rgba(22,95,67,.08)",
};

const headerStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 14,
};

const iconStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 48,
  height: 48,
  borderRadius: 16,
  background: "#e7f2eb",
  color: "var(--forest)",
  boxShadow: "inset 0 0 0 1px rgba(22,95,67,.08)",
};

const countStyle: CSSProperties = {
  borderRadius: 999,
  background: "#f8f7f2",
  color: "var(--forest)",
  padding: "8px 10px",
  fontSize: 12,
  fontWeight: 900,
  whiteSpace: "nowrap",
};

const titleStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  display: "block",
  color: "var(--slate)",
  fontSize: 20,
  lineHeight: 1.18,
};

const helperStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  margin: 0,
  color: "var(--muted)",
  fontSize: 13,
  lineHeight: 1.65,
};

const useCaseStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 900,
};

const footerStyle: CSSProperties = {
  position: "relative",
  zIndex: 1,
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
  marginTop: "auto",
  color: "var(--forest)",
  fontSize: 13,
  fontWeight: 900,
};

export interface ProvinceCategoryCardsProps {
  categories: Category[];
  places: Place[];
  provinceSlug: string;
}

export function getProvinceCategoryLabel(categoryId: PlaceCategoryId): string {
  return categoryId === "route" ? "เส้นทาง" : categoryMeta[categoryId]?.label ?? "สถานที่";
}

function getProvinceCategoryHelper(category: Category): string {
  if (category.id === "route") return "เส้นทาง Road Trip ที่คัดไว้สำหรับเริ่มวางแผน";
  return categoryMeta[category.id]?.helper ?? category.description ?? "สถานที่ในหมวดนี้ที่เหมาะกับการวางแผนทริป";
}

export function ProvinceCategoryCards({ categories, places, provinceSlug }: ProvinceCategoryCardsProps) {
  const visibleCategories = categories.filter((category) => category.id !== "route");

  if (visibleCategories.length === 0) {
    return <div className="province-empty-panel panel">ยังไม่มีหมวดหมู่สถานที่สำหรับจังหวัดนี้</div>;
  }

  return (
    <div className="panel" style={gridStyle}>
      {visibleCategories.map((category) => {
        const meta = categoryMeta[category.id as Exclude<PlaceCategoryId, "route">];
        const placeCount = places.filter((place) => place.category === category.id).length;
        const label = meta?.label ?? category.labelEn;

        return (
          <a className="province-polish-card" key={category.id} href={"/places?category=" + category.id + "&province=" + provinceSlug} style={cardStyle}>
            <span aria-hidden="true" style={cardAccentStyle} />
            <span style={headerStyle}>
              <span aria-hidden="true" style={iconStyle}>{meta?.icon ?? <MapPinned size={21} />}</span>
              <span style={countStyle}>{placeCount} สถานที่</span>
            </span>
            <span>
              <b style={titleStyle}>{label}</b>
              <p style={helperStyle}>{getProvinceCategoryHelper(category)}</p>
            </span>
            <span style={useCaseStyle}>{meta?.useCase ?? "เหมาะสำหรับวางแผนทริป"}</span>
            <span style={footerStyle}>ดูทั้งหมด <ArrowRight size={15} /></span>
          </a>
        );
      })}
    </div>
  );
}
