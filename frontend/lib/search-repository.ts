import { getCategories, getPlaces, getProvinces, getRoutes } from "@/lib/mock-db";
import { normalizeSearchText, placeToSearchDocument, provinceToSearchDocument, routeToSearchDocument } from "@/lib/search-projections";
import type { SearchDocument, SearchEntityType, SearchFilters, SearchMatchedField, SearchOptions, SearchResult, SearchSuggestion } from "@/types/search";

const ENTITY_TYPE_ORDER: Record<SearchEntityType, number> = {
  route: 0,
  place: 1,
  province: 2,
};

const DEFAULT_SUGGESTION_LIMIT = 6;

function uniqueTokens(value: string) {
  return Array.from(new Set(normalizeSearchText(value).split(" ").filter(Boolean)));
}

function intersects<T extends string>(values: T[], filters?: T[]) {
  if (!filters || filters.length === 0) {
    return true;
  }

  return values.some((value) => filters.includes(value));
}

function matchesFilters(document: SearchDocument, filters?: SearchFilters) {
  if (!filters) {
    return true;
  }

  if (filters.entityTypes?.length && !filters.entityTypes.includes(document.entityType)) {
    return false;
  }

  if (!intersects(document.provinceSlugs, filters.provinceSlugs)) {
    return false;
  }

  if (!intersects(document.categoryIds, filters.categoryIds)) {
    return false;
  }

  if (filters.verificationStatuses?.length) {
    return Boolean(document.verificationStatus && filters.verificationStatuses.includes(document.verificationStatus));
  }

  return true;
}

function addMatch(matchedFields: Set<SearchMatchedField>, field: SearchMatchedField) {
  matchedFields.add(field);
}

function scoreSearchDocument(document: SearchDocument, normalizedQuery: string, tokens: string[]): SearchResult | undefined {
  const title = normalizeSearchText(document.title);
  const subtitle = normalizeSearchText(document.subtitle);
  const description = normalizeSearchText(document.description);
  const tags = normalizeSearchText(...document.tags);
  const matchedFields = new Set<SearchMatchedField>();
  const tokenMatches = tokens.filter((token) => document.searchableText.includes(token));

  if (tokens.length > 1 && tokenMatches.length < tokens.length) {
    return undefined;
  }

  let score = 0;

  if (title === normalizedQuery) {
    score += 100;
    addMatch(matchedFields, "title");
  } else if (title.startsWith(normalizedQuery)) {
    score += 85;
    addMatch(matchedFields, "title");
  } else if (title.includes(normalizedQuery)) {
    score += 70;
    addMatch(matchedFields, "title");
  }

  if (subtitle.includes(normalizedQuery)) {
    score += 45;
    addMatch(matchedFields, "subtitle");
  }

  if (tags.includes(normalizedQuery)) {
    score += 45;
    addMatch(matchedFields, "tags");
  }

  if (description.includes(normalizedQuery)) {
    score += 30;
    addMatch(matchedFields, "description");
  }

  if (document.searchableText.includes(normalizedQuery)) {
    score += 20;
    addMatch(matchedFields, "searchableText");
  }

  for (const token of tokenMatches) {
    if (title.includes(token)) {
      score += 10;
      addMatch(matchedFields, "title");
    }

    if (subtitle.includes(token)) {
      score += 6;
      addMatch(matchedFields, "subtitle");
    }

    if (tags.includes(token)) {
      score += 6;
      addMatch(matchedFields, "tags");
    }

    if (description.includes(token)) {
      score += 4;
      addMatch(matchedFields, "description");
    }

    score += 2;
    addMatch(matchedFields, "searchableText");
  }

  if (score === 0) {
    return undefined;
  }

  return {
    ...document,
    score,
    matchedFields: Array.from(matchedFields),
  };
}

function compareSearchResults(a: SearchResult, b: SearchResult) {
  if (b.score !== a.score) {
    return b.score - a.score;
  }

  if (ENTITY_TYPE_ORDER[a.entityType] !== ENTITY_TYPE_ORDER[b.entityType]) {
    return ENTITY_TYPE_ORDER[a.entityType] - ENTITY_TYPE_ORDER[b.entityType];
  }

  const titleComparison = a.title.localeCompare(b.title, "th-TH");

  if (titleComparison !== 0) {
    return titleComparison;
  }

  return a.slug.localeCompare(b.slug, "en");
}

function applyLimit<T>(items: T[], limit?: number) {
  if (typeof limit !== "number") {
    return items;
  }

  return items.slice(0, Math.max(0, limit));
}

export function getSearchDocuments(): SearchDocument[] {
  const categories = getCategories();
  const provinces = getProvinces();
  const context = { categories, provinces };

  return [
    ...getRoutes().map((route) => routeToSearchDocument(route, context)),
    ...getPlaces().map((place) => placeToSearchDocument(place, context)),
    ...provinces.map((province) => provinceToSearchDocument(province)),
  ];
}

export function search(query: string, filters?: SearchFilters, options?: SearchOptions): SearchResult[] {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return [];
  }

  const tokens = uniqueTokens(normalizedQuery);
  const results = getSearchDocuments()
    .filter((document) => matchesFilters(document, filters))
    .map((document) => scoreSearchDocument(document, normalizedQuery, tokens))
    .filter((result): result is SearchResult => Boolean(result))
    .sort(compareSearchResults);

  return applyLimit(results, options?.limit);
}

export function getSearchSuggestions(query: string, limit = DEFAULT_SUGGESTION_LIMIT): SearchSuggestion[] {
  return search(query, undefined, { limit }).map((result) => ({
    id: result.id,
    entityType: result.entityType,
    label: result.title,
    query: result.title,
    navigationPath: result.navigationPath,
    score: result.score,
  }));
}

export function getPopularSearchSuggestions(limit = DEFAULT_SUGGESTION_LIMIT): SearchSuggestion[] {
  const documents = getSearchDocuments()
    .filter((document) => document.entityType === "route" || document.entityType === "province")
    .sort((a, b) => {
      if (ENTITY_TYPE_ORDER[a.entityType] !== ENTITY_TYPE_ORDER[b.entityType]) {
        return ENTITY_TYPE_ORDER[a.entityType] - ENTITY_TYPE_ORDER[b.entityType];
      }

      return a.title.localeCompare(b.title, "th-TH");
    });

  return applyLimit(documents, limit).map((document) => ({
    id: document.id,
    entityType: document.entityType,
    label: document.title,
    query: document.title,
    navigationPath: document.navigationPath,
  }));
}
