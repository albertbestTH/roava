# Roava Project Status

Version: 0.1
Sprint: Foundation-Data-01B Thailand Province Dataset Expansion
Status: Source of truth
Last updated: 2 July 2026

## Latest Implementation Update

Foundation-Data-01B - Thailand Province Dataset Expansion is complete.

Expanded the Province dataset to all 77 province-level entries, including Bangkok, using the modular frontend/data/thailand/provinces structure. Existing 17 province records and route/place relationships remain stable. Added dataset-level DOPA provenance metadata and documented Roava's six-region discovery convention.

Next planned sprint: Sprint 03.7 - Search UI Entry Point.

## Current Sprint

Foundation-Data-01B: Thailand Province Dataset Expansion

Goal: Expand the province dataset to all 77 official Thai province-level entries while preserving current Places, Routes, links, search projections, and UI behavior.

Status: Complete

## Next Approved Sprint

Sprint 03.7: Search UI Entry Point

Recommended focus:

- Add a lightweight entry point for the existing search foundation.
- Keep Search UI scoped and mock-data driven.
- Do not add AI search, persistence, analytics, Supabase, planner, login, or favorites unless explicitly approved.

## Completed

- Roava brand direction
- Product positioning
- Visual direction
- Homepage UI direction
- Desktop and mobile prototype separation
- GitHub repository foundation
- Local frontend environment
- Mock data foundation
- Frontend component architecture
- Dynamic route listing and detail pages
- Place domain components
- Search foundation repository and projections
- Dynamic place listing and detail pages
- Design system spine documentation
- Workflow rules documentation
- Province discovery pages
- Expanded mock route and province coverage
- Roava Development Kit documentation
- Prompt Protocol documentation
- Foundation data planning brief
- Modular Thailand data foundation
- Thailand province dataset expansion to 77 province-level entries

## In Progress

- MVP frontend discovery flows
- Mock-data validation before Supabase migration

## Not Started

- Route planner
- Supabase integration
- Authentication
- Favorites
- Saved routes
- Admin
- Community reporting
- Real map integration
- Full Search UI

## Known Risks

- MVP scope can become too broad if AI, reviews, booking, or full community editing are pulled forward too early.
- Route and place data may become hardcoded in UI if contracts and repository flow are not followed.
- Modular data exports must stay compatible with mock-db so future dataset growth does not leak raw data imports into pages or components.
- Province pages depend on Route.provinceIds and Place.provinceId staying consistent with Province.id values.
- Verification freshness is central to trust but requires admin workflow and data discipline.
- New province records intentionally omit descriptions and images until verified source-backed editorial data is approved.
- Google Maps export may have practical limitations around stop count and URL formats.
- Supabase implementation before contract approval may lock the project into premature schema decisions.

## Decisions Already Locked

- Product name: Roava
- Product type: Road Trip Community Platform
- Initial user focus: motorcycle road-trip travelers in Thailand
- Broader extensibility: car travelers, campers, and general road-trip users
- Public homepage and mobile prototype preview should be separated
- Roava does not replace Google Maps navigation
- AI is not part of the MVP
- Routes and places must be separate entities
- Provinces are discovery containers that relate to routes and places
- Public detail pages should use slugs
- Verification status and last-verified timestamp are required trust signals

## Decisions Still Pending

- Exact pilot provinces for production launch
- Map provider for production MVP
- Final Supabase schema
- Authentication provider configuration
- Admin workflow depth for MVP
- Report policy for anonymous versus logged-in users
- Google Maps export constraints and fallback behavior
- Content operations process for verification and updates
- Whether route ratings are editorial, community-based, or hidden in MVP

## Current Repository Notes

- The frontend contains the approved public homepage direction and a separated mobile preview route.
- Routes, places, provinces, categories, and search projections currently use mock data only.
- Province, place, and route data are now split into region/province-based modules and re-exported through the original data entry points for compatibility.
- Province data now covers all 77 province-level entries; new province records remain minimal until verified editorial content is approved.
- Province listing and detail pages are now available through /provinces and /provinces/[slug].
- The existing database draft remains historical and should not be run as production schema without review.
- The source-of-truth documentation is in docs/README.md and the sprint documents it references.
