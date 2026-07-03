# Roava Data Contracts

Version: 0.1
Sprint: 02.5 Product Alignment Reset
Status: Source of truth
Last updated: 3 July 2026

## Purpose

These are reusable TypeScript-style data contracts for mock data and later Supabase-backed data. They are not application implementation code.

Architecture rules:

- Route pages must use reusable route data.
- Place pages must use reusable place data.
- UI components must not contain hardcoded domain data.
- Slugs must identify public detail pages.
- Mock data must follow the same contracts that Supabase will later use.
- UI must be replaceable from mock data to Supabase without rewriting the page structure.
- Routes and places must be separate entities.
- A route contains ordered references to places or route stops.
- Verification information must include status and last-verified timestamp.

## PlaceCategory

~~~typescript
type PlaceCategory =
  | "cafe"
  | "viewpoint"
  | "camping"
  | "photo_spot"
  | "fuel"
  | "temple"
  | "community"
  | "restaurant"
  | "service"
  | "other";
~~~

Purpose:

Defines the main category used for filtering, display, icons, and route planning context.

## Province

~~~typescript
type Province = {
  id: string;
  slug: string;
  nameTh: string;
  nameEn: string;
  region: string;
  description?: string;
  coverImageUrl?: string;
  isActive: boolean;
};
~~~

Important fields:

- id: Internal stable identifier.
- slug: Public URL identifier for province detail pages.
- nameTh and nameEn: Display names.
- region: Supports regional browsing and filters.
- isActive: Controls whether the province is visible in MVP discovery.

Province dataset provenance:

- Foundation-Data-01B does not change the Province record contract.
- Dataset-level source metadata may be exported separately from data/thailand/province-provenance.ts.
- Province records should not receive descriptions, images, coordinates, or statistics unless a verified source exists.

## Place

~~~typescript
type Place = {
  id: string;
  slug: string;
  nameTh: string;
  nameEn?: string;
  provinceId: string;
  category: PlaceCategory;
  tags: string[];
  latitude?: number;
  longitude?: number;
  address?: string;
  shortDescription?: string;
  roadTripNotes?: string;
  coverImageUrl?: string;
  galleryImageUrls: string[];
  contactUrl?: string;
  verification: DataVerification;
  isPublished: boolean;
};
~~~

Important fields:

- slug: Public URL identifier for place detail pages.
- provinceId: Connects place to Province.
- category and tags: Power filtering and category shortcuts.
- latitude and longitude: Required before map export can be fully reliable.
- roadTripNotes: Captures traveler-specific usefulness, not generic review text.
- verification: Shows current status and data freshness.

## RouteStop

~~~typescript
type RouteStop = {
  id: string;
  placeId?: string;
  customName?: string;
  order: number;
  dayNumber?: number;
  estimatedArrivalTime?: string;
  estimatedStopDurationMinutes?: number;
  note?: string;
};
~~~

Important fields:

- placeId: References a reusable Place when the stop is a known place.
- customName: Allows planner-only stops before a place entity exists.
- order: Determines route sequence.
- dayNumber: Groups stops into RouteDay.

## RouteDay

~~~typescript
type RouteDay = {
  dayNumber: number;
  title?: string;
  summary?: string;
  stopIds: string[];
  estimatedDistanceKm?: number;
  estimatedDurationMinutes?: number;
};
~~~

Important fields:

- dayNumber: Supports multi-day route display.
- stopIds: Ordered references to RouteStop records.
- estimatedDistanceKm and estimatedDurationMinutes: Help users evaluate feasibility.

## Route

~~~typescript
type Route = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  provinceIds: string[];
  region?: string;
  tags: string[];
  coverImageUrl?: string;
  summary?: string;
  days: RouteDay[];
  stops: RouteStop[];
  estimatedDistanceKm?: number;
  estimatedDurationMinutes?: number;
  recommendedVehicleTypes: Array<"motorcycle" | "car" | "camper" | "any">;
  verification: DataVerification;
  isPublished: boolean;
};
~~~

Important fields:

- slug: Public URL identifier for route detail pages.
- provinceIds: Supports province discovery and route filtering.
- days and stops: Separate route structure from place data.
- recommendedVehicleTypes: Keeps motorcycle focus while allowing later extension.
- verification: Shows route data freshness.

## ReadyToGoItem

~~~typescript
type ReadyToGoItem = {
  id: string;
  routeId?: string;
  placeId?: string;
  label: string;
  description?: string;
  status: "ready" | "check" | "warning" | "unknown";
  priority: "low" | "medium" | "high";
};
~~~

Important fields:

- routeId or placeId: Connects checklist item to the relevant entity.
- status: Drives visual readiness indicators.
- priority: Helps sort critical checks first.

## User

~~~typescript
type User = {
  id: string;
  displayName: string;
  email?: string;
  avatarUrl?: string;
  role: "traveler" | "admin";
  createdAt: string;
};
~~~

Important fields:

- role: Controls admin access.
- email: May come from authentication provider.
- createdAt: Useful for account lifecycle and moderation.

## Favorite

~~~typescript
type Favorite = {
  id: string;
  userId: string;
  targetType: "place" | "route";
  targetId: string;
  createdAt: string;
};
~~~

Important fields:

- targetType and targetId: Allow saving both places and routes with one contract.
- userId: Ties favorite to logged-in user.

## SavedRoute

~~~typescript
type SavedRoute = {
  id: string;
  userId: string;
  routeId?: string;
  title: string;
  stops: RouteStop[];
  createdAt: string;
  updatedAt: string;
};
~~~

Important fields:

- routeId: Optional reference to a published route used as starting point.
- stops: User-customized ordered stops.
- updatedAt: Supports draft recovery and sorting.

## PlannerDraft

~~~typescript
type PlannerEntityType = "route" | "place";
type PlannerDraftVersion = 2;
type PlannerMigrationStatus = "fresh" | "current" | "migrated_flat_v1";

type PlannerDraftItem = {
  id: string;
  entityType: PlannerEntityType;
  entityId: string;
  slug: string;
  title: string;
  subtitle?: string;
  image?: string;
  sourcePath: string;
  order: number;
  addedAt: string;
};

type PlannerDay = {
  dayNumber: number;
  items: PlannerDraftItem[];
};

type PlannerDraft = {
  version: PlannerDraftVersion;
  id: string;
  name: string;
  startingPoint: string;
  durationDays: number;
  days: PlannerDay[];
  items: PlannerDraftItem[];
  createdAt: string;
  updatedAt: string;
};
~~~

Important fields:

- version: Identifies the day-based Planner-02 draft format.
- startingPoint: User-editable text only; it is not geocoded and does not imply distance or routing calculations.
- durationDays: User-selected trip duration for local draft planning only.
- days: Source of truth for day-by-day planner ordering.
- items: Compatibility aggregate derived from days for duplicate checks, badges, and existing planner actions.
- entityType and entityId: Reference existing Route or Place records without copying the full dataset.
- sourcePath: Keeps local draft items linked to public detail pages.
- order: Supports manual ordering within each day.
- Planner-02 stores this contract in localStorage only; it is not an authenticated SavedRoute or Supabase record yet.
- Existing Planner-01 flat drafts are safely migrated by moving prior `items` into Day 1 and creating empty Day 2...Day N from the selected duration.
## DataVerification

~~~typescript
type SourceMetadata = {
  id: string;
  label: string;
  type: "official" | "editorial" | "community" | "map" | "partner" | "unknown";
  url?: string;
  retrievedAt?: string;
  note?: string;
};

type DataProvenance = {
  sourceIds: string[];
  confidence: "high" | "medium" | "low" | "unknown";
  reviewedAt?: string;
  reviewedBy?: string;
  note?: string;
};

type DataVerification = {
  status: "verified" | "needs_check" | "stale" | "unknown";
  lastVerifiedAt?: string;
  verifiedBy?: string;
  sourceLabel?: string;
  sourceUrl?: string;
  sources?: SourceMetadata[];
  provenance?: DataProvenance;
  note?: string;
};
~~~

Important fields:

- status: Required for public trust display.
- lastVerifiedAt: Required whenever data has been checked.
- sourceLabel and sourceUrl: Help admins understand provenance.
- sources and provenance: Optional structured metadata for future verified real-world data. These fields are additive and do not require existing mock records to change.
- note: Allows short explanation without turning the UI into a review feed.

## InformationReport

~~~typescript
type InformationReport = {
  id: string;
  targetType: "place" | "route";
  targetId: string;
  reportType: "closed" | "wrong_hours" | "wrong_location" | "wrong_contact" | "unsafe_route" | "duplicate" | "other";
  message: string;
  sourceUrl?: string;
  submittedByUserId?: string;
  status: "submitted" | "in_review" | "approved" | "rejected";
  adminNote?: string;
  createdAt: string;
  reviewedAt?: string;
};
~~~

Important fields:

- targetType and targetId: Identify the route or place being corrected.
- reportType: Makes admin review structured.
- status: Tracks the moderation lifecycle.
- sourceUrl: Allows evidence when users provide it.

## Mock Data Rule

Any mock data used in the frontend should be shaped like these contracts. Moving from mock data to Supabase should change the data source, not the page or component architecture.
