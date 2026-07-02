# Dynamic Routes

Sprint: 03.2 Dynamic Routes
Status: Implemented with mock data only
Last updated: 2 July 2026

## Scope

This sprint creates the first real Roava product flow: Home -> Routes listing -> Dynamic route detail.

This sprint does not add Supabase, route planner behavior, place detail pages, authentication, saved routes, or new dependencies.

## Route Listing Behavior

The `/routes` page reads all published mock routes through `getRoutes()` from `frontend/lib/mock-db.ts`.

The page shows:

- Page heading and short description.
- A grid of existing `RouteCard` components.
- Links from each route card to `/routes/[slug]`.

The listing uses the current Roava visual system from `frontend/app/roava-styles.ts` and reuses the approved route card treatment.

## Dynamic Route Detail Behavior

The `/routes/[slug]` page resolves a route through `getRouteBySlug(slug)`.

When a route exists, the detail page displays:

- Hero image and route title.
- Region and province names.
- Duration, distance, rating, and derived difficulty.
- Route summary and verification information.
- Route summary stat cards.
- Itinerary days and ordered stops.
- Recommended stops resolved from route stop place references.
- Ready-to-Go checklist from route mock data.
- Primary CTA: `เริ่มวางแผนจากเส้นทางนี้`.
- Secondary CTA: `เปิดใน Google Maps`.

The Google Maps URL is generated from resolved stop places when enough mock data is available. Roava still does not replace Google Maps navigation.

## Not-Found Behavior

If `getRouteBySlug(slug)` returns no route, the page renders a clean not-found state inside the Roava shell with a link back to `/routes`.

No custom place detail route is created for missing or unresolved stops. Missing stop places fall back to the stop custom name where available.

## Data Flow

The data flow remains:

~~~text
frontend/data/*
  -> frontend/lib/mock-db.ts
  -> app route pages
  -> typed route components
~~~

Route detail components receive typed props and do not import raw datasets directly.

## Components Added

- `RouteHero`
- `RouteStats`
- `RouteItinerary`
- `RecommendedStops`
- `ReadyToGoChecklist`
- `RouteNotFound`
- `route-detail-types.ts`

Existing shared route helpers in `route-format.ts` now cover route duration, distance, drive time, rating, and derived difficulty.

## Homepage Integration

Homepage route cards now link to `/routes/[slug]` through `RouteCard`.

The header, footer, and hero route CTA now provide entry points into `/routes` while keeping the approved visual appearance unchanged.

## Future Supabase Migration

Future Supabase-backed route pages should keep the same page and component boundaries:

1. Replace mock-db lookups with repository functions backed by Supabase.
2. Keep route detail components receiving typed `Route`, `Place`, and `Province` props.
3. Keep route stops as ordered references to reusable places.
4. Keep missing route handling at the page boundary.

This lets the data source change without rewriting the route UI.
