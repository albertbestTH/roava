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
