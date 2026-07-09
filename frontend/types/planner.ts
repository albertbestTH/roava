export type PlannerEntityType = "route" | "place";
export type PlannerDraftVersion = 3;
export type PlannerMigrationStatus = "fresh" | "current" | "migrated_flat_v1" | "migrated_travel_dates";
export type PlannerTravelStyle = "scenic" | "weekend" | "nature" | "culture" | "coastal" | "mountain";

export interface PlannerItemInput {
  entityType: PlannerEntityType;
  entityId: string;
  slug: string;
  title: string;
  subtitle?: string;
  image?: string;
  sourcePath: string;
}

export interface PlannerRouteImportStop extends PlannerItemInput {
  stopId: string;
  dayNumber: number;
  order: number;
  estimatedArrivalTime?: string;
  note?: string;
}

export interface PlannerRouteImportDay {
  dayNumber: number;
  title?: string;
  summary?: string;
  estimatedDistanceKm?: number;
  estimatedDurationMinutes?: number;
  stops: PlannerRouteImportStop[];
}

export interface PlannerRouteImportPlan {
  routeItem: PlannerItemInput;
  routeTitle: string;
  routeSubtitle?: string;
  durationDays: number;
  days: PlannerRouteImportDay[];
}

export interface PlannerCatalogItem extends PlannerItemInput {
  meta?: string;
  description?: string;
  provinceIds?: string[];
  provinceNames?: string[];
  region?: string;
  durationDays?: number;
  tags?: string[];
  importPlan?: PlannerRouteImportPlan;
}

export interface PlannerProvinceOption {
  id: string;
  slug: string;
  name: string;
  region: string;
}

export interface PlannerDraftItem extends PlannerItemInput {
  id: string;
  order: number;
  addedAt: string;
}

export interface PlannerDay {
  dayNumber: number;
  items: PlannerDraftItem[];
}

export interface PlannerDraft {
  version: PlannerDraftVersion;
  id: string;
  name: string;
  startingProvinceId: string;
  startingPoint: string;
  departureDate: string;
  returnDate: string;
  durationDays: number;
  days: PlannerDay[];
  /**
   * Compatibility aggregate used by existing planner badges and duplicate checks.
   * The day timeline is the source of truth for ordering in Planner-02+.
   */
  items: PlannerDraftItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PlannerDraftReadResult {
  draft: PlannerDraft;
  migrationStatus: PlannerMigrationStatus;
  hasStoredDraft: boolean;
}

export interface PlannerRouteImportResult {
  draft: PlannerDraft;
  importedCount: number;
  skippedDuplicateCount: number;
  durationExtended: boolean;
  durationDays: number;
}

export type PlannerAddStatus = "added" | "duplicate";
