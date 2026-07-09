import { Camera, Coffee, Fuel, Landmark, MapPinned, Mountain, Tent, Users } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { PlaceCategoryId, Category } from "@/types/category";
import type { Place } from "@/types/place";

const categoryMeta: Record<Exclude<PlaceCategoryId, "route">, { helper: string; icon: ReactNode; label: string }> = {
  cafe: {
    helper: "จุดพักระหว่างทาง คาเฟ่ และมุมแวะชิลในจังหวัดนี้",
    icon: <Coffee size={20} />,
    label: "คาเฟ่",
  },
  camping: {
    helper: "ลานกางเต็นท์และที่พักสายธรรมชาติสำหรับทริปค้างคืน",
    icon: <Tent size={20} />,
    label: "แคมป์",
  },
  community: {
    helper: "ชุมชน หมู่บ้าน และจุดหมายท้องถิ่นที่ควรแวะ",
    icon: <Users size={20} />,
    label: "ชุมชน",
  },
  fuel: {
    helper: "จุดเติมน้ำมันและจุดพักรถที่ช่วยให้วางแผนเส้นทางง่ายขึ้น",
    icon: <Fuel size={20} />,
    label: "ปั๊มน้ำมัน",
  },
  photo_spot: {
    helper: "จุดถ่ายรูปและเช็กอินที่เหมาะกับการหยุดพักระหว่างทริป",
    icon: <Camera size={20} />,
    label: "จุดถ่ายรูป",
  },
  temple: {
    helper: "วัดและสถานที่วัฒนธรรมที่เพิ่มมิติให้การเดินทาง",
    icon: <Landmark size={20} />,
    label: "วัด",
  },
  viewpoint: {
    helper: "จุดชมวิวและถนนสวยสำหรับสายขับรถเที่ยว",
    icon: <Mountain size={20} />,
    label: "จุดชมวิว",
  },
};

const gridStyle: CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
  gap: 14,
  padding: 18,
};

const cardStyle: CSSProperties = {
  display: "grid",
  gap: 14,
  minHeight: 178,
  border: "1px solid rgba(223,229,223,.95)",
  borderRadius: 16,
  background: "linear-gradient(180deg, rgba(255,255,255,.98), rgba(248,247,242,.94))",
  boxShadow: "0 16px 34px rgba(23,35,31,.08)",
  color: "inherit",
  padding: 18,
};

const iconStyle: CSSProperties = {
  display: "grid",
  placeItems: "center",
  width: 44,
  height: 44,
  borderRadius: 15,
  background: "#e7f2eb",
  color: "var(--forest)",
};

const titleStyle: CSSProperties = {
  display: "block",
  color: "var(--slate)",
  fontSize: 19,
  lineHeight: 1.2,
};

const helperStyle: CSSProperties = {
  margin: 0,
  color: "var(--muted)",
  fontSize: 13,
  lineHeight: 1.6,
};

const footerStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 12,
  marginTop: "auto",
  color: "var(--forest)",
  fontSize: 12,
  fontWeight: 900,
};

const countStyle: CSSProperties = {
  borderRadius: 999,
  background: "#f8f7f2",
  padding: "8px 10px",
};

export interface ProvinceCategoryCardsProps {
  categories: Category[];
  places: Place[];
  provinceSlug: string;
}

export function getProvinceCategoryLabel(categoryId: PlaceCategoryId): string {
  return categoryId === "route" ? "เส้นทาง" : categoryMeta[categoryId]?.label ?? "สถานที่";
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
          <a key={category.id} href={"/places?category=" + category.id + "&province=" + provinceSlug} style={cardStyle}>
            <span aria-hidden="true" style={iconStyle}>{meta?.icon ?? <MapPinned size={20} />}</span>
            <span>
              <b style={titleStyle}>{label}</b>
              <p style={helperStyle}>{meta?.helper ?? "สถานที่ในหมวดนี้ที่เหมาะกับการวางแผนทริป"}</p>
            </span>
            <span style={footerStyle}>
              <span style={countStyle}>{placeCount} สถานที่</span>
              <span>ดูทั้งหมด →</span>
            </span>
          </a>
        );
      })}
    </div>
  );
}
