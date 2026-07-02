import { getCategories, getRoutes } from "@/lib/mock-db";
import { getCategoryIcon } from "@/components/category/category-icon";
import { MobileHomePreview } from "@/components/mobile/mobile-home-preview";
import { MobilePlannerPreview } from "@/components/mobile/mobile-planner-preview";
import type { MobileCategoryItem, PlannerStopItem } from "@/components/mobile/mobile-types";
import type { PlaceCategoryId } from "@/types/category";
import { roavaStyles } from "../roava-styles";

const categoryData = getCategories();
const mobileCategoryIds = ["route", "cafe", "camping", "photo_spot", "viewpoint"] as const satisfies readonly PlaceCategoryId[];
const mobileCategoryFallbacks: Record<(typeof mobileCategoryIds)[number], string> = {
  route: "เส้นทาง",
  cafe: "คาเฟ่",
  camping: "แคมป์",
  photo_spot: "จุดถ่ายรูป",
  viewpoint: "จุดชมวิว",
};
const categories: MobileCategoryItem[] = mobileCategoryIds.map((id) => {
  const category = categoryData.find((item) => item.id === id);
  return {
    id,
    icon: category ? getCategoryIcon(category.iconKey) : getCategoryIcon("route"),
    label: category?.shortLabelTh ?? category?.labelTh ?? mobileCategoryFallbacks[id],
  };
});
const routes = getRoutes();
const plannerStops: PlannerStopItem[] = [
  { id: "start", roleLabel: "จุดเริ่มต้น", name: "เชียงใหม่" },
  { id: "stop-1", roleLabel: "จุดแวะ 1", name: "ปาย" },
  { id: "stop-2", roleLabel: "จุดแวะ 2", name: "ปางอุ๋ง" },
  { id: "destination", roleLabel: "จุดหมาย", name: "แม่ฮ่องสอน" },
];

export default function MobilePreviewPage() {
  return <><style dangerouslySetInnerHTML={{ __html: roavaStyles }} /><main className="mobile-preview-page"><div className="mobile-preview-stage"><MobileHomePreview categories={categories} routes={routes} /><MobilePlannerPreview stops={plannerStops} /></div></main></>;
}
