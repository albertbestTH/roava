export type PlaceCategoryId =
  | "route"
  | "cafe"
  | "camping"
  | "photo_spot"
  | "viewpoint"
  | "fuel"
  | "temple"
  | "community";

export type CategoryIconKey =
  | "route"
  | "coffee"
  | "tent"
  | "camera"
  | "mountain"
  | "fuel"
  | "temple"
  | "users";

export interface Category {
  id: PlaceCategoryId;
  slug: string;
  labelTh: string;
  shortLabelTh?: string;
  labelEn: string;
  iconKey: CategoryIconKey;
  description?: string;
}
