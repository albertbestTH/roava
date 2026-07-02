# Prompt Protocol

RDK version: 1.1
Status: Source of truth
Last updated: 2 July 2026

## Purpose

The Prompt Protocol defines standard command verbs for Roava sprint work. It lets Founder and COT use shorter prompts while keeping Codex behavior consistent, scoped, and reviewable.

Protocol commands do not override docs/codex-instructions.md, docs/workflow-rules.md, docs/definition-of-done.md, or docs/validation-checklist.md.

## General Rules

- Read docs/codex-instructions.md before acting on protocol commands.
- Respect the current sprint brief or approved user request.
- Keep scope narrow.
- Do not introduce product, UI, dependency, data contract, or Supabase changes unless the command input explicitly approves them.
- If a command is ambiguous, make the safest reasonable assumption and state it in the final report.

## Plan

Purpose:
Create a proposed approach before implementation.

Expected input:
- Sprint name, feature idea, issue, or file area.
- Optional constraints, risks, and desired output.

Expected output:
- Brief implementation plan.
- Files or areas likely to change.
- Risks, assumptions, and validation strategy.
- No code changes unless the prompt explicitly says to implement after planning.

Codex must NOT:
- Modify files.
- Install dependencies.
- Create new routes or features.
- Treat a plan as Founder approval to execute.

Example:

```text
Plan Sprint 03.7 - Search UI Entry Point using the RDK.
```

## Execute

Purpose:
Implement an approved sprint brief or clearly scoped task.

Expected input:
- Approved sprint brief path or full task description.
- Restrictions and recommended commit message.

Expected output:
- Completed implementation or documentation changes.
- Validation results.
- Standard final report.

Codex must NOT:
- Expand scope beyond the approved brief.
- Redesign approved UI unless explicitly scoped.
- Install dependencies unless explicitly approved.
- Connect Supabase unless explicitly approved.
- Commit or push unless the user asks.

Example:

```text
Execute docs/sprints/sprint-03-7-search-ui-entry-point.md.
```

## Review

Purpose:
Inspect existing work for bugs, regressions, risks, missing validation, or scope drift.

Expected input:
- Branch, changed files, sprint name, or area to review.
- Optional review focus.

Expected output:
- Findings first, ordered by severity.
- File and line references where relevant.
- Open questions or assumptions.
- Brief summary and residual risks.

Codex must NOT:
- Modify files unless the prompt explicitly asks for fixes.
- Reformat unrelated files.
- Approve its own previous work without evidence.

Example:

```text
Review Sprint 03.6 changes against docs/validation-checklist.md.
```

## Refactor

Purpose:
Improve structure while preserving behavior.

Expected input:
- Target files, component area, repository layer, or sprint brief.
- Clear behavior preservation requirements.

Expected output:
- Refactored files.
- Explanation of what moved and what stayed unchanged.
- Validation results proving behavior is preserved.

Codex must NOT:
- Add new product features.
- Change UI appearance unless explicitly approved.
- Change data contracts unless explicitly scoped.
- Combine refactor with unrelated cleanup.

Example:

```text
Refactor route detail components to reduce duplicated presentation logic. Preserve UI.
```

## Validate

Purpose:
Check that current work meets the Definition of Done and validation checklist.

Expected input:
- Sprint name, route list, changed files, or validation target.
- Optional checklist items to prioritize.

Expected output:
- Validation performed.
- Pass/fail summary.
- Issues found and recommended next steps.
- Confirmation of dependency, UI, and scope status.

Codex must NOT:
- Modify files unless validation requires a tiny correction and the prompt allows fixes.
- Hide validation failures.
- Claim browser or TypeScript validation was performed if it was not.

Example:

```text
Validate Sprint 03.6 using docs/validation-checklist.md.
```

## Document

Purpose:
Create or update documentation only.

Expected input:
- Document name or topic.
- Required sections.
- Source docs or decisions to reflect.

Expected output:
- Documentation changes.
- Reading-order or source-of-truth updates when required.
- Documentation-only validation.

Codex must NOT:
- Modify application code.
- Modify CSS.
- Install dependencies.
- Add routes, features, or Supabase.

Example:

```text
Document the Search UI Entry Point plan in docs/sprints/sprint-03-7-search-ui-entry-point.md.
```

## Sync

Purpose:
Align status, indexes, and cross-document references after approved work.

Expected input:
- Completed sprint name.
- Files or docs that need status updates.
- Next sprint name, if known.

Expected output:
- Updated project status, README, or related documentation indexes.
- Clear statement of what was synchronized.

Codex must NOT:
- Rewrite product scope.
- Add new decisions without approval.
- Modify application code.
- Treat sync as permission to implement new work.

Example:

```text
Sync docs after RDK v1.1. Set next sprint to Sprint 03.7 - Search UI Entry Point.
```

## Short Prompt Examples

```text
Plan Sprint 03.7 using the RDK.
```

```text
Execute docs/sprints/sprint-03-7-search-ui-entry-point.md.
```

```text
Validate current frontend routes against the RDK checklist.
```

```text
Document Sprint 04.0 Supabase readiness audit. Docs only.
```

```text
Review the latest changes for scope drift and missing validation.
```

```text
Sync project status after Sprint 03.7.
```
