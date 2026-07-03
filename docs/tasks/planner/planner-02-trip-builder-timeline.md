---
Task: Planner-02 Trip Builder Timeline
Epic: Planner
Status: Complete
Priority: High
Dependencies: Planner-01 Trip Planner Foundation; MVP-Review-01 Product Hardening Sprint
Type: Frontend
Scope: frontend/app/planner; frontend/components/planner; frontend/lib/planner-storage.ts; frontend/types/planner.ts; docs/data-contracts.md; docs/project-status.md
---

# Planner-02: Trip Builder Timeline

Status: Complete
Recommended commit message: `feat: build day-based trip builder`

## Goal

Upgrade the existing Roava Planner from a flat saved list into a day-based Trip Builder timeline.

The planner should let travelers organize Routes and Places across Day 1...Day N while keeping the draft local, manual, and fully controlled by the traveler.

## Affected Scope

Allowed files and folders:

- `frontend/app/planner`
- `frontend/components/planner`
- `frontend/lib/planner-storage.ts`
- `frontend/types/planner.ts`
- `docs/data-contracts.md`
- `docs/project-status.md`

Do not modify files outside this affected scope unless a blocking issue is discovered and explicitly documented before implementation.

## Requirements

- Upgrade the existing flat planner into day-based trip building.
- Add an editable trip starting point.
- Create Day 1...Day N from the selected trip duration.
- Allow travelers to move Places and Routes between days.
- Allow manual ordering within each day.
- Allow adding, removing, and clearing items.
- Preserve existing localStorage drafts through a safe migration.
- Prevent duplicate items.
- Keep the traveler fully in control; do not auto-select one fixed route.
- Use existing repository data only.
- Provide clear empty, saved, and migration states.
- Keep controls accessible and mobile-friendly.
- Keep existing Route and Place add-to-trip actions working.
- Update planner-related data contracts if the local draft shape changes.
- Update project status after completion.

## Restrictions

- Do not add maps or geocoding.
- Do not add distance or time calculations.
- Do not add AI recommendations.
- Do not add route optimization.
- Do not add authentication or Supabase.
- Do not install, remove, or update dependencies.
- Do not add new dataset records.
- Do not redesign UI outside Planner.
- Do not change existing Route, Place, Province, Search, Explore, or Homepage behavior.
- Do not treat localStorage drafts as account-synced saved trips.

## Acceptance Criteria

- `/planner` displays a day-based trip timeline instead of a flat item list.
- Trip duration creates the expected number of day sections.
- Starting point can be edited and persists with the draft.
- Routes and Places can be added to a selected day.
- Items can be moved between days.
- Items can be manually reordered within a day.
- Items can be removed individually.
- The full draft can be cleared.
- Duplicate Routes and Places are prevented.
- Existing flat localStorage drafts migrate safely without losing items.
- Add-to-trip actions on Route and Place detail pages still add items to the planner draft.
- Empty, saved, and migration states are visible and understandable.
- Planner controls are usable on desktop and mobile.
- No dependencies, Supabase, auth, maps, optimization, or new data are added.

## Validation

- Run production build and TypeScript checks.
- Test only `/planner` and existing Route/Place add-to-trip actions.
- Confirm draft persistence after refresh.
- Confirm flat draft migration behavior where possible.
- Confirm duration changes create/remove day sections safely.
- Confirm day movement works.
- Confirm manual ordering within each day works.
- Confirm remove and clear interactions work.
- Confirm duplicates are prevented.
- Check Planner desktop and mobile layout.
- Check browser console for Planner-related errors or warnings.
- Confirm no dependency changes.
- Confirm no Supabase, auth, maps, AI, route optimization, or new dataset records.
- Review changed files and confirm they stay inside the affected scope.

## Recommended Commit

`feat: build day-based trip builder`