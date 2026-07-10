# Roava Decision Log

## 2026-07-10 — Flexible Journey Templates
**Decision:** Replace fixed-day route thinking with flexible Journey Templates.

**Reason:** Travelers have different time, styles, vehicles, and constraints. The product should adapt instead of forcing one itinerary.

**Impact:** `RouteProfile` remains temporarily for compatibility, while product language shifts to Journey Template.

## 2026-07-10 — RTI Lite Before AI
**Decision:** Build a deterministic rule-based engine before any AI recommendation layer.

**Reason:** Results must be explainable, testable, and controllable.

**Impact:** AI is deferred. RTI Lite becomes the recommendation source of truth.

## 2026-07-10 — Web First, App Ready
**Decision:** Continue responsive web development, then PWA, before native applications.

**Reason:** Web supports discovery and SEO while the product is validating its core value.

**Impact:** All interfaces must be mobile and PWA ready. Native work remains in backlog.

## 2026-07-10 — Planner Does Not Decide
**Decision:** Planner renders and edits Journey Plans but does not own recommendation logic.

**Reason:** Multiple recommendation implementations would create inconsistent behavior.

**Impact:** RTI Lite generates the Journey Plan; Planner consumes it.
