export type PlannerEntityType = "route" | "place";

export interface PlannerItemInput {
  entityType: PlannerEntityType;
  entityId: string;
  slug: string;
  title: string;
  subtitle?: string;
  image?: string;
  sourcePath: string;
}

export interface PlannerCatalogItem extends PlannerItemInput {
  meta?: string;
  description?: string;
}

export interface PlannerDraftItem extends PlannerItemInput {
  id: string;
  order: number;
  addedAt: string;
}

export interface PlannerDraft {
  id: string;
  name: string;
  durationDays: number;
  items: PlannerDraftItem[];
  createdAt: string;
  updatedAt: string;
}

export type PlannerAddStatus = "added" | "duplicate";
