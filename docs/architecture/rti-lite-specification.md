# RTI Lite Specification v1.0

**Status:** Approved for Phase 1 implementation  
**Type:** Deterministic rule-based decision system  
**AI dependency:** None

## 1. Purpose
RTI Lite converts a Journey Template plus Traveler Constraints into a Journey Plan.

It must be deterministic, explainable, testable, small enough for Phase 1, and extensible later.

RTI Lite does not perform live routing, traffic analysis, booking, or AI generation.

## 2. Input
```ts
type GenerateJourneyInput = {
  template: JourneyTemplate
  constraints: TravelerConstraints
}
```

Required: Journey Template and number of days.

Optional: starting province, vehicle, Travel Styles, Journey Themes, season, family needs, and pace.

## 3. Output
```ts
type GenerateJourneyResult = {
  plan: JourneyPlan
  warnings: string[]
}
```

## 4. Processing Pipeline
```text
1. Validate
2. Normalize
3. Select anchor stops
4. Select core stops
5. Rank optional stops
6. Apply capacity
7. Preserve sequence
8. Group into days
9. Produce explanations
```

## 5. Validation Rules
Safely normalize days below 1, missing template data, empty stops, and invalid duration ranges. Return warnings instead of crashing and never mutate the source template.

## 6. Duration Logic
### Capacity Model v1
```text
slow pace      = 2 significant stops/day
balanced pace  = 3 significant stops/day
active pace    = 4 significant stops/day
```

Default pace: `balanced`.

```text
capacity = days × stopsPerDay
```

Anchor stops are considered first, core stops next, and optional stops fill remaining capacity.

If traveler days are below template minimum, generate the smallest safe subset and warn that the experience is compressed.

If traveler days are above template maximum, keep all useful stops, allow slower grouping, and warn that extra exploration time remains.

## 7. Stop Selection
### Anchors
- Include valid start/destination anchors
- Preserve anchor sequence
- Never remove an anchor only to fit optional stops

### Core Stops
Select by priority, suitability, sequence hint, and capacity.

### Optional Stops
Rank using the scoring model.

## 8. Scoring Model v1
```text
Base priority:
priority 1 = +30
priority 2 = +20
priority 3 = +10
```

```text
Matching Travel Style = +6 each
Matching Journey Theme = +6 each
Matching Season = +5
Matching Vehicle = +4
Family friendly when needed = +5
Kid friendly when needed = +5
Older-adult friendly when needed = +5
```

```text
Season mismatch = -8
Vehicle mismatch = -7
Family restriction = -10
Accessibility restriction = -10
```

Unknown metadata contributes zero and is not automatically negative.

```text
stopScore = priorityScore + styleMatch + themeMatch + seasonMatch + vehicleMatch + needMatch - penalties
```

Distance and fatigue penalties are deferred until reliable metadata exists.

## 9. Sequencing
RTI Lite does not calculate roads. It preserves template intent using `sequenceHint`, original template order, and anchor boundaries.

Score decides what is included. Template order decides travel sequence.

## 10. Day Grouping
1. Calculate daily capacity from pace
2. Walk through selected stops in sequence
3. Fill each day up to capacity
4. Avoid an empty final day
5. Keep the destination anchor on the final day where possible

No real-time drive-time calculations are used in v1.

## 11. Explanation Contract
Every generated plan should include short rule-based explanations, such as:
- เลือกจุดหลักก่อนเพื่อรักษาเอกลักษณ์ของ Journey
- เพิ่มจุดธรรมชาติเพราะตรงกับธีมที่เลือก
- ลดจุดแวะเสริมเนื่องจากมีเวลา 2 วัน
- จัดแผนช้าลงเพราะเลือก Pace แบบ Slow

## 12. Planner Contract
Planner may display, reorder, remove stops, store drafts, and request regeneration with changed constraints.

Planner must not implement a second recommendation algorithm, change RTI scoring rules, infer missing suitability, or overwrite an existing draft without consent.

## 13. Non-Goals
No AI, ML, graph database, Google Maps routing, live weather, traffic, opening hours, booking, budget optimization, or real drive-time optimization in v1.

## 14. Acceptance Criteria
- Same input always produces the same result
- Anchors preserve Journey identity
- Duration changes stop count and grouping
- Style/theme influence optional-stop selection
- Unknown metadata does not crash generation
- Explanations identify rules used
- Tests cover 1-day, ideal-duration, and long-duration cases
