# Roava UI Polish Backlog

Status: Product UX audit output
Source task: `docs/tasks/polish/polish-01-product-ux-audit.md`
Last updated: 3 July 2026

## Severity

- P0: Blocks a core user journey or creates a serious trust/accessibility failure.
- P1: Noticeably hurts a core MVP flow and should be fixed in the next polish sprint.
- P2: Improves clarity, confidence, or polish but does not block MVP use.

## Audit Summary

No P0 issues were confirmed from the documentation/source review. The highest-value polish work is Planner clarity and Explore filter usability. The MVP has broad route coverage and working discovery surfaces, but a few flows still expose implementation shape too directly: long filter rows, deterministic Planner suggestions without enough explanation, UI-only auth buttons, and mixed-language labels.

Latest completed polish sprint: UX2-01 Information Architecture Cleanup.

Recommended next implementation sprint: Polish-02 Planner and Explore UX Fixes.

## Prioritized Issues

| ID | Page | Evidence | Severity | Recommended fix | Affected files |
| --- | --- | --- | --- | --- | --- |
| UX-001 | Planner | Assisted Start defaults `guideProvinceId` to `provinceOptions[0]?.id`, so suggestions can appear before the traveler intentionally chooses a destination. | P1 | Start with no destination selected, show an intentional empty prompt, and only show suggestions after a province choice or explicit default confirmation. | `frontend/components/planner/trip-planner.tsx` |
| UX-002 | Planner | Route preview import warns inline and requires pressing the same primary button again, but there is no separate cancel action or clearer replacement confirmation state. | P1 | Add an explicit confirm/cancel confirmation row for replacing a non-empty itinerary, including the route title and current item count. | `frontend/components/planner/trip-planner.tsx`, `frontend/app/planner/planner-styles.ts` |
| UX-003 | Planner | Planner has several dense panels in one long page: Assisted Start, route preview, draft settings, manual pickers, timeline, and sticky summary. This is especially heavy on mobile. | P1 | Split Planner into clearer progressive sections or add compact anchors/tabs for Start, Timeline, and Add Items while preserving current layout language. | `frontend/components/planner/trip-planner.tsx`, `frontend/app/planner/planner-styles.ts` |
| UX-004 | Planner | Manual route adding and route timeline importing are visually close but behavior differs: one adds a route item to a chosen day, the other replaces the timeline after preview. | P1 | Rename and separate CTAs so travelers understand "add as item" versus "import full timeline". | `frontend/components/planner/trip-planner.tsx` |
| UX-005 | Planner | Imported route preview displays stop list, but imported items become generic day cards without context that they came from a route import. | P2 | Add a small source note after import, such as "นำเข้าจาก [route]", without locking editing behavior. | `frontend/lib/planner-storage.ts`, `frontend/types/planner.ts`, `frontend/components/planner/trip-planner.tsx` |
| UX-006 | Planner | Save state says "บันทึกแล้ว" for localStorage; users could infer account sync despite project status saying Planner is browser-local. | P1 | Copy should consistently say local draft/browser save, especially near Trip Summary and save pill. | `frontend/components/planner/trip-planner.tsx` |
| UX-007 | Explore | Province filter renders all province options in one group from `provinces.map`, which means 77 options compete inside a chip row. | P1 | Collapse province selection behind region-first grouping, a select, or a scrollable compact picker with clearer active state. | `frontend/app/explore/page.tsx`, `frontend/components/explore/explore-sections.tsx`, `frontend/app/explore/explore-styles.ts` |
| UX-008 | Explore | Filter counts are global counts, not counts after current filters. Example: category/province chips can show counts that do not reflect the current region or duration. | P1 | Recompute option counts against the active filter context, or label counts as total dataset counts. | `frontend/app/explore/page.tsx` |
| UX-009 | Explore | Region and province filters can conflict: selecting a region does not constrain the province list to that region. | P1 | When a region is active, prioritize provinces in that region and de-emphasize or hide incompatible provinces. | `frontend/app/explore/page.tsx`, `frontend/components/explore/explore-sections.tsx` |
| UX-010 | Explore | The page shows Routes, Places, and Provinces sections sequentially for every filter result; mobile users may need to scroll through large sections before reaching the entity type they care about. | P2 | Add compact result-type jump links or a segmented section nav near the summary. | `frontend/components/explore/explore-sections.tsx`, `frontend/app/explore/explore-styles.ts` |
| UX-011 | Search | Empty query suggestions are helpful, but search has no visible recent searches or route back to Explore filters for category/province intent. | P2 | Add suggestion grouping by entity type and a secondary "สำรวจด้วยตัวกรอง" link to Explore. | `frontend/components/search/search-sections.tsx`, `frontend/app/search/page.tsx` |
| UX-012 | Header / Footer | Header exposes "เข้าสู่ระบบ" and "สมัครใช้งาน" buttons even though authentication is explicitly not started. They are buttons with no action. | P1 | Hide auth buttons until scoped, or mark them disabled/coming soon with accessible copy. | `frontend/components/layout/site-header.tsx` |
| UX-013 | Header / Footer | Desktop navigation includes anchor links `/#map` and `/#features`; when coming from deeper pages this jumps back to homepage sections rather than an app-level map or feature page. | P2 | Rename as homepage section links or move them to footer/secondary nav. | `frontend/components/layout/site-header.tsx`, `frontend/components/layout/site-footer.tsx` |
| UX-014 | Home | Region cards slice province links to seven per region and use "ดูจังหวัดทั้งหมด" for the rest, which hides several provinces without explaining the preview limit. | P2 | Add "แสดงบางจังหวัด" style copy or an Explore/Province CTA per region. | `frontend/components/home/home-discovery-sections.tsx` |
| UX-015 | Routes / Places / Provinces listing | Listing pages provide grids and headings, but audit should verify whether sorting/filtering affordances are sufficient after data expanded to 70 routes, 110+ places, and 77 provinces. | P2 | Add lightweight sort/filter entry points only where data volume makes scanning difficult. | `frontend/app/routes/page.tsx`, `frontend/app/places/page.tsx`, `frontend/app/provinces/page.tsx` |
| UX-016 | Route detail | Google Maps URL can include multiple waypoints from all route stops; project status already notes practical stop-count limitations. | P1 | Add a fallback note or split export behavior before users depend on long routes. | `frontend/app/routes/[slug]/page.tsx`, `frontend/components/route/route-hero.tsx` |
| UX-017 | Place detail | Place map preview depends on coordinates when available and falls back to text query. Some anchor destinations intentionally omit optional facts. | P2 | Show a clear "ตำแหน่งโดยประมาณ/ค้นหาบน Google Maps" distinction when coordinates are unavailable. | `frontend/app/places/[slug]/page.tsx`, `frontend/components/place/place-map-preview.tsx` |
| UX-018 | Province detail | Province hero renders `province.description`; new province records may intentionally omit descriptions until verified editorial data is approved. | P2 | Use an explicit fallback description for minimal province records to avoid blank or weak hero copy. | `frontend/app/provinces/[slug]/page.tsx` |
| UX-019 | Mobile navigation | Header uses the same desktop navigation component; audit should verify mobile fit because many nav links are now present: Explore, Planner, Routes, Places, Provinces, Mobile Preview, anchors, auth actions. | P1 | Add or validate a mobile-specific public navigation pattern with accessible menu behavior. | `frontend/components/layout/site-header.tsx`, `frontend/app/roava-styles.ts` |
| UX-020 | Whole product | English labels remain visible in public Thai-first UI, including "Explore Roava", "Matching Routes", "Route Preview", "Trip Summary", and "Draft Itinerary". | P2 | Decide which labels are intentional product terminology and localize the rest for Thai-first consistency. | `frontend/components/explore/explore-sections.tsx`, `frontend/components/planner/trip-planner.tsx`, `frontend/components/search/search-sections.tsx` |

## Completed Polish Items

| Sprint | Scope | Outcome | Files |
| --- | --- | --- | --- |
| UX2-01 Information Architecture Cleanup | Header navigation and discovery listing pages | Primary navigation now focuses on Home, Explore, Planner, Search, and More; Routes, Places, and Provinces live under More; discovery listing pages are grouped with headings and counts. | `frontend/components/layout/site-header.tsx`, `frontend/app/routes/page.tsx`, `frontend/app/places/page.tsx`, `frontend/app/provinces/page.tsx`, `frontend/app/globals.css` |
| Polish-02A Sticky Header and Back-to-Top | Shared page navigation | Main site header remains visible while scrolling and a fixed accessible back-to-top button appears after scrolling down. | `frontend/components/layout/site-header.tsx`, `frontend/components/layout/back-to-top-button.tsx`, `frontend/app/globals.css` |

## Recommended Polish Sprints

### Polish-02 Planner and Explore UX Fixes

Focus:
- Planner default destination behavior.
- Planner replacement confirmation clarity.
- Planner local-save copy.
- Explore province filter scalability.
- Explore contextual filter counts.
- Mobile checks for Planner and Explore.

Suggested commit: `fix: polish planner and explore ux`

### Polish-03 Navigation and Trust Polish

Focus:
- Header auth buttons while auth is not implemented.
- Mobile public navigation.
- Google Maps export expectation-setting.
- Place/province fallback copy for incomplete verified data.

Suggested commit: `fix: polish navigation and trust cues`

## Deferred / Not In Scope

- Full redesign of the visual system.
- Authentication, favorites, accounts, or Supabase.
- Maps, geocoding, AI planning, optimization, or bookings.
- New dataset records.
- New route/place/province domain contracts unless a future sprint approves them.

## Validation Notes

- This audit did not change application code, CSS, data, or dependencies.
- Evidence is based on static source review of the current MVP implementation.
- Browser/mobile visual testing should be performed in the future implementation polish sprint before fixing layout-sensitive issues.
