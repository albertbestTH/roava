# Definition Of Done

RDK version: 1.0
Status: Source of truth
Last updated: 2 July 2026

## Documentation Sprint

A documentation sprint is done when:

- Requested docs are created or updated.
- Source-of-truth links or reading order are updated when required.
- No application code is changed.
- No CSS is changed.
- No dependency files are changed.
- Documentation does not introduce unapproved product scope.
- Final report confirms documentation-only scope.

## Frontend Sprint

A frontend sprint is done when:

- Requested pages, flows, or components are implemented.
- Existing approved UI remains intact unless UI changes were explicitly scoped.
- Components receive typed props where applicable.
- Pages use repository functions instead of importing raw data directly.
- TypeScript passes.
- Relevant browser routes are checked.
- Console errors are checked for validated routes.
- No dependency changes occur unless approved.
- Final report lists files, routes, validation, UI differences, and limitations.

## Data Or Model Sprint

A data or model sprint is done when:

- Data contracts are followed.
- Any required type changes are documented.
- Mock data remains realistic and internally consistent.
- Repository functions expose data to pages/components.
- Raw data imports are not added to presentation components.
- Relationship keys and slugs are validated.
- Search projections or dependent repositories are updated when required.
- No Supabase connection is added unless approved.

## UI Sprint

A UI sprint is done when:

- UI changes match the approved design direction.
- Existing visual language, spacing, typography, colors, and radius remain consistent.
- Responsive states are checked.
- Text does not overlap or overflow obvious containers.
- Browser validation is performed on relevant routes.
- Console errors are checked.
- Any intentional visual differences are reported.

## Refactor Sprint

A refactor sprint is done when:

- Behavior remains the same unless explicitly scoped.
- Existing routes and flows still work.
- Code is simpler, more reusable, or better aligned with architecture.
- Tests or TypeScript checks pass where available.
- Browser validation is performed if user-facing behavior could be affected.
- No unrelated cleanup is included.
- Final report explains what moved and what stayed unchanged.
