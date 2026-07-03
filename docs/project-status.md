# Roava Project Status

Version: 0.1
Sprint: Planner-05 Travel Dates and Starting Province
Status: Source of truth
Last updated: 3 July 2026

## Latest Implementation Update

Planner-05 - Travel Dates and Starting Province is complete.

The Planner now uses a structured starting province dropdown and departure/return date inputs. Trip duration is calculated inclusively from the selected dates, Planner days update from that duration, and existing localStorage drafts migrate safely without losing itinerary items.

Next planned sprint: To be defined by COT and Founder review.

## Current Sprint

Planner-05: Travel Dates and Starting Province

Goal: Replace free-text starting point and manual duration selection with structured province and travel-date fields while preserving the editable day timeline.

Status: Complete

## Next Approved Sprint

To be defined by COT and Founder review

Recommended focus:

- Choose the next scoped task from `docs/backlog.md`.
- Keep new work aligned with RDK v2 and the existing source-of-truth documents.
- Do not add AI planning, route optimization, maps, bookings, Supabase, login, or favorites unless explicitly approved.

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
- Province anchor destination coverage for all 77 province-level entries
- Thailand route dataset expansion to 70 published routes
- Homepage discovery experience
- Explore discovery experience
- Universal search experience
- Trip planner foundation
- MVP product hardening review
- Day-based trip builder timeline
- Assisted trip builder
- Route to timeline import
- Product UX audit
- Sticky header and back-to-top
- Information architecture cleanup
- Planner travel dates and starting province

## In Progress

- Mock-data validation before Supabase migration

## Not Started

- Supabase integration
- Authentication
- Favorites
- Saved routes
- Admin
- Community reporting
- Real map integration
- Advanced Search UI
- Route optimization
- Real planner accounts/sync

## Known Risks

- MVP scope can become too broad if AI, reviews, booking, or full community editing are pulled forward too early.
- Route and place data may become hardcoded in UI if contracts and repository flow are not followed.
- Modular data exports must stay compatible with mock-db so future dataset growth does not leak raw data imports into pages or components.
- Province pages depend on Route.provinceIds and Place.provinceId staying consistent with Province.id values.
- Verification freshness is central to trust but requires admin workflow and data discipline.
- New province records intentionally omit descriptions and images until verified source-backed editorial data is approved.
- New anchor destinations intentionally omit optional facts until a deeper editorial verification pass approves them.
- New expanded route records intentionally use `needs_check` until route sequencing receives deeper editorial verification.
- Google Maps export may have practical limitations around stop count and URL formats.
- Supabase implementation before contract approval may lock the project into premature schema decisions.
- Planner localStorage remains browser-local and should not be treated as account sync.
- Planner day ordering is manual only; it does not calculate travel time, distance, route optimization, or map feasibility.
- Planner assisted suggestions are deterministic filters over existing route data; they are not AI recommendations or optimized itineraries.
- Planner travel dates calculate day count only; they do not validate real-world feasibility, weather, road closures, or accommodations.
- Broad link sweeps can become expensive because Explore exposes many shareable filter URLs; curated route validation is preferred until automated tests exist.
- UX polish should be handled through scoped fixes from `docs/ui-polish-backlog.md` rather than broad redesign passes.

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
- Place data now has at least one destination record for every province-level entry; new anchor records are minimal and source-backed.
- Route data now contains 70 published routes across all six Roava regions, using existing provinces and places only.
- Province listing and detail pages are now available through /provinces and /provinces/[slug].
- The homepage now derives discovery sections from `mock-db` instead of duplicating dataset records inside UI components.
- The Explore page at /explore derives filter options and result sections from `mock-db` and keeps filter state in URL query parameters.
- The Search page at /search derives results and suggestions from the existing search repository and keeps query state in URL query parameters.
- The Planner page at /planner builds a day-based localStorage draft from existing `mock-db` Routes and Places, including a structured starting province, departure and return dates, assisted route suggestions, route preview-to-timeline import, and manual item movement between days; it is not an authenticated SavedRoute or Supabase-backed planner.
- MVP hardening confirmed planner add/remove/reorder/clear, reload persistence, nav item count, and representative desktop/mobile route behavior in the browser.
- The existing database draft remains historical and should not be run as production schema without review.
- The UI polish backlog is tracked in `docs/ui-polish-backlog.md`, with Planner and Explore prioritized for the next polish sprint.
- Shared public pages now use a sticky header and back-to-top control for easier long-page navigation.
- Primary public navigation now keeps Routes, Places, and Provinces inside a More menu, and the main discovery listing pages group records by existing route, place, and province metadata.
- The source-of-truth documentation is in docs/README.md and the sprint documents it references.
