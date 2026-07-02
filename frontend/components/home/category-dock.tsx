import type { LucideIcon } from "lucide-react";
import { CategoryShortcut } from "@/components/category/category-shortcut";

export interface CategoryDockItem {
  id: string;
  icon: LucideIcon;
  label: string;
  subLabel: string;
}

export function CategoryDock({ shortcuts }: { shortcuts: CategoryDockItem[] }) {
  return (
    <div className="category-dock" aria-label="หมวดหมู่สถานที่">
      {shortcuts.map((category) => (
        <CategoryShortcut key={category.id} icon={category.icon} label={category.label} subLabel={category.subLabel} />
      ))}
    </div>
  );
}
