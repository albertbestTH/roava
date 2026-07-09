# Roava Data Architecture v0.1

**Status:** Draft for Founder Review  
**Date:** 2026-07-08  
**Purpose:** กำหนดภาพรวมข้อมูลของ Roava ก่อนเชื่อม Database, TAT API, Weather, National Park และ AI Planner

---

## 1. Data Principle

Roava ไม่ได้เก็บข้อมูลเพื่อให้ดูเยอะ

Roava เก็บข้อมูลเพื่อช่วย Traveler ตัดสินใจและวางแผนเดินทาง

Core question:

> ข้อมูลนี้ช่วยให้ Traveler ออกเดินทางง่ายขึ้นไหม?

---

## 2. Data Source Strategy

Roava จะใช้ข้อมูลแบบหลายแหล่ง

```text
Internal Curated Data
External API
User Generated Data
AI Enriched Data
```

### 2.1 Internal Curated Data

ใช้สำหรับข้อมูลที่เราควบคุมคุณภาพเอง เช่น:

- Featured routes
- Collections
- Travel styles
- Editorial descriptions
- Roava recommendations
- Mock data during MVP

### 2.2 External API

ใช้สำหรับข้อมูลที่ควรอัปเดตจากแหล่งจริง เช่น:

- TAT API: attractions, events, tourism content
- Weather API: weather and forecast
- National Park data: opening, camping, fee, season
- OpenStreetMap: geospatial data
- Future map/distance provider

> Note: ทุก External API ต้องผ่าน Roava backend/API layer เท่านั้น ห้ามให้ Frontend เรียกตรง

### 2.3 User Generated Data

Future phase:

- Saved trips
- Favorites
- Reviews
- Trip notes
- Ratings
- Private planner drafts

### 2.4 AI Enriched Data

Future phase:

- Best season recommendation
- Trip suitability
- Family-friendly scoring
- Motorcycle-friendly scoring
- Camping suitability
- Suggested itinerary sequence

---

## 3. Data Flow Architecture

```text
Frontend
↓
Roava API Layer
↓
Repository / Service Layer
↓
Cache
↓
Internal DB / External APIs
```

### Why not call external API from frontend?

- Hide API keys
- Cache responses
- Normalize data
- Combine multiple sources
- Control rate limits
- Add fallback data
- Improve performance

---

## 4. Core Data Entities

## 4.1 Province

```ts
type Province = {
  id: string
  slug: string
  nameTh: string
  nameEn: string
  regionId: string
  description: string
  heroImage?: string
  center?: GeoPoint
  tags: string[]
  bestMonths?: number[]
}
```

### Relationships

```text
Province
├── Region
├── Places
├── Routes
├── Festivals
├── Parks
└── SeasonalHighlights
```

---

## 4.2 Region

```ts
type Region = {
  id: string
  nameTh: string
  nameEn: string
  description: string
  provinceIds: string[]
}
```

Suggested regions:

- North
- Northeast
- Central
- East
- West
- South

---

## 4.3 Place

```ts
type Place = {
  id: string
  slug: string
  nameTh: string
  nameEn?: string
  provinceId: string
  categoryId: string
  description: string
  images: string[]
  location?: GeoPoint
  tags: string[]
  suitableFor: TravelPersona[]
  bestMonths?: number[]
  source?: DataSourceRef
}
```

### Place categories

- Nature
- Temple
- Beach
- Mountain
- Waterfall
- Cafe
- Museum
- Viewpoint
- Camping
- Family
- Culture
- Road Trip Stop

---

## 4.4 Route

```ts
type Route = {
  id: string
  slug: string
  title: string
  description: string
  durationDays: number
  regionIds: string[]
  provinceIds: string[]
  placeIds: string[]
  styleIds: string[]
  bestMonths?: number[]
  coverImage?: string
  itinerary?: RouteDay[]
}
```

### Relationships

```text
Route
├── Provinces
├── Places
├── TravelStyles
├── Duration
└── PlannerTemplate
```

---

## 4.5 Trip / Planner Draft

```ts
type TripDraft = {
  id: string
  version: number
  title?: string
  startingProvinceId?: string
  destinationProvinceId?: string
  departureDate?: string
  returnDate?: string
  days: TripDay[]
  createdAt: string
  updatedAt: string
}
```

```ts
type TripDay = {
  dayIndex: number
  date?: string
  items: TripItem[]
}
```

```ts
type TripItem = {
  id: string
  type: 'place' | 'note' | 'route-stop'
  placeId?: string
  title: string
  note?: string
  order: number
}
```

---

## 4.6 Festival / Event

```ts
type Festival = {
  id: string
  slug: string
  title: string
  provinceId?: string
  regionId?: string
  description: string
  startDate?: string
  endDate?: string
  recurrence?: 'annual' | 'seasonal' | 'one-time'
  category: 'festival' | 'culture' | 'food' | 'nature' | 'sports' | 'local'
  source?: DataSourceRef
}
```

Rule:

- ถ้าไม่มี Live source ห้ามแสดงเหมือนข้อมูลสด
- ใช้ label เช่น “เทศกาลประจำปี” หรือ “ข้อมูลรอตรวจสอบ”

---

## 4.7 National Park

```ts
type NationalPark = {
  id: string
  slug: string
  nameTh: string
  nameEn?: string
  provinceIds: string[]
  description: string
  status?: 'open' | 'closed' | 'seasonal' | 'unknown'
  campingAvailable?: boolean
  bestMonths?: number[]
  facilities?: string[]
  source?: DataSourceRef
}
```

---

## 4.8 Thailand Today Item

```ts
type ThailandTodayItem = {
  id: string
  title: string
  description: string
  type: 'season' | 'festival' | 'route' | 'place' | 'park' | 'weather'
  provinceId?: string
  placeId?: string
  routeId?: string
  image?: string
  label: string
  sourceType: 'mock' | 'curated' | 'api'
}
```

Rule:

- If `sourceType = mock`, copy must not imply live data
- If `sourceType = api`, show source and update timestamp where useful

---

## 5. Data Source Reference

```ts
type DataSourceRef = {
  source: 'internal' | 'tat' | 'weather' | 'osm' | 'national-park' | 'manual'
  sourceId?: string
  sourceUrl?: string
  fetchedAt?: string
  verifiedAt?: string
}
```

---

## 6. API Layer Draft

Future endpoints:

```text
GET /api/provinces
GET /api/provinces/:slug
GET /api/places
GET /api/places/:slug
GET /api/routes
GET /api/routes/:slug
GET /api/today
GET /api/events
GET /api/parks
GET /api/search
POST /api/planner/draft
GET /api/planner/:id
```

### API Response Pattern

```ts
type ApiResponse<T> = {
  data: T
  meta?: {
    source?: string
    cached?: boolean
    updatedAt?: string
  }
  error?: {
    code: string
    message: string
  }
}
```

---

## 7. Cache Strategy Draft

### Cache candidates

| Data | Cache Duration |
|---|---:|
| Province | Long / static |
| Place | 1–7 days |
| Route | Internal versioned |
| Festival | 1 day |
| Weather | 30–60 minutes |
| National Park status | 6–24 hours |
| Search index | Rebuild on data update |

---

## 8. Data Quality Rules

Before data goes live:

- Thai text valid UTF-8
- Province mapped
- Category mapped
- Source known
- Image is Thailand-related
- No duplicate slug
- No broken links
- No foreign-looking imagery for Thailand-first areas
- Description concise and useful

---

## 9. Migration Path

### Current

```text
Mock DB
LocalStorage Planner
Static pages
```

### Next

```text
Repository Layer
Normalized types
API wrapper
```

### Later

```text
Database
External API sync
Cache
Search index
AI enrichment
```

---

## 10. Data Architecture Checklist

ก่อนสร้าง Data Feature ใหม่ ต้องตอบ:

- Entity คืออะไร
- Source คืออะไร
- Relationship กับ Province/Place/Route คืออะไร
- ต้องใช้ Cache ไหม
- ต้องมี Source Attribution ไหม
- ข้อมูลนี้เข้า Planner ได้ไหม
- ใช้กับ Thailand Map ได้ไหม
- ใช้กับ AI Planner ในอนาคตได้ไหม
