# Search Foundation

Sprint: 03.4 Search Foundation + Search Projection Layer
Status: Implemented with mock data only
Last updated: 2 July 2026

## Scope

This sprint creates a reusable search domain for Routes, Places, and Provinces without adding a search page, changing visible UI, adding routes, installing dependencies, or connecting Supabase.

## SearchDocument Is A Projection

Roava keeps Route, Place, and Province as independent domain contracts. SearchDocument is a normalized projection used only for searching, scoring, suggestions, and future result navigation.

This avoids creating a universal BaseEntity and avoids adding generic search-only fields to core domain contracts. The original entity remains the source of truth, while the projection carries only what search needs.

## Search Types

New search types live in frontend/types/search.ts:

- SearchEntityType: route, place, or province.
- SearchDocument: normalized searchable projection with id, entity type, slug, title, subtitle, description, image, navigation path, searchable text, categories, province slugs, tags, and optional verification status.
- SearchResult: SearchDocument plus score and matched fields.
- SearchFilters: optional entity type, province, category, and verification filters.
- SearchOptions: currently supports result limit.
- SearchSuggestion: future UI-ready suggestion shape.

## Mapper Responsibilities

Projection mappers live in frontend/lib/search-projections.ts:

- routeToSearchDocument(route, context) maps Route data into a route search document.
- placeToSearchDocument(place, context) maps Place data into a place search document.
- provinceToSearchDocument(province) maps Province data into a province search document.
- normalizeSearchText(...) centralizes whitespace normalization, Unicode normalization, and casing.

Mappers receive existing domain types and optional context such as categories or provinces. They do not import raw datasets.

## Repository Behavior

The search repository lives in frontend/lib/search-repository.ts and retrieves domain data through frontend/lib/mock-db.ts only.

Public functions:

- getSearchDocuments() builds projections from published routes, places, and active provinces.
- search(query, filters, options) returns deterministic scored results.
- getSearchSuggestions(query, limit) returns result-shaped suggestions for a future search UI.
- getPopularSearchSuggestions(limit) returns deterministic route and province suggestions derived from search documents.

## Relevance Rules

The scoring model is intentionally simple and transparent:

1. Exact title match receives the strongest score.
2. Title starts-with match ranks next.
3. Title contains match ranks next.
4. Subtitle and tag matches receive medium priority.
5. Description and general searchable text receive lower priority.
6. Token matches add smaller supporting score.

Results are sorted by score, then entity type order, then title, then slug. There is no full-text engine, AI search, persistence, analytics, or external service.

## Data Flow

```text
frontend/data/*
  -> frontend/lib/mock-db.ts
  -> frontend/lib/search-projections.ts
  -> frontend/lib/search-repository.ts
  -> future Search UI
```

Current UI pages do not import the search repository yet, so this sprint does not change visible screens.

## Supported Filters

- entityTypes filters route, place, and province documents.
- provinceSlugs filters documents connected to one or more province slugs.
- categoryIds filters route/place categories such as route, cafe, camping, viewpoint, fuel, and temple.
- verificationStatuses filters documents that carry verification metadata.

## Navigation Metadata

Each SearchDocument includes a navigationPath for future UI use:

- route -> /routes/[slug]
- place -> /places/[slug]
- province -> /provinces/[slug]

Place and province detail pages are not created in this sprint. Their paths are metadata only.

## Future Search UI Integration

A future search UI should import only the search repository functions. It should not import frontend/data/* directly and should not know how Route, Place, and Province are individually mapped.

The UI can use SearchResult.entityType and SearchResult.navigationPath to render labels and navigate without branching into raw domain records.

## Future Supabase Or External Search Migration

When Supabase is introduced, mock-db can be replaced or complemented by database-backed repository functions while preserving SearchDocument and the search repository API.

If Roava later needs a full-text service, the migration path should be:

1. Keep domain contracts independent.
2. Keep SearchDocument as the search index projection.
3. Generate or sync SearchDocument records from domain records.
4. Replace the in-memory scoring implementation behind search(...) without changing page/component contracts.

## Current Limitations

- Search is in-memory over mock data.
- No typo tolerance or stemming.
- No recent searches, analytics, or personalization.
- No search page or visible UI integration yet.
- Place and province navigation paths point to future routes only.
- Search quality depends on mock data coverage and available Thai/English fields.

## Verification

Confirmed boundaries for this sprint:

- No UI changes.
- No new app routes.
- No dependency changes.
- No Supabase work.
- No domain contract changes.
- Search data flows through mock-db before projection and repository functions.

## Next Planned Sprint

Sprint 03.5 - Dynamic Places
