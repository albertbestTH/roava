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

## Foundation-Data-01B Implementation Note

Status: Complete
Command: Execute
Recommended commit message: feat: expand thailand province dataset

Foundation-Data-01B expands the Province dataset to all 77 official first-level province-level entries used by Roava discovery, including Bangkok.

Completed:

- Expanded frontend/data/thailand/provinces to 77 unique active province records.
- Preserved the existing 17 province records, slugs, IDs, descriptions, cover images, and route/place relationships.
- Added only bare province records for the remaining provinces: id, slug, Thai name, English name, region, and isActive.
- Added dataset-level province provenance metadata at frontend/data/thailand/province-provenance.ts.
- Kept frontend/data/provinces.ts as the compatibility export consumed by mock-db and search.
- Kept Places and Routes unchanged.

Region convention:

- Roava uses one internal six-region discovery convention for province browsing: ภาคเหนือ, ภาคตะวันออกเฉียงเหนือ, ภาคกลาง, ภาคตะวันออก, ภาคตะวันตก, and ภาคใต้.
- This convention is for product discovery and filtering consistency.
- Existing province relationships are preserved by stable province IDs, not by region label.
- Phetchabun remains in ภาคกลาง for continuity with Roava's existing mock route grouping.

Provenance:

- Province source metadata references the Department of Provincial Administration official statistics registration system CCAATT administrative directory.
- The source metadata is dataset-level because the current Province contract remains unchanged.

Not completed in 01B:

- No new places were added.
- No new routes were added.
- No coordinates were added.
- No images were added.
- No statistics were added.
- No unverified province descriptions were invented.
- No Supabase work was added.

## Foundation-Data-02A Implementation Note

Status: Complete
Command: Execute
Recommended commit message: feat: add province anchor destinations

Foundation-Data-02A adds province coverage for destination discovery by ensuring every one of Thailand's 77 province-level entries has at least one place record.

Completed:

- Added 60 new anchor destination place records for provinces that previously had no place module.
- Preserved all existing place IDs, slugs, records, links, and module contents.
- Kept each new place minimal: required Place fields, category, `anchor-destination` tag, empty gallery, and source-backed verification metadata.
- Added provenance metadata to every new place through `verification.sourceLabel`, `verification.sourceUrl`, `verification.sources`, and `verification.provenance`.
- Used Tourism Authority of Thailand attraction pages as the source reference for the new anchor destination batch.
- Kept `frontend/data/places.ts` as the compatibility export consumed by mock-db and search.
- Kept Routes unchanged.

Data rules followed:

- No coordinates were added.
- No opening hours were added.
- No descriptions were added.
- No images were added.
- No commercial cafes, hotels, or temporary businesses were added.
- Unavailable optional fields were left empty.

Known data note:

- The new anchors provide province coverage and search/discovery structure.
- Future editorial passes should review each anchor page manually before adding descriptions, road-trip notes, images, coordinates, or operating details.

## Foundation-Data-03 Implementation Note

Status: Complete
Command: Execute
Recommended commit message: feat: expand thailand route dataset

Foundation-Data-03 expands Roava's route dataset from the original 10 routes to a broader road-trip knowledge base covering all six Roava discovery regions.

Completed:

- Added 60 new route records, bringing the route dataset to 70 published routes.
- Preserved the original 10 route IDs, slugs, and records unchanged.
- Kept all new route records inside the modular frontend/data/thailand/routes structure.
- Connected every new route to existing Province records and existing Place records only.
- Added provenance metadata to every new route through `verification.sources` and `verification.provenance`.
- Kept route summaries concise and based on referenced places and provinces.
- Kept `frontend/data/routes.ts` as the compatibility export consumed by mock-db and search.

Coverage:

- North: 15 total routes.
- Northeast: 15 total routes.
- Central: 15 total routes.
- East: 8 total routes.
- West: 6 total routes.
- South: 11 total routes.

Data rules followed:

- No new places were added.
- No new provinces were added.
- No coordinates were added.
- No fake kilometer estimates were added to new routes.
- No AI-written travel articles were added.
- No planner, UI, Supabase, or search behavior changes were made.

Known data note:

- New routes use `needs_check` verification status because the place/province references are source-backed where available, but route sequencing still needs a future editorial review before production use.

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
