---
Task: Planner-05 Travel Dates and Starting Province
Epic: Planner
Status: Complete
Priority: High
Dependencies: Planner-04 Route to Timeline Import
Type: Frontend
Scope: frontend/app/planner, frontend/components/planner, frontend/lib/planner-storage.ts, frontend/types/planner.ts, docs/backlog.md, docs/project-status.md
---

# Planner-05 Travel Dates and Starting Province

Status: Complete
Recommended commit message: `feat: add planner travel dates`

## Goal

Replace free-text trip starting point and manual duration selection with structured province and travel-date inputs while preserving the existing editable day timeline.

## Affected Scope

- `frontend/app/planner`
- `frontend/components/planner`
- `frontend/lib/planner-storage.ts`
- `frontend/types/planner.ts`
- `docs/backlog.md`
- `docs/project-status.md`

## Requirements

- Replace the free-text starting point with a province dropdown using the existing 77-province repository data.
- Replace the duration dropdown with departure and return date calendar inputs.
- Calculate trip duration inclusively from selected dates.
- Prevent return dates earlier than departure dates.
- Update route suggestions and Planner days when calculated duration changes.
- Persist starting province and travel dates in localStorage.
- Safely migrate existing drafts without losing itinerary items.
- Keep the destination province dropdown unchanged.

## Restrictions

- Do not add dependencies.
- Do not add maps, geocoding, AI, Supabase, or route optimization.
- Do not modify unrelated UI, routes, data records, or documents.
- Do not change destination province behavior.

## Acceptance Criteria

- Planner draft stores `startingProvinceId`, `departureDate`, and `returnDate`.
- Existing drafts migrate to the new contract and preserve timeline items.
- Day count is derived from departure and return dates using inclusive calculation.
- Return date cannot remain earlier than departure date.
- Suggested routes respond to the calculated trip duration.
- Planner timeline day count updates after date changes.
- No Thai mojibake appears in the affected Planner files.

## Validation

- Run `npm run build`.
- Test `/planner` only.
- Verify date calculation, invalid ranges, persistence, reload, migration, and province selection.
- Confirm no Thai mojibake in affected files.
- Confirm no dependency changes.
- Review changed files for scope compliance.

## Recommended Commit

`feat: add planner travel dates`
