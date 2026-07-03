---
Task: Planner-03 Assisted Trip Builder
Epic: Planner
Status: Complete
Priority: High
Dependencies: Planner-02 Trip Builder Timeline
Type: Frontend
Scope: frontend/app/planner; frontend/components/planner; frontend/lib/planner-storage.ts; frontend/types/planner.ts; existing route repository read-only; docs/backlog.md; docs/project-status.md
---

# Planner-03: Assisted Trip Builder

Status: Complete
Recommended commit message: `feat: add assisted trip builder`

## Goal

Add a guided start flow to the existing Planner so travelers can begin from starting point, destination province, duration, and travel style while preserving the manual day-based trip builder.

## Affected Scope

Allowed files and folders:

- `frontend/app/planner`
- `frontend/components/planner`
- `frontend/lib/planner-storage.ts`
- `frontend/types/planner.ts`
- Existing route repository, read-only
- `docs/backlog.md`
- `docs/project-status.md`

## Requirements

- Add a guided start flow for starting point, destination province, duration, and travel style.
- Show multiple matching existing routes, never one forced answer.
- Let travelers add a suggested route.
- Let travelers continue with a blank custom trip.
- Preserve the current day timeline.
- Preserve manual ordering.
- Preserve localStorage draft behavior.
- Preserve full traveler control.
- Use existing repository data only.
- Keep existing Route and Place add-to-trip actions working.

## Restrictions

- Do not add maps or geocoding.
- Do not add AI recommendations.
- Do not add route optimization.
- Do not add Supabase.
- Do not add authentication.
- Do not install, remove, or update dependencies.
- Do not add new dataset records.
- Do not modify route data.
- Do not redesign UI outside Planner.

## Acceptance Criteria

- `/planner` includes an assisted start panel.
- Travelers can enter a starting point.
- Travelers can select a destination province.
- Travelers can select duration.
- Travelers can select travel style.
- Matching route suggestions are displayed from existing route data.
- Suggestions present multiple options when matching data exists.
- A suggested route can be added to the existing day timeline.
- Travelers can continue with a blank custom trip.
- Existing manual add, remove, reorder, clear, and move-between-days controls remain available.
- Existing localStorage drafts continue to load.
- No maps, geocoding, AI, Supabase, dependencies, or new data are added.

## Validation

- Run TypeScript and production build checks.
- Validate `/planner` loads.
- Validate affected route/place add-to-trip actions still load.
- Confirm route suggestions are derived from existing route catalog metadata.
- Confirm no dependency changes.
- Confirm no Supabase, maps, AI, route optimization, or new dataset records.
- Run `git diff --check` on affected files.
- Review changed files for scope compliance.

## Recommended Commit

`feat: add assisted trip builder`