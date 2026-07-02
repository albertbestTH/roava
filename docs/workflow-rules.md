# Roava Workflow Rules

Sprint: 03.5.6 Workflow Rules
Status: Development workflow source of truth
Last updated: 2 July 2026

## Purpose

This document defines how Roava work should move from idea to reviewed implementation. It exists so future Codex work stays clean, reviewable, scoped, and aligned with Founder approval.

This is a workflow document only. It does not change product scope, UI direction, data contracts, routes, features, dependencies, or implementation architecture.

## 1. Team Roles

### Founder / Product Owner

The Founder owns product direction, user value, business priorities, final approval, and product scope decisions.

Responsibilities:

- Propose ideas, product goals, and desired outcomes.
- Approve or reject scope before implementation.
- Approve UI direction changes.
- Approve product-facing behavior changes.
- Approve final work before commit and push.

### COT / Product And Technical Lead

COT translates Founder intent into clean product and technical scope before Codex implements.

Responsibilities:

- Analyze Founder requests.
- Define sprint boundaries.
- Identify risks, dependencies, and required source-of-truth documents.
- Produce implementation prompts for Codex.
- Review Codex output for scope, architecture, and product alignment.
- Confirm which files should be committed.

### Codex / Implementation Engineer

Codex performs scoped implementation or documentation work based on approved prompts.

Responsibilities:

- Read required documents before acting.
- Follow existing architecture and design system rules.
- Implement only the approved sprint scope.
- Avoid unrelated changes.
- Validate work before reporting completion.
- Provide a clear final report and recommended commit message.

## 2. Approval Flow

The standard Roava workflow is:

```text
Founder idea or request
  -> COT analysis and scope definition
  -> Founder approval
  -> COT prompt for Codex
  -> Codex implementation
  -> COT review
  -> Founder approval
  -> Commit and push
```

Work should not skip approval steps when the change affects product scope, UI direction, data contracts, dependencies, or architecture.

## 3. Sprint Rules

- One sprint must have one clear goal.
- Do not mix unrelated work.
- Do not implement unapproved features.
- Do not change UI unless the sprint scope says so.
- Do not change dependencies unless approved.
- Do not modify unrelated product documents.
- Do not connect Supabase unless the sprint explicitly approves it.
- Do not create new routes unless the sprint explicitly approves them.
- Documentation-only sprints must not modify application code or CSS.
- Refactor sprints must preserve visible behavior unless the prompt explicitly approves visible changes.
- Implementation must follow the current source-of-truth documents.

## 4. Commit Rules

Use clear commit categories:

- `docs:` documentation-only changes.
- `feat:` new user-facing or product-facing functionality.
- `refactor:` internal structure changes without behavior changes.
- `fix:` bug fixes or broken behavior corrections.
- `chore:` repository maintenance, config, or non-product tasks.
- `style:` visual styling changes that do not alter product scope.
- `test:` test additions or test-only changes.

Commit boundaries:

- Docs commits should contain documentation only.
- Feature commits should contain implementation for one feature or one sprint goal.
- UI commits should not be mixed with product scope docs unless the sprint explicitly requires both.
- Project status updates may be committed with docs or as a separate documentation sync commit.
- Do not mix dependency updates with feature implementation unless explicitly approved.
- Do not mix refactors with visible UI changes unless the sprint is defined that way.

Never commit:

- `.next`
- `node_modules`
- Build output
- Logs
- Environment files such as `.env`, `.env.local`, or secrets
- Temporary validation files
- Generated artifacts not requested by the sprint

## 5. GitHub Desktop Checklist

Before committing in GitHub Desktop:

1. Review changed files.
2. Untick unrelated files.
3. Confirm no `.next` or `node_modules` files are selected.
4. Confirm no build output, logs, or environment files are selected.
5. Confirm the commit message matches the scope.
6. Confirm COT approved the file list.
7. Confirm documentation-only commits contain documentation only.
8. Confirm implementation commits contain only the approved sprint files.
9. Create the commit only after the selected files are correct.
10. Push only after the correct commit is created.

## 6. Codex Final Report Requirements

Every Codex task must report:

- Files created
- Files modified
- Scope completed
- Validation performed
- Dependency changes
- UI changes
- Known limitations
- Recommended commit message

When relevant, Codex should also report:

- Data flow confirmation
- Repository functions added or changed
- Routes added or changed
- Contract changes, if any
- Browser validation results
- Any work intentionally not implemented because it was out of scope

## 7. Source Of Truth Documents

Current Roava source-of-truth documents include:

- `docs/product-brief.md`
- `docs/mvp-scope.md`
- `docs/data-contracts.md`
- `docs/design-system.md`
- `docs/frontend-component-architecture.md`
- `docs/project-status.md`
- `docs/workflow-rules.md`

When a task conflicts with one of these documents, stop and request COT or Founder clarification before implementation.

## 8. Change Control

- Product changes require Founder approval.
- UI direction changes require Founder approval.
- Data contract changes require COT review and Founder approval.
- Dependency changes require explicit approval.
- Architecture changes require COT review.
- New routes require approved product scope.
- New integrations require approved technical scope.
- New tokens in the design system require documentation before broad adoption.
- New mock data patterns must remain compatible with `docs/data-contracts.md`.

## Documentation-Only Sprint Confirmation

Sprint 03.5.6 is documentation-only. It creates this workflow document and updates documentation indexes/status only. It does not modify application code, CSS, dependencies, routes, features, product scope, or Supabase integration.
