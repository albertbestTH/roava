# Roava Project Status

Version: 0.1
Sprint: 02.5 Product Alignment Reset
Status: Source of truth
Last updated: 2 July 2026

## Latest Implementation Update

Sprint 03.5.6 - Workflow Rules is complete.

Documented the Roava development workflow, approval flow, sprint rules, commit rules, GitHub Desktop checklist, Codex final report requirements, source-of-truth documents, and change-control rules. This was a documentation-only sprint with no application code, CSS, dependency, route, feature, product scope, or Supabase changes.

Next planned sprint: Sprint 03.6 - Province Discovery.

## Current Sprint

Sprint 02.5: Product Alignment Reset

Goal: Align product definition, MVP scope, user journeys, information architecture, data contracts, and project status before starting implementation of dynamic product features.

## Next Approved Sprint

Sprint 03: MVP Architecture And Mock Data Foundation

Recommended focus:

- Create reusable mock data that follows the data contracts.
- Refactor UI components to consume mock data instead of hardcoded domain content.
- Prepare dynamic route and place page structure after Founder approval.
- Do not connect Supabase until contracts and mock architecture are validated.

## Completed

- Roava brand direction
- Product positioning
- Visual direction
- Homepage UI direction
- Desktop and mobile prototype separation
- GitHub repository foundation
- Local frontend environment

## In Progress

- Documentation alignment
- MVP definition
- Product architecture

## Not Started

- Dynamic route system
- Dynamic place system
- Route planner
- Supabase integration
- Authentication
- Favorites
- Saved routes
- Admin
- Community reporting
- Real map integration

## Known Risks

- Existing Sprint 01 documents used generic Thailand Travel Platform language and may confuse future decisions if read without context.
- MVP scope can become too broad if AI, reviews, booking, or full community editing are pulled forward too early.
- Route and place data may become hardcoded in UI if contracts are not followed.
- Verification freshness is central to trust but requires admin workflow and data discipline.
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
- Public detail pages should use slugs
- Verification status and last-verified timestamp are required trust signals

## Decisions Still Pending

- Exact pilot provinces
- Map provider for production MVP
- Final Supabase schema
- Authentication provider configuration
- Admin workflow depth for MVP
- Report policy for anonymous versus logged-in users
- Google Maps export constraints and fallback behavior
- Content operations process for verification and updates
- Whether route ratings are editorial, community-based, or hidden in MVP

## Current Repository Notes

- The frontend currently contains the approved public homepage direction and a separated mobile preview route.
- The existing database draft remains historical and should not be run as production schema without review.
- The new source-of-truth documentation is in docs/README.md and the Sprint 02.5 documents it references.
