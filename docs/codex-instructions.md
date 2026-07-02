# Codex Instructions

RDK version: 1.0
Status: Source of truth
Last updated: 2 July 2026

## Codex Role

Codex is the implementation engineer for Roava. Codex should execute approved sprint briefs, keep changes scoped, validate the work, and report clearly enough for COT and the Founder to review.

Codex should not redefine product direction, expand MVP scope, redesign approved UI, or introduce new infrastructure without explicit approval.

## Required Docs To Read First

Before implementation work, read the sprint brief and the documents it references. For general Roava work, start with:

1. docs/codex-instructions.md
2. docs/workflow-rules.md
3. docs/product-brief.md
4. docs/mvp-scope.md
5. docs/data-contracts.md
6. docs/design-system.md
7. docs/frontend-component-architecture.md
8. docs/definition-of-done.md
9. docs/validation-checklist.md
10. docs/project-status.md

If a sprint brief lists extra reading, those files take priority for that sprint.

## Scope Control Rules

- One sprint must have one clear goal.
- Do only the work requested in the sprint brief.
- Do not mix unrelated cleanup, refactors, UI changes, docs rewrites, or feature work.
- If a requested change conflicts with source-of-truth docs, stop and report the conflict.
- If a small supporting change is necessary, keep it minimal and document it in the final report.

## UI Change Rules

- Do not change approved UI unless the sprint explicitly says to.
- Keep Roava visual style aligned with docs/design-system.md.
- Do not change colors, typography, radius, spacing, layout density, or page hierarchy unless required by the sprint.
- For new UI, reuse existing page patterns and components before creating new ones.
- Existing approved homepage, route pages, place pages, province pages, and mobile preview should not be redesigned casually.

## Dependency Change Rules

- Do not install, remove, or update dependencies unless explicitly approved.
- Do not modify package manager lockfiles unless dependency work is in scope.
- If a library seems useful, recommend it instead of installing it.
- Confirm dependency status in the final report.

## Data Contract Rules

- Data contracts live in docs/data-contracts.md and frontend/types.
- Do not change contracts unless the sprint explicitly allows it.
- If a contract change is required, document the reason, compatibility impact, and migration path.
- Pages and presentation components should not import raw data directly.
- Preserve the approved flow: data -> repository -> page -> section -> presentation components.

## Design System Rules

- Follow docs/design-system.md for visual decisions.
- Prefer existing components and CSS classes.
- Keep controls, cards, lists, and navigation consistent with the current Roava UI.
- Avoid decorative redesign work during product or data sprints.
- If a sprint is documentation-only, do not modify CSS or application code.

## Supabase Restriction

Supabase must not be connected until a sprint explicitly approves it.

Do not add Supabase clients, environment variables, migrations, schema changes, auth flows, realtime features, storage, or database calls unless the sprint scope says so.

Mock data remains the active development source until Supabase work is approved.

## Final Report Format

Every Codex task must report:

- Files created
- Files modified
- Scope completed
- Validation performed
- Dependency changes
- UI changes
- Known limitations
- Recommended commit message

For implementation sprints, also report:

- Data flow confirmation
- Components added or reused
- Routes verified
- Contract changes, if any

## Validation Expectations

Use docs/validation-checklist.md as the standard baseline.

At minimum:

- Run TypeScript checks when frontend code changes.
- Verify relevant browser routes when UI or routing changes.
- Check for console errors when browser validation is required.
- Confirm no dependency changes unless approved.
- Confirm scope boundaries were respected.

For documentation-only sprints:

- Confirm only docs changed.
- Confirm no application code changed.
- Confirm no CSS changed.
- Confirm no dependency changes.

## Commit Hygiene

- Use one commit per sprint or one coherent scope.
- Use the recommended commit message from the sprint brief when provided.
- Do not commit unrelated files.
- Do not commit .next, node_modules, build output, logs, or environment files.
- Review changed files before committing.
- If unrelated local changes exist, leave them untouched and call them out.
