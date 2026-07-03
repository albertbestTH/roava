---
Task: UX2-01 Information Architecture Cleanup
Epic: Polish
Status: Complete
Priority: High
Dependencies: Polish-02A Sticky Header and Back-to-Top
Type: Frontend
Scope: frontend/components/layout, frontend/components/route, frontend/components/place, frontend/components/province, frontend/app/routes, frontend/app/places, frontend/app/provinces, frontend/app/globals.css, docs/backlog.md, docs/ui-polish-backlog.md, docs/project-status.md
---

# UX2-01 Information Architecture Cleanup

Status: Complete
Recommended commit message: `feat: organize roava discovery navigation`

## Goal

Make Roava discovery easier to understand by simplifying the primary header journey and organizing the main discovery listing pages into clearer grouped sections.

## Affected Scope

- `frontend/components/layout`
- `frontend/components/route`
- `frontend/components/place`
- `frontend/components/province`
- `frontend/app/routes`
- `frontend/app/places`
- `frontend/app/provinces`
- `frontend/app/globals.css`
- `docs/backlog.md`
- `docs/ui-polish-backlog.md`
- `docs/project-status.md`

## Requirements

- Simplify the primary header navigation to `หน้าแรก`, `สำรวจ`, `วางแผน`, `ค้นหา`, and `เพิ่มเติม`.
- Move Routes, Places, and Provinces into the `เพิ่มเติม` menu.
- Remove `ฟีเจอร์` from the primary traveler journey without deleting unrelated application code.
- Organize `/routes` into clear groups using existing duration, region, and travel-style metadata.
- Organize `/places` by existing place categories.
- Organize `/provinces` by the six existing Roava regions.
- Add clear section headings and result counts.
- Preserve all existing links, filters, repository data flow, and detail pages.
- Move the Back-to-Top button closer to the right viewport edge on desktop without changing behavior.
- Keep safe right and bottom spacing for Back-to-Top on mobile.
- Ensure all Thai text remains valid UTF-8.

## Restrictions

- Do not add the interactive map.
- Do not redesign detail pages.
- Do not add new data or dependencies.
- Do not modify Planner, Search, or Explore logic.
- Do not change Back-to-Top behavior beyond placement.
- Do not modify files outside the approved affected scope.

## Acceptance Criteria

- Header primary navigation shows only the approved top-level journey.
- The `เพิ่มเติม` menu contains discovery links for Routes, Places, and Provinces.
- `/routes` presents grouped route discovery with counts and valid route links.
- `/places` presents category-grouped place discovery with counts and valid place links.
- `/provinces` presents region-grouped province discovery with counts and valid province links.
- Back-to-Top placement no longer covers central content on desktop and remains safe on mobile.
- Existing detail pages and repository data flow remain unchanged.
- No dependency, data, Planner, Search, or Explore logic changes are introduced.

## Validation

- Run `npm run build`.
- Check header and `เพิ่มเติม` menu on desktop and mobile.
- Check `/routes`, `/places`, and `/provinces`.
- Confirm grouping, counts, and links.
- Confirm Back-to-Top placement on desktop and mobile.
- Check for no horizontal overflow, console errors, or mojibake in the affected UI.
- Run `git diff --check`.
- Review changed files for scope compliance.

## Recommended Commit

`feat: organize roava discovery navigation`
