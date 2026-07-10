# Roava Product Bible v1.0

**Status:** Living document  
**Owner:** Founder + Product Lead  
**Current phase:** Phase 1 — Build the Brain  
**Current epic:** EPIC-005 Journey Template Module

## 1. Vision
Roava aims to become the best journey-planning platform for exploring Thailand.

## 2. Mission
Turn a travel idea into a practical journey plan that fits the traveler.

## 3. North Star
> Roava helps every traveler make better travel decisions.

## 4. Principle Zero
> Roava exists to reduce decision fatigue for travelers.

Before building any feature, ask: **What travel decision becomes easier after this feature exists?**

## 5. Product Identity
Roava is a Thailand travel decision platform, a journey-planning product, a structured travel knowledge platform, and a decision-support system.

Roava is not a tourism news portal, review-first website, hotel-booking marketplace, social network, fixed-itinerary blog, or Google Maps replacement.

## 6. Core Product Promise
The traveler provides constraints such as number of days, starting point, travel style, journey theme, season, vehicle, and family needs. Roava uses a Journey Template and RTI Lite rules to produce a Journey Plan.

```text
Traveler constraints
        ↓
Journey Template
        ↓
RTI Lite
        ↓
Journey Plan
        ↓
Planner
```

## 7. Product Principles
1. Product value comes before feature count.
2. Every page answers “Why should I go?” before “What is it?”
3. Every page must lead the traveler to a next decision.
4. Roava does not sell fixed itineraries.
5. Journey Templates adapt to the traveler.
6. SEO is part of architecture, not an afterthought.
7. Build the simplest engine that delivers the product promise.
8. AI may optimize decisions, but RTI defines them.
9. Planner renders and edits a Journey Plan; Planner does not own recommendation logic.
10. New ideas enter the backlog before implementation.

## 8. Platform Strategy
```text
Responsive Web → PWA → Offline support → Native app only when justified
```

All current experiences must be desktop, tablet, mobile, and PWA ready.

## 9. Core Vocabulary
| Term | Meaning |
|---|---|
| Traveler | The person whose needs and constraints drive planning |
| Province | A geographic discovery hub |
| Place | A possible stop or destination |
| Travel Style | How the traveler prefers to travel |
| Journey Theme | The desired feeling or focus of the journey |
| Journey Template | A flexible collection and ordering of possible stops |
| Journey Plan | A generated day-by-day result |
| RTI Lite | The rule-based decision layer |
| Planner | The interface for reviewing and editing a Journey Plan |

Avoid introducing overlapping terms such as `RoutePlan`, `TripRoute`, or `PlannerRoute` without architecture review.

## 10. Primary User Journey
```text
Discover → Choose → Plan → Travel → Remember
```

Current product scope focuses on `Discover → Choose → Plan`.

## 11. Information Flow
```text
Homepage → Thailand Map → Province → Journey Template → Traveler constraints → RTI Lite → Journey Plan → Planner
```

No major page should become a dead end.

## 12. Roadmap
### Phase 1 — Build the Brain
- Homepage — Done
- Thailand map — Done
- Province experience — Done
- Journey Template module — Active
- RTI Lite foundation — Active
- Planner v1 — Planned

### Phase 2 — Build the Product
- Journey Generator
- Planner 2.0
- Export
- PWA
- Offline support

### Phase 3 — Build the Platform
- Weather context
- Festivals
- Traffic and closures
- Accounts
- Trip history
- AI-assisted optimization

### Phase 4 — Scale
- Native applications
- Partner APIs
- Marketplace capabilities
- Vehicle integrations

## 13. Governance
```text
Constitution → Product Bible → Architecture → Epic Kickoff → Sprint Planning → Codex → Review → Commit
```

### Epic Freeze
An active epic may only be interrupted by a critical bug, security issue, or blocking dependency. All other ideas go to the backlog.

## 14. Definition of Done — EPIC-005
EPIC-005 is complete only when:
- Journey Template data supports duration ranges
- Core and optional stops are distinct
- Journey Detail communicates flexibility
- Traveler can choose a duration
- Timeline adapts to duration using deterministic rules
- Journey context can enter Planner
- Planner draft safety is preserved
- Fixed-only itinerary language is removed
- Responsive behavior passes visual review
- Build passes
