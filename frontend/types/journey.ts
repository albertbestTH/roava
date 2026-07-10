import type { RouteProfileStop } from "./route";

export type JourneyPace = "slow" | "balanced" | "active";

export interface TravelerJourneyConstraints {
  days: number;
  pace?: JourneyPace;
}

export type JourneyPlanStopRole = "anchor" | "core" | "optional";

export interface JourneyPlanStop extends RouteProfileStop {
  sourceRole: JourneyPlanStopRole;
  sequence: number;
}

export interface JourneyPlanDay {
  dayNumber: number;
  title: string;
  stops: JourneyPlanStop[];
  notes: string[];
}

export interface JourneyPlan {
  templateSlug: string;
  templateTitle: string;
  requestedDays: number;
  normalizedDays: number;
  pace: JourneyPace;
  stopsPerDay: number;
  selectedStopCount: number;
  days: JourneyPlanDay[];
  excludedStopIds: string[];
  explanations: string[];
}

export interface GenerateJourneyPlanResult {
  plan: JourneyPlan;
  warnings: string[];
}
