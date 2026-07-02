# Validation Checklist

RDK version: 1.0
Status: Source of truth
Last updated: 2 July 2026

Use this checklist at the end of every Codex sprint. Apply only the sections relevant to the sprint type, but always confirm scope, dependency status, and changed files.

## TypeScript

- Run TypeScript checks when frontend code, types, data, or imports change.
- Confirm the result in the final report.
- If checks cannot be run, explain why and identify residual risk.

## Browser Routes

When UI, routing, or page data changes, verify relevant routes in the browser.

Baseline routes to consider:

- /
- /routes
- /routes/[valid slug]
- /places
- /places/[valid slug]
- /provinces
- /provinces/[valid slug]
- Relevant invalid slug states

Use the sprint brief to choose the exact route list.

## Console Errors

- Check browser console errors for routes validated in the browser.
- Ignore unrelated favicon noise only when clearly harmless.
- Report any real console errors and whether they were fixed.

## Dependency Changes

- Confirm package files and lockfiles did not change unless dependency work was approved.
- If dependencies changed intentionally, list what changed and why.
- Do not install dependencies during documentation-only sprints.

## Visual Regression

- Confirm approved pages still match the current Roava visual direction.
- For new UI, confirm it uses existing components and design patterns.
- Check responsive behavior when layout or component structure changes.
- Report any intentional UI difference.

## Git Hygiene

- Review changed files before final reporting.
- Confirm unrelated files were not modified.
- Confirm build output, logs, environment files, .next, and node_modules are not included.
- Mention unrelated pre-existing changes if present.

## Scope Compliance

- Confirm the sprint goal was completed.
- Confirm restrictions were respected.
- Confirm no Supabase, planner, login, favorites, full Search UI, or other out-of-scope feature was added unless explicitly approved.
- Confirm documentation-only sprints changed documentation only.
