import type { LucideIcon } from "lucide-react";

export interface MobileCategoryItem {
  id: string;
  icon: LucideIcon;
  label: string;
}

export interface PlannerStopItem {
  id: string;
  roleLabel: string;
  name: string;
}
