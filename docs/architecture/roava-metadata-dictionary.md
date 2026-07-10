# Roava Metadata Dictionary v1.0

**Status:** Approved vocabulary for Phase 1  
**Purpose:** Consistent data for Journey Templates and RTI Lite

## 1. General Rules
- Use stable lowercase slugs in code.
- Visible Thai labels belong in presentation dictionaries.
- Unknown values must be omitted or marked `unknown`; never guess.
- Boolean metadata requires reliable evidence.
- Metadata describes suitability, not promotional claims.
- New vocabulary requires architecture review.

## 2. Travel Style Vocabulary
| Slug | Thai label | Meaning |
|---|---|---|
| `motorcycle` | มอเตอร์ไซค์ | Suitable for motorcycle travel |
| `road-trip` | โรดทริป | Multi-stop private-vehicle travel |
| `family` | ครอบครัว | Family-oriented planning |
| `backpacking` | แบ็กแพ็ก | Flexible independent travel |
| `camping` | แคมป์ปิ้ง | Camping is a meaningful part of the journey |
| `slow-travel` | เที่ยวแบบไม่เร่ง | Lower daily density |
| `luxury` | พรีเมียม | Comfort-led travel |
| `public-transport` | ขนส่งสาธารณะ | Reachable without a private vehicle |

## 3. Journey Theme Vocabulary
| Slug | Thai label |
|---|---|
| `nature` | ธรรมชาติ |
| `mountain` | ภูเขา |
| `sea` | ทะเล |
| `coffee` | คาเฟ่และกาแฟ |
| `food` | อาหาร |
| `culture` | วัฒนธรรม |
| `temple` | วัดและศรัทธา |
| `photography` | ถ่ายภาพ |
| `adventure` | ผจญภัย |
| `relaxation` | พักผ่อน |
| `hidden-gem` | จุดลับ |
| `local-life` | วิถีชุมชน |

## 4. Vehicle Vocabulary
```ts
type VehicleType =
  | 'motorcycle'
  | 'car'
  | 'camper'
  | 'public-transport'
  | 'walking'
  | 'mixed'

type SuitabilityLevel =
  | 'recommended'
  | 'supported'
  | 'limited'
  | 'not-recommended'
  | 'unknown'
```

## 5. Season Vocabulary
```ts
type SeasonSlug = 'cool' | 'hot' | 'rainy' | 'all-year'
```
Season suitability is not real-time weather.

## 6. Difficulty
```ts
type DifficultyLevel = 'easy' | 'moderate' | 'challenging' | 'unknown'
```

## 7. Place Metadata
```ts
type PlaceMetadata = {
  travelStyleSlugs: TravelStyleSlug[]
  journeyThemeSlugs: JourneyThemeSlug[]
  suitableSeasons: SeasonSlug[]
  vehicleSuitability?: Partial<Record<VehicleType, SuitabilityLevel>>
  difficulty?: DifficultyLevel
  suggestedDurationHours?: number
  familyFriendly?: boolean
  kidFriendly?: boolean
  olderAdultFriendly?: boolean
  petFriendly?: boolean
  accessibilityFriendly?: boolean
  campingAvailable?: boolean
  sunriseSuitable?: boolean
  sunsetSuitable?: boolean
  photoSpot?: boolean
  indoor?: boolean
  outdoor?: boolean
  dataConfidence?: 'high' | 'medium' | 'low'
}
```

## 8. Journey Template Metadata
```ts
type JourneyTemplateMetadata = {
  travelStyleSlugs: TravelStyleSlug[]
  journeyThemeSlugs: JourneyThemeSlug[]
  suitableSeasons: SeasonSlug[]
  recommendedDurationRange: { minDays: number; maxDays: number; idealDays?: number }
  supportedVehicles?: VehicleType[]
  defaultPace?: 'slow' | 'balanced' | 'active'
  familyFriendly?: boolean
  kidFriendly?: boolean
  olderAdultFriendly?: boolean
}
```

## 9. Traveler Constraint Metadata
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
  requiresAccessibility?: boolean
  pace?: 'slow' | 'balanced' | 'active'
}
```

## 10. Journey Stop Metadata
```ts
type JourneyStopMetadata = {
  priority: 1 | 2 | 3
  sequenceHint?: number
  suggestedDurationHours?: number
  required?: boolean
}
```

Priority 1 is central to Journey identity, Priority 2 is strongly recommended, and Priority 3 is optional enrichment. `required` means a structural anchor.

## 11. Data Confidence
```text
high   = confirmed structured source or reviewed data
medium = reliable editorial inference
low    = provisional or incomplete
```

Low-confidence metadata must not create strong exclusion penalties.

## 12. Deferred Metadata
Live weather, road closure, traffic, opening hours, ticket prices, hotel inventory, real driving time, and real-time accessibility status are outside Phase 1.
