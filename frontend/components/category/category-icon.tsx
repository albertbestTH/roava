import { Camera, Coffee, Fuel, Landmark, Mountain, Route, Tent, Users, MoreHorizontal } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { CategoryIconKey } from "@/types/category";

const categoryIconMap: Record<CategoryIconKey, LucideIcon> = {
  route: Route,
  coffee: Coffee,
  tent: Tent,
  camera: Camera,
  mountain: Mountain,
  fuel: Fuel,
  temple: Landmark,
  users: Users,
};

export const MoreCategoryIcon = MoreHorizontal;

export function getCategoryIcon(iconKey: CategoryIconKey) {
  return categoryIconMap[iconKey];
}
