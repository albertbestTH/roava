# Foundation-Data-01: Thailand Core Dataset

Status: Planned
Command: Plan
Owner: COT / Founder approval required before execution
Recommended commit message: docs: plan thailand core dataset foundation

## Foundation-Data-01A Implementation Note

Status: Complete
Command: Execute
Recommended commit message: refactor: modularize thailand data foundation

Foundation-Data-01A prepares the current mock dataset for future Thailand-wide expansion without generating the 77-province dataset yet.

Completed:

- Refactored existing province data into region-based modules under frontend/data/thailand/provinces.
- Refactored existing place data into province-based modules under frontend/data/thailand/places.
- Refactored existing route data into region-based modules under frontend/data/thailand/routes, owned by each route's primary province.
- Kept frontend/data/provinces.ts, frontend/data/places.ts, and frontend/data/routes.ts as compatibility exports so mock-db, search, pages, links, and UI behavior remain unchanged.
- Added reusable optional provenance/source metadata types for future verified real-world data.
- Updated the DataVerification contract documentation with the optional provenance fields.

Not completed in 01A:

- No new provinces were added.
- No new places were added.
- No new routes were added.
- No new coordinates, source claims, or factual claims were invented.
- The 77-province dataset remains a future approved data sprint.

## Goal

Prepare the foundation plan for Thailand's core Roava dataset before Discovery work expands further.

The goal is to define a data-quality-first sprint that will later produce a search-ready, road-trip-ready Thailand dataset with:

- 77 provinces
- High-quality destinations
- Real motorcycle and car road-trip attractions
- Real province relationships
- Real categories
- Search-ready structure

This planning brief does not generate the dataset.

## Scope

This sprint is a planning and definition sprint only.

In scope:

- Define the expected Thailand core dataset shape.
- Define quality standards for provinces, destinations, categories, and route relationships.
- Define validation expectations before dataset generation.
- Define how the dataset should support future Discovery, Search, Routes, Places, and Provinces.
- Define the minimum acceptance criteria for a later implementation sprint.

Out of scope:

- Do not generate the 77-province dataset.
- Do not add or modify mock data.
- Do not modify frontend application code.
- Do not modify CSS.
- Do not create pages, routes, or UI.
- Do not connect Supabase.
- Do not install dependencies.
- Do not change existing data contracts unless a future approved sprint explicitly allows it.

## Dataset Planning Requirements

The future dataset should prioritize accuracy, usefulness, and editorial quality over raw volume.

Province coverage:

- Include all 77 provinces of Thailand.
- Use stable province slugs.
- Preserve Thai and English names.
- Assign each province to a real Thai region.
- Include concise descriptions that help road-trip discovery.

Destination quality:

- Include real destinations suitable for motorcycle or car road trips.
- Prioritize scenic roads, viewpoints, cafes, camping areas, temples, communities, fuel/rest stops, parks, beaches, waterfalls, mountain routes, and historic towns.
- Avoid generic tourist filler.
- Avoid low-confidence or unverifiable attractions.
- Include practical road-trip notes where possible.

Relationships:

- Every destination must belong to a real province.
- Future routes must reference real province IDs.
- Destination categories must use approved category IDs.
- Slugs must be stable and human-readable.

Search readiness:

- Names, province labels, tags, categories, and descriptions should support future search indexing.
- Thai names should be primary.
- English names should be included where useful.
- Tags should be meaningful for road-trip intent, not decorative.

## Acceptance Criteria

The planning sprint is accepted when:

- This brief exists at docs/epics/foundation/foundation-data-01-thailand-dataset.md.
- The brief clearly states that no dataset is generated yet.
- The brief defines the dataset target of 77 provinces.
- The brief defines destination quality expectations.
- The brief defines real province relationship expectations.
- The brief defines real category expectations.
- The brief defines search-ready structure expectations.
- The brief includes validation and Definition of Done for the future data sprint.
- No application code, CSS, dependency files, or mock data files are changed.

## Validation

For this planning sprint:

- Confirm documentation-only changes.
- Confirm no frontend application files changed.
- Confirm no CSS changed.
- Confirm no dependency files changed.
- Confirm no data files changed.
- Confirm no Supabase files or configuration were added.

For the future implementation sprint:

- Validate all 77 provinces are present.
- Validate province slugs are unique.
- Validate destination slugs are unique.
- Validate every destination references an existing province.
- Validate every destination uses an approved category.
- Validate route and destination relationships resolve.
- Validate search projections can index the dataset.
- Run TypeScript checks if TypeScript data files change.
- Verify affected Discovery pages in the browser if UI reads the new data.

## Definition Of Done

This planning sprint is done when:

- The planning brief is created.
- Scope boundaries are explicit.
- Future dataset standards are clear enough for a short Execute prompt.
- Validation expectations are documented.
- No dataset generation has occurred.
- No application code, CSS, dependencies, or product features were changed.

The later data implementation sprint will be done only when:

- All 77 provinces are represented.
- Destination data is accurate, useful, and road-trip relevant.
- Province, destination, category, and route relationships are internally consistent.
- Data remains compatible with the approved contracts or any approved contract updates.
- Search-ready fields are present and meaningful.
- Validation passes.
- Any known data gaps are documented.
