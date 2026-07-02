# Dynamic Places

Sprint: 03.5 Dynamic Places
Status: Implemented with mock data only
Last updated: 2 July 2026

## Scope

This sprint adds the public Places listing and dynamic Place Detail flow using existing mock data, mock-db repository functions, and reusable Place presentation components.

This sprint does not add Supabase, planner state, Province detail pages, a full Search UI, dependency changes, or unrelated product document changes.

## Listing Behavior

`/places` reads published places through `getPlaces()` from `frontend/lib/mock-db.ts`.

The page shows:

- Page heading and short description.
- Lightweight category filters based on `getCategories()`.
- Lightweight province filters based on `getProvinces()`.
- A grid of reusable `PlaceCard` components.
- A clear empty state when filters return no places.

No autocomplete, recent search persistence, advanced search, or analytics were added.

## Detail Behavior

`/places/[slug]` resolves a place through `getPlaceBySlug(slug)` from `frontend/lib/mock-db.ts`.

The detail page displays available Place contract data:

- Name and English name when present.
- Category label.
- Province/location summary.
- Cover image.
- Short description and road-trip notes.
- Opening/readiness status.
- Tags as current lightweight amenities.
- Verification status and source metadata.
- Coordinates and a mock map preview when coordinates exist.
- CTA: `เพิ่มในทริป` as UI-only.
- Secondary CTA: `เปิดใน Google Maps`.

The planner CTA intentionally does not create planner state in this sprint.

## Data Flow

```text
frontend/data/*
  -> frontend/lib/mock-db.ts
  -> frontend/app/places/page.tsx or frontend/app/places/[slug]/page.tsx
  -> typed Place presentation components
```

Place pages and components do not import raw place data arrays directly.

## Not-Found Behavior

Invalid place slugs render `PlaceNotFound` inside the existing Roava shell with a link back to `/places`.

## Filter Behavior

Filters are query-string based:

- `category` accepts an existing Place category id.
- `province` accepts an active province slug.

Unknown filter values are ignored by resolving against existing mock repository data.

## Verification Presentation

Place detail pages use `VerificationBadge`, `PlaceStatusBadge`, and `OpeningStatus` to present trust and planning readiness from the existing `DataVerification` contract.

The current Place contract does not include opening-hours fields. `PlaceOpeningHours` therefore shows a conservative unavailable state unless future approved data adds hours.

## Linking Changes

`PlaceCard` now links to `/places/[slug]` by default. Route Detail recommended stops already render through `PlaceCard`, so those cards now open the correct Place Detail page.

The shared header and footer now include a `/places` navigation link using the existing visual treatment.

## Future Planner Integration

The `เพิ่มในทริป` CTA should later connect to the route planner sprint. The expected implementation should add/remove place ids from planner state without changing the Place contract or putting planner state inside Place presentation components.

## Future Supabase Migration

Supabase migration should preserve the current page/component boundary:

1. Replace mock-db place/province/category reads with database-backed repository functions.
2. Map database rows to the existing TypeScript contracts.
3. Keep Place pages receiving typed Place, Province, and Category data from the repository layer.
4. Keep presentation components free of raw data imports and database-specific logic.

## Contract Notes

No domain contracts were changed in this sprint. Opening hours and full amenities remain future contract decisions.

## Next Planned Sprint

Sprint 03.6 - Province Discovery
