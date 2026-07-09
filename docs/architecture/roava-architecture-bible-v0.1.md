# Roava Architecture Bible v0.1

**Status:** Draft for Founder Review  
**Date:** 2026-07-08  
**Purpose:** กำหนดแนวทาง Architecture ของ Roava เพื่อให้พัฒนาเป็น Production-grade Platform ได้โดยไม่หลงทิศ และใช้ Codex อย่างคุ้มค่า

---

## 1. Architecture Principle

Roava ต้องถูกพัฒนาเหมือน Software Company จริง

ไม่ใช่:

```text
Prompt → Code → Fix → Fix → Fix
```

แต่เป็น:

```text
Product Decision
↓
Architecture Decision
↓
Micro Task
↓
Implementation
↓
Review
↓
Commit
```

---

## 2. System Layers

```text
UI Layer
↓
Feature Components
↓
Hooks / State
↓
Data Repository
↓
API Layer
↓
External Data Sources / Database
```

### Rule

UI ไม่ควรรู้ว่า data มาจาก mock, database หรือ external API

UI ควรเรียกผ่าน Repository/Service abstraction เสมอเมื่อระบบโตขึ้น

---

## 3. Frontend Architecture

Suggested structure:

```text
frontend/
├── app/
│   ├── page.tsx
│   ├── explore/
│   ├── planner/
│   ├── routes/
│   ├── places/
│   ├── provinces/
│   └── api/
├── components/
│   ├── layout/
│   ├── home/
│   ├── planner/
│   ├── route/
│   ├── place/
│   ├── province/
│   └── ui/
├── lib/
│   ├── data/
│   ├── repositories/
│   ├── services/
│   ├── utils/
│   └── validation/
├── types/
└── styles/
```

---

## 4. Component Rules

### Page Component

หน้าที่:

- Compose sections
- Fetch/prepare page-level data
- Pass props
- No heavy business logic

### Feature Component

หน้าที่:

- Render feature UI
- Handle feature-specific layout
- Receive typed props

### UI Component

หน้าที่:

- Reusable primitive
- Button, Card, Badge, Input, Dropdown, Modal
- No product-specific data fetching

### Forbidden

- UI component เรียก external API เอง
- Component ใหญ่เกินไป
- Business logic ซ่อนใน JSX
- Styling ซ้ำหลายที่โดยไม่มี system

---

## 5. Data Access Rule

Current MVP อาจยังใช้ mock-db ได้

แต่ระยะถัดไปควรแยกเป็น:

```text
components
↓
repositories
↓
data sources
```

Example:

```ts
const routes = await routeRepository.findFeatured()
```

แทน:

```ts
import { routes } from '@/lib/mock-db'
```

---

## 6. External API Rule

ห้าม Frontend เรียก External API โดยตรง

Pattern:

```text
Frontend
↓
/api/tat/places
↓
Roava API handler
↓
TAT API
```

Reason:

- Hide key
- Cache
- Normalize
- Combine sources
- Rate limit
- Source attribution

---

## 7. State Management

### Current

- Local component state
- LocalStorage for Planner draft

### Near Future

- Custom hooks
- Repository pattern
- Server actions or API routes when needed

### Later

- User account
- Saved trips
- Database-backed drafts

Rule:

- Do not add global state library until necessary
- Keep Planner state scoped
- Avoid over-engineering early

---

## 8. Planner Architecture

Planner is a core product, not just a form

Current:

```text
Trip draft
Travel dates
Starting province
Destination province
Planner days
LocalStorage persistence
```

Future:

```text
Account
Saved trips
Shareable itinerary
AI suggestions
Distance/time
Export
```

Planner modules should separate:

```text
planner-state
planner-storage
planner-types
planner-ui
planner-recommendations
```

---

## 9. Map Architecture

Map is a signature feature

Do not rush into heavy map library without clear UX

Phases:

### Phase 1

Static/interactive preview

### Phase 2

SVG Thailand map / region map

### Phase 3

Province click / hover

### Phase 4

Place/route overlays

### Phase 5

Planner integration

Rule:

- Map must be useful, not decorative
- Map data should connect to Province IDs
- Map state should be serializable in URL later

---

## 10. API Architecture Draft

Suggested endpoint families:

```text
/api/provinces
/api/places
/api/routes
/api/today
/api/events
/api/parks
/api/search
/api/planner
/api/external/tat
```

### API handler responsibilities

- Validate input
- Call service/repository
- Normalize response
- Return typed response
- Handle error safely

---

## 11. Error Handling

UI should have states:

```text
loading
empty
error
success
```

Rules:

- Empty state must be meaningful
- Do not show broken blank cards
- Do not fake live data
- Error should be calm and useful

---

## 12. Performance Rules

- Avoid loading too much data on homepage
- Images must be optimized
- Use existing assets/data first
- Avoid adding dependencies without review
- Keep components small
- Build must pass before commit
- Watch mobile layout

---

## 13. Security Rules

- No API keys in frontend
- No secrets committed
- Validate API input
- Sanitize external content
- Do not trust external API blindly
- Add source attribution where needed
- Avoid exposing internal IDs if not needed

---

## 14. Codex Task Rule

Codex task should be:

```text
1 component
or
1 hook
or
1 API
or
1–2 files
or
under 150 LOC
or
5–15 minutes
```

If bigger, split task.

Codex prompt must include:

```text
Goal
Scope
Allowed files
Forbidden files
Requirements
Acceptance Criteria
Output
```

---

## 15. Review Pipeline

```text
Codex report
↓
File scope review
↓
Build result review
↓
Screenshot review
↓
UX review
↓
Regression review
↓
Founder approval
↓
Commit
```

---

## 16. Commit Strategy

Small commits only

Examples:

```text
feat(home): add traveler journey flow
fix(home): replace foreign-looking today images
docs: add roava product bible
refactor(planner): isolate date helpers
```

Avoid:

```text
update project
fix everything
homepage changes
misc
```

---

## 17. Regression Policy

Before merge:

- Check affected page
- Check nav
- Check mobile
- Check TypeScript
- Check Thai text
- Check files changed
- Confirm forbidden files untouched

If regression found:

- Fix within same scope
- Or revert
- Do not stack more features on top

---

## 18. Documentation Architecture

Suggested docs structure:

```text
docs/
├── product/
│   └── roava-product-bible.md
├── design/
│   └── roava-design-system.md
├── architecture/
│   ├── roava-architecture-bible.md
│   ├── information-architecture.md
│   ├── data-architecture.md
│   └── thailand-knowledge-graph.md
├── tasks/
├── backlog.md
└── project-status.md
```

---

## 19. Current Implementation State

### Stable

- Header navigation
- Search
- Planner basic flow
- Travel dates and starting province
- Routes/Places/Provinces grouping
- Homepage rebuild baseline
- Traveler Journey Flow

### In Review

- Homepage Hero image
- Thailand Today images
- Hero height refinement

### Next

- Commit Product Bible + Design System
- Add Architecture docs
- Finish Homepage TX review
- Upgrade Map Preview

---

## 20. Architecture Non-Negotiables

1. No external API directly from frontend
2. No broad refactor without explicit approval
3. No design changes by Codex
4. No commit without screenshot review
5. No mock/live data confusion
6. No foreign-looking imagery in Thailand-first UI
7. No task larger than necessary
8. Data layer must be swappable
9. Planner and Map are core product systems
10. Product Bible and Design System override ad-hoc UI decisions
