import type { RouteStop } from "./route";

export interface User {
  id: string;
  displayName: string;
  email?: string;
  avatarUrl?: string;
  role: "traveler" | "admin";
  createdAt: string;
}

export interface Favorite {
  id: string;
  userId: string;
  targetType: "place" | "route";
  targetId: string;
  createdAt: string;
}

export interface SavedRoute {
  id: string;
  userId: string;
  routeId?: string;
  title: string;
  stops: RouteStop[];
  createdAt: string;
  updatedAt: string;
}

export interface InformationReport {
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
}
