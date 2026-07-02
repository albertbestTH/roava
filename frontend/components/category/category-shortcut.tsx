import type { LucideIcon } from "lucide-react";

export interface CategoryShortcutProps {
  icon: LucideIcon;
  label: string;
  subLabel: string;
}

export function CategoryShortcut({ icon: Icon, label, subLabel }: CategoryShortcutProps) {
  return <div><Icon /><b>{label}</b><span>{subLabel}</span></div>;
}
