# Mock Data Foundation

Sprint: 03.1 Mock Data Foundation
Status: Implemented with mock data only
Last updated: 2 July 2026

## Scope

This sprint separates reusable Roava domain data from the current UI so the frontend can keep the approved visual design while preparing for dynamic routes and a future database-backed implementation.

This sprint does not redesign UI, add pages, add route detail pages, install dependencies, or introduce Supabase.

## Folder Structure

New frontend data foundation:

- frontend/data/categories.ts - category seed data for shortcuts and future filters.
- frontend/data/places.ts - reusable place seed data with coordinates, category, province, media, and verification metadata.
- frontend/data/provinces.ts - province seed data for regional grouping and future province pages.
- frontend/data/routes.ts - road-trip route seed data with stops, days, estimates, rating, and readiness items.
- frontend/types/category.ts - category interfaces and icon keys.
- frontend/types/place.ts - place interfaces.
- frontend/types/province.ts - province interfaces.
- frontend/types/route.ts - route, route day, route stop, vehicle, and ready-to-go interfaces.
- frontend/types/user.ts - user, saved route, favorite, and report interfaces for future app flows.
- frontend/types/verification.ts - shared verification metadata interface.
- frontend/lib/mock-db.ts - repository-style read functions over mock data.

## Why Data Is Separated

The homepage previously carried route cards, category shortcuts, and mock map pin data inside the UI file. Moving reusable domain data into frontend/data keeps components focused on layout and rendering while making the same data available to future list pages, detail pages, planner flows, and mobile prototypes.

The approved homepage layout stays intact. The refactor changes where data comes from, not how the page looks.

## Repository Pattern

frontend/lib/mock-db.ts is the local repository layer for this phase. UI code should read data through functions such as getRoutes(), getRouteBySlug(), getPlaces(), getPlaceBySlug(), and getProvinceBySlug() instead of importing raw arrays directly.

Keeping this layer small makes the next migration easier: future Supabase calls can replace the mock array lookups without forcing each page component to learn about Supabase query details.

## Future Supabase Migration

When Supabase is introduced, the expected path is:

1. Keep the public function names in frontend/lib/mock-db.ts or move them into a database-backed repository module.
2. Map Supabase rows into the existing TypeScript interfaces.
3. Replace mock array filters with database queries.
4. Keep page components consuming route, place, province, and category shapes rather than database-specific row shapes.

This keeps the frontend stable while the data source changes underneath it.

## Current Mock Data

Minimum seed coverage is now in place:

- 3 routes, including Chiang Mai - Pai - Mae Hong Son, Nan - Bo Kluea - Sapan, and Khao Kho - Phu Thap Boek.
- 30+ places across Thai road-trip destinations.
- 10 provinces.
- 8 categories.

## Verification

Confirmed implementation boundaries:

- No visual redesign was made.
- No new pages were added.
- No route detail page was implemented.
- No Supabase code was added.
- No dependency changes were made.
- Homepage domain data now reads through the mock repository layer.
- Mobile preview route cards and category shortcuts also reuse the mock repository layer without layout changes.

## Next Recommended Sprint

Sprint 03.2 - Dynamic Route Listing and Detail Pages

Recommended next work:

- Create /routes from getRoutes().
- Create /routes/[slug] from getRouteBySlug(slug).
- Resolve route stops to places via getPlaceById(id).
- Keep the current visual system and reuse existing card treatments.
