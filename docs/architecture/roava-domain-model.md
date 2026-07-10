# Roava Domain Model v1.0

**Status:** Approved foundation  
**Scope:** Phase 1 — Build the Brain

## 1. Architecture Layers
### Knowledge Layer
Province, Place, Travel Style, Journey Theme, Journey Template, and suitability metadata.

### Intelligence Layer
Traveler constraints, eligibility filters, deterministic ranking, stop selection, day grouping, and Journey Plan generation.

### Experience Layer
Homepage, Map, Province, Journey Detail, Planner, and future PWA.

## 2. Entity Model
```text
Traveler
  ├── chooses → Travel Style
  ├── chooses → Journey Theme
  ├── provides → Constraints
  └── receives → Journey Plan

Province
  ├── contains → Place
  ├── offers → Journey Template
  └── relates to → Province

Journey Template
  ├── belongs to → Province(s)
  ├── contains → Core Stop(s)
  ├── may contain → Optional Stop(s)
  ├── supports → Travel Style(s)
  ├── supports → Journey Theme(s)
  └── produces through RTI Lite → Journey Plan

Place
  ├── belongs to → Province
  ├── has → Suitability Metadata
  └── may be used as → Journey Stop

RTI Lite
  ├── reads → Traveler Constraints
  ├── reads → Journey Template
  ├── filters and ranks → Journey Stops
  └── creates → Journey Plan

Planner
  └── displays and edits → Journey Plan
```

## 3. Type Contracts
### Traveler Constraints
```ts
type TravelerConstraints = {
  days: number
  startingProvinceSlug?: string
  vehicle?: VehicleType
  travelStyles: TravelStyleSlug[]
  journeyThemes: JourneyThemeSlug[]
  season?: SeasonSlug
  hasChildren?: boolean
  hasOlderAdults?: boolean
  pace?: 'slow' | 'balanced' | 'active'
}
```

### Province
```ts
type Province = {
  slug: string
  nameTh: string
  nameEn: string
  region: string
  travelStyleSlugs: TravelStyleSlug[]
  journeyThemeSlugs: JourneyThemeSlug[]
  bestSeasonSlugs?: SeasonSlug[]
}
```

### Place
```ts
type Place = {
  slug: string
  nameTh: string
  provinceSlug: string
  category: string
  tags: string[]
  suggestedDurationHours?: number
  metadata: PlaceMetadata
}
```

### Travel Style
Examples: motorcycle, road-trip, family, backpacking, camping, luxury, slow-travel.

```ts
type TravelStyle = {
  slug: TravelStyleSlug
  labelTh: string
  labelEn: string
}
```

### Journey Theme
Examples: nature, coffee, culture, food, photography, mountain, sea, adventure, relaxation, hidden-gem.

```ts
type JourneyTheme = {
  slug: JourneyThemeSlug
  labelTh: string
  labelEn: string
}
```

### Journey Stop
```ts
type JourneyStop = {
  id: string
  name: string
  provinceSlug?: string
  placeSlug?: string
  type: 'start' | 'core' | 'optional' | 'destination'
  priority: 1 | 2 | 3
  sequenceHint?: number
  suggestedDurationHours?: number
  metadata?: Partial<PlaceMetadata>
}
```

### Journey Template
```ts
type JourneyTemplate = {
  slug: string
  title: string
  summary: string
  adaptiveSummary: string
  provinceSlugs: string[]
  region: string
  recommendedDurationRange: { minDays: number; maxDays: number; idealDays?: number }
  travelStyleSlugs: TravelStyleSlug[]
  journeyThemeSlugs: JourneyThemeSlug[]
  bestSeasonSlugs?: SeasonSlug[]
  anchorStops: JourneyStop[]
  coreStops: JourneyStop[]
  optionalStops: JourneyStop[]
  seoTitle: string
  seoDescription: string
  searchIntents: string[]
  plannerContext: {
    templateSlug: string
    defaultProvinceSlug?: string
    recommendedDays?: number
  }
}
```

### Journey Plan
```ts
type JourneyPlan = {
  id?: string
  templateSlug: string
  generatedAt: string
  constraints: TravelerConstraints
  days: JourneyPlanDay[]
  excludedStopIds: string[]
  explanation: string[]
}

type JourneyPlanDay = {
  dayIndex: number
  title: string
  stops: JourneyStop[]
  estimatedActivityHours?: number
  notes?: string[]
}
```

## 4. Source of Truth
| Concern | Source of truth |
|---|---|
| Province identity | Province data |
| Place identity and suitability | Place data |
| Journey shape | Journey Template |
| Traveler needs | Traveler Constraints |
| Generated schedule | Journey Plan |
| Recommendation logic | RTI Lite |
| Editing/display state | Planner |

Planner must not become the source of truth for recommendation logic.

## 5. Compatibility Decision
Existing code may temporarily keep `RouteProfile`, `/routes/[slug]`, and `components/route`. Product language and new data contracts use Journey Template concepts. A broad code rename is deferred until the model is stable.
