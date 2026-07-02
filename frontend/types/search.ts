import type { PlaceCategoryId } from "./category";
import type { VerificationStatus } from "./verification";

export type SearchEntityType = "route" | "place" | "province";

export type SearchMatchedField = "title" | "subtitle" | "description" | "tags" | "searchableText";

export interface SearchDocument {
  id: string;
  entityType: SearchEntityType;
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  image?: string;
  navigationPath: string;
  searchableText: string;
  categoryIds: PlaceCategoryId[];
  provinceSlugs: string[];
  tags: string[];
  verificationStatus?: VerificationStatus;
}

export interface SearchResult extends SearchDocument {
  score: number;
  matchedFields: SearchMatchedField[];
}

export interface SearchFilters {
  entityTypes?: SearchEntityType[];
  provinceSlugs?: string[];
  categoryIds?: PlaceCategoryId[];
  verificationStatuses?: VerificationStatus[];
}

export interface SearchOptions {
  limit?: number;
}

export interface SearchSuggestion {
  id: string;
  entityType?: SearchEntityType;
  label: string;
  query: string;
  navigationPath?: string;
  score?: number;
}
