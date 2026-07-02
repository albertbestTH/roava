# Place Domain Foundation

Sprint: 03.3 Place Domain Foundation
Status: Implemented as a presentation-layer foundation
Last updated: 2 July 2026

## Scope

This sprint creates reusable Place presentation components before Dynamic Places are implemented.

This sprint does not create `/places`, `/places/[slug]`, Supabase integration, planner behavior, dependency changes, or new data contracts.

## Component Responsibilities

New Place presentation components live in `frontend/components/place/`:

- `PlaceCard` renders a compact place card from the existing `Place` contract. It currently preserves the recommended-stop card markup used by route detail pages.
- `PlaceCategoryBadge` renders the place category label without importing category mock data.
- `PlaceStatusBadge` derives a simple presentation status from `isPublished` and `verification.status`.
- `PlaceAmenityList` renders a list of short place-related items, usually tags or future amenity labels.
- `PlaceTag` renders one tag item.
- `VerificationBadge` renders verification status and last-verified date from `DataVerification`.
- `OpeningStatus` provides a conservative readiness-style label derived from verification state because opening-hours fields do not exist yet.
- `LocationSummary` renders province/address/coordinate summary values passed in from a page or section.

All components receive typed props. None of these components import `frontend/data/*` or call `mock-db` directly.

## Data Flow

The intended architecture remains:

~~~text
frontend/data/*
  -> frontend/lib/mock-db.ts
  -> app page or section container
  -> typed place presentation components
~~~

Route detail pages continue to resolve places through route stop references at the page boundary, then pass resolved `Place` objects to presentation components.

## Shared Usage

`RecommendedStops` now reuses `PlaceCard` instead of duplicating place-card JSX inside the route component folder.

This keeps the current route detail visual output stable while creating a reusable card that can later be used by place listing and province discovery pages.

## Contract Compatibility

No data contracts were changed in this sprint.

The current `Place` contract has no opening-hours field. `OpeningStatus` therefore does not claim live opening status; it presents a conservative planning-readiness label based on verification state until a future approved contract adds opening information.

## Future Dynamic Places Integration

When Dynamic Places are approved, `/places` and `/places/[slug]` should use these components instead of creating one-off place UI:

- Use `PlaceCard` for listing grids and related-place sections.
- Use `PlaceCategoryBadge`, `VerificationBadge`, `PlaceStatusBadge`, and `LocationSummary` in place detail headers.
- Use `PlaceAmenityList` and `PlaceTag` for filters, tags, and road-trip-relevant attributes.
- Keep data resolution in page or section containers through repository functions, not inside presentation components.

## Styling Ownership

The existing Roava styling approach remains unchanged. `PlaceCard` currently uses the existing `recommended-stop-card` class so route detail pages do not visually change.

Future place-specific styling should be added only when `/places` pages are implemented and reviewed.
