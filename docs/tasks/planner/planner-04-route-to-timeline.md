---
Task: Planner-04 Route to Timeline Import
Epic: Planner
Status: Complete
Priority: High
Dependencies: Planner-02 Trip Builder Timeline; Planner-03 Assisted Trip Builder
Type: Frontend
Scope: frontend/app/planner; frontend/components/planner; frontend/lib/planner-storage.ts; frontend/types/planner.ts; existing route repository read-only; docs/backlog.md; docs/project-status.md
---

# Planner-04 Route to Timeline Import

Status: Complete
Recommended commit message: `feat: import routes into trip timeline`

## Goal

Let travelers preview a suggested route and import that route's existing days and place stops into the editable Planner timeline.

## Affected Scope

- `frontend/app/planner`
- `frontend/components/planner`
- `frontend/lib/planner-storage.ts`
- `frontend/types/planner.ts`
- Existing route repository, read-only
- `docs/backlog.md`
- `docs/project-status.md`

## Requirements

- Let travelers preview a suggested route before importing it.
- Convert selected route days and valid place stops into Planner timeline days.
- Preserve valid Route and Place references through Planner item inputs.
- Safely extend trip duration when the imported route needs more days.
- Leave extra trip days empty when the current trip duration is longer than the route.
- Warn before replacing a non-empty itinerary.
- Prevent duplicate imported items.
- Keep imported days and stops editable, movable, and removable through existing Planner controls.
- Preserve localStorage migration and manual trip building behavior.

## Restrictions

- Do not add maps or geocoding.
- Do not add AI recommendations or optimization.
- Do not install or update dependencies.
- Do not add Supabase, authentication, or account sync.
- Do not add new dataset records.
- Do not modify unrelated application files or documents.

## Acceptance Criteria

- Suggested routes expose a preview before timeline import.
- Import replaces the timeline only after warning when the draft already has items.
- Imported route anchor and valid place stops appear in the day timeline.
- Duplicate route/place items are skipped during import.
- Longer route imports extend trip duration safely.
- Longer current drafts retain empty extra days after import.
- Imported items remain editable through existing move/remove controls.
- Draft persistence continues through localStorage.
- Existing manual add/remove/reorder behavior remains intact.

## Validation

- Production build and TypeScript pass.
- Planner route preview renders from existing route repository data.
- Timeline import storage logic is validated for duration extension, duplicate prevention, replacement, and persistence shape.
- `/planner` route loads.
- `git diff --check` passes.
- Changed files remain within affected scope.
- No dependency changes.

## Recommended Commit

`feat: import routes into trip timeline`
