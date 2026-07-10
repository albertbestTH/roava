import type { DataVerification } from "./verification";

export type VehicleType = "motorcycle" | "car" | "camper" | "any";

export interface RouteStop {
  id: string;
  placeId?: string;
  customName?: string;
  order: number;
  dayNumber?: number;
  estimatedArrivalTime?: string;
  estimatedStopDurationMinutes?: number;
  note?: string;
}

export interface RouteDay {
  dayNumber: number;
  title?: string;
  summary?: string;
  stopIds: string[];
  estimatedDistanceKm?: number;
  estimatedDurationMinutes?: number;
}

export interface ReadyToGoItem {
  id: string;
  routeId?: string;
  placeId?: string;
  label: string;
  description?: string;
  status: "ready" | "check" | "warning" | "unknown";
  priority: "low" | "medium" | "high";
}

export interface Route {
  id: string;
  slug: string;
  sortOrder?: number;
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
  durationDays: number;
  durationNights: number;
  editorialRating?: number;
  communityReviewCount?: number;
  recommendedVehicleTypes: VehicleType[];
  readyToGoItems: ReadyToGoItem[];
  verification: DataVerification;
  isPublished: boolean;
}

export interface RouteProfileDuration {
  days: number;
  nights: number;
  label: string;
}

export interface RouteProfileDurationRange {
  minDays: number;
  maxDays: number;
  idealDays?: number;
  label: string;
}

export interface RouteProfileStop {
  id: string;
  label: string;
  order: number;
  dayNumber?: number;
  placeId?: string;
  note?: string;
}

export interface RouteProfileDay {
  dayNumber: number;
  title: string;
  summary?: string;
  stops: RouteProfileStop[];
  estimatedDistanceKm?: number;
  estimatedDurationMinutes?: number;
}

export interface RouteProfilePlannerContext {
  routeSlug: string;
  routeTitle: string;
  destinationProvinceSlugs: string[];
  suggestedDurationDays: number;
}

export interface RouteProfile {
  slug: string;
  title: string;
  summary: string;
  adaptiveSummary: string;
  provinceIds: string[];
  provinceSlugs: string[];
  region: string;
  duration: RouteProfileDuration;
  recommendedDurationRange: RouteProfileDurationRange;
  stopCount: number;
  bestSeason: string;
  travelStyles: string[];
  routeStops: RouteProfileStop[];
  coreStops: RouteProfileStop[];
  optionalStops: RouteProfileStop[];
  anchorStops: RouteProfileStop[];
  journeyIntents: string[];
  timelineDays: RouteProfileDay[];
  sequence: [string, string, string];
  plannerContext: RouteProfilePlannerContext;
}
