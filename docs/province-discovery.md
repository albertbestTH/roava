# Province Discovery

Sprint: 03.6 - Province Discovery + Expanded Mock Routes
Status: Complete
Date: 2 July 2026

## Purpose

Province Discovery gives Roava a broader discovery surface beyond individual route and place pages. It lets users browse Thailand by province, then see the routes, places, and categories connected to that province.

## Province Listing Behavior

Route: /provinces

The listing page loads all active provinces through frontend/lib/mock-db.ts. Each province card displays:

- Province name
- Region label
- Description
- Cover image
- Route count
- Place count

Each province card links to /provinces/[slug]. If no active provinces exist, the page shows a clean empty state.

## Province Detail Behavior

Route: /provinces/[slug]

The detail page loads the province through getProvinceBySlug(slug). If the slug does not match an active province, the page renders a clean not-found state instead of importing raw data or throwing an unhandled error.

A valid province page displays:

- Province hero image
- Province name
- English name
- Region
- Description
- Route count
- Place count
- Category shortcuts based on places in that province
- Related route cards
- Related place cards

Route cards link to /routes/[slug]. Place cards link to /places/[slug].

## Data Flow

The province flow follows the approved frontend architecture:

frontend/data/*
-> frontend/lib/mock-db.ts
-> frontend/app page
-> typed presentation components

Pages and components do not import raw province, route, or place datasets directly.

## Route and Place Relationship

Province relationships are derived from existing contracts:

- Route.provinceIds connects routes to one or more provinces.
- Place.provinceId connects places to one province.
- Province.slug is the public URL identifier.
- Province.id remains the internal relationship key.

The repository helpers resolve these relationships:

- getRoutesByProvinceSlug(slug)
- getPlacesByProvinceSlug(slug)
- getProvinceStats(slug)

## Mock Data Expansion

Sprint 03.6 expands mock data to make Roava feel broader than the first three pilot routes.

Current mock coverage after this sprint:

- 10 published routes
- 17 active provinces
- 50 published places

Route coverage now includes North, Northeast, Central, East, West, and South Thailand.

New route examples include:

- เชียงราย - ดอยช้าง - ผาฮี้
- เลย - ภูเรือ - เชียงคาน
- กาญจนบุรี - สังขละบุรี
- จันทบุรี - คุ้งวิมาน - เนินนางพญา
- นครนายก - เขาใหญ่ - ปราจีนบุรี
- ชุมพร - ระนอง
- พังงา - เขาหลัก - ภูเก็ต

## Search Projection Note

The existing search foundation reads routes, places, and provinces through mock-db. Because the expanded data is stored in data/* and exposed through repository functions, new routes and provinces are included in the future search projection without adding a Search UI in this sprint.

## Future Supabase Migration

The province pages are repository-driven, so Supabase can later replace or complement mock-db without changing page or component contracts. The expected migration path is:

1. Keep Province, Route, and Place contracts stable.
2. Replace mock-db province helpers with database-backed repository functions.
3. Preserve public slugs for routing.
4. Keep RouteCard, PlaceCard, and ProvinceCard as typed presentation components.
5. Keep search projections reading from repository functions, not raw database clients.

## Scope Boundaries

This sprint does not add planner state, login, favorites, a full Search UI, Supabase, or new data contracts. Existing approved homepage, route detail, and place detail layouts remain intact apart from the requested province navigation link.
