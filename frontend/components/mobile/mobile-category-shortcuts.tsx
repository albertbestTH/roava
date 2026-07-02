import type { MobileCategoryItem } from "./mobile-types";

export function MobileCategoryShortcuts({ categories }: { categories: MobileCategoryItem[] }) {
  return <div className="phone-cats">{categories.map((category) => <div key={category.id}><category.icon /><span>{category.label}</span></div>)}</div>;
}
