import { getCategories, getPlaces, getRoutes } from "@/lib/mock-db";
import { MoreCategoryIcon, getCategoryIcon } from "@/components/category/category-icon";
import { HeroSection } from "@/components/home/hero-section";
import type { CategoryDockItem } from "@/components/home/category-dock";
import { MapPreviewSection } from "@/components/home/map-preview-section";
import { PrototypeOverviewSection } from "@/components/home/prototype-overview-section";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import type { PlaceCategoryId } from "@/types/category";
import { roavaStyles } from "./roava-styles";

const categoryData = getCategories();
const categoryShortcuts: CategoryDockItem[] = [
  ...categoryData.slice(0, 6).map((category) => ({
    id: category.id,
    icon: getCategoryIcon(category.iconKey),
    label: category.labelTh,
    subLabel: category.labelEn,
  })),
  { id: "more", icon: MoreCategoryIcon, label: "เพิ่มเติม", subLabel: "More" },
];
const routes = getRoutes().slice(0, 3);
const mapPlaces = getPlaces().slice(0, 8);

function categoryLabel(id: PlaceCategoryId, fallback: string, options?: { short?: boolean }) {
  const category = categoryData.find((item) => item.id === id);
  return (options?.short ? category?.shortLabelTh : undefined) ?? category?.labelTh ?? fallback;
}

const mapFilterLabels = [
  "ทั้งหมด",
  categoryLabel("route", "เส้นทาง", { short: true }),
  "สถานที่",
  categoryLabel("cafe", "คาเฟ่"),
  categoryLabel("camping", "ลานกางเต็นท์"),
  categoryLabel("viewpoint", "จุดชมวิว"),
];

export default function HomePage() {
  return <><style dangerouslySetInnerHTML={{ __html: roavaStyles }} /><main className="roava-page"><SiteHeader /><HeroSection categoryShortcuts={categoryShortcuts} /><MapPreviewSection filters={mapFilterLabels} places={mapPlaces} routes={routes} /><PrototypeOverviewSection /><SiteFooter /></main></>;
}
