# Roava Tasks

Status: RDK v2 task index
Last updated: 3 July 2026

## Purpose

This folder stores approved Roava task briefs that are smaller and more operational than epic plans or sprint history.

Tasks exist so COT and the Founder can approve short work packets, then Codex can execute them with a short prompt such as:

`Execute docs/tasks/planner/planner-02-trip-builder-timeline.md`

## Folder Structure

Tasks should be grouped by product area or epic:

- `docs/tasks/planner/` - Trip planner tasks.
- `docs/tasks/discovery/` - Home, Explore, Search, Routes, Places, and Provinces discovery tasks.
- `docs/tasks/foundation/` - Data, architecture, documentation, and RDK foundation tasks.
- `docs/tasks/ui/` - UI polish and design-system execution tasks.

Create new folders only when a task does not naturally fit an existing area.

## Metadata Header

Every task brief must start with this minimal metadata header:

```yaml
---
Task: Human-readable task name
Epic: Product area or epic name
Status: Planned | Approved | In Progress | Blocked | Complete | Deferred
Priority: Critical | High | Medium | Low
Dependencies: None or task/document names
Type: Documentation | Frontend | Data | Refactor | Fix | Validation | Infrastructure
Scope: Allowed files, folders, or product surfaces
---
```

## Status Rules

- `Planned`: Captured but not yet approved for execution.
- `Approved`: Ready for Codex execution.
- `In Progress`: Currently being executed.
- `Blocked`: Cannot continue without a decision or external change.
- `Complete`: Implemented or documented and validated.
- `Deferred`: Intentionally postponed.

## Execution Rules

- Codex must read `docs/codex-instructions.md`, `docs/prompt-protocol.md`, and the task brief before execution.
- Codex must keep work inside the task `Scope` unless a blocking issue requires an explicitly documented exception.
- Task briefs should not redefine product strategy; use `docs/product-brief.md`, `docs/mvp-scope.md`, and `docs/project-status.md` as source of truth.
- Completed task status should be reflected in `docs/backlog.md` when the backlog is updated.