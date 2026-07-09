# Roava Thailand Knowledge Graph v0.1

**Status:** Draft for Founder Review  
**Date:** 2026-07-08  
**Purpose:** ออกแบบ “สมองข้อมูล” ของ Roava เพื่อให้ Explore, Map, Planner และ AI Planner เข้าใจความสัมพันธ์ของสถานที่ เส้นทาง ฤดูกาล และสไตล์การเดินทางในประเทศไทย

---

## 1. Concept

Roava ไม่ควรเก็บข้อมูลแบบแยกตารางอย่างเดียว

Roava ควรเข้าใจความสัมพันธ์ เช่น:

```text
น่าน
↓
ดอยเสมอดาว
↓
อุทยาน
↓
กางเต็นท์
↓
พฤศจิกายน-กุมภาพันธ์
↓
เหมาะกับ Road Trip / Camper / Photographer
```

Knowledge Graph คือโครงสร้างที่ทำให้ Roava ตอบคำถามเชิงบริบทได้ เช่น:

- ถ้าไปน่าน 3 วัน ควรไปไหนต่อ?
- ถ้าชอบกางเต็นท์ ช่วงหน้าหนาวควรไปจังหวัดไหน?
- ถ้าขี่มอเตอร์ไซค์ ควรเลือก Route แบบไหน?
- ถ้ามีลูกเล็ก ควรหลีกเลี่ยงทริปไหน?

---

## 2. Core Graph Nodes

```text
Region
Province
District
Place
Route
Trip
Festival
NationalPark
Season
TravelStyle
TravelerPersona
Activity
TransportMode
TimeWindow
```

---

## 3. Core Relationships

```text
Province BELONGS_TO Region
Place LOCATED_IN Province
Place HAS_CATEGORY Category
Place SUITABLE_FOR TravelerPersona
Place BEST_DURING Season
Place NEAR Place
Place INCLUDED_IN Route
Route PASSES_THROUGH Province
Route HAS_STOP Place
Route SUITABLE_FOR TravelStyle
Route BEST_DURING Season
Festival HAPPENS_IN Province
Festival HAPPENS_DURING TimeWindow
NationalPark LOCATED_IN Province
NationalPark HAS_ACTIVITY Activity
Trip CONTAINS Place
Trip BASED_ON Route
```

---

## 4. Graph Entity Definitions

## 4.1 Region

```ts
type RegionNode = {
  id: string
  type: 'region'
  nameTh: string
  nameEn: string
}
```

Examples:

- North
- Northeast
- Central
- East
- West
- South

---

## 4.2 Province

```ts
type ProvinceNode = {
  id: string
  type: 'province'
  nameTh: string
  nameEn: string
  regionId: string
  tags: string[]
}
```

Example:

```text
เชียงราย
BELONGS_TO North
HAS_TAG mountain
HAS_TAG coffee
HAS_TAG border
HAS_TAG winter
```

---

## 4.3 Place

```ts
type PlaceNode = {
  id: string
  type: 'place'
  nameTh: string
  provinceId: string
  category: string
  tags: string[]
  bestMonths?: number[]
}
```

Example:

```text
ดอยเสมอดาว
LOCATED_IN น่าน
HAS_CATEGORY national-park
HAS_TAG camping
HAS_TAG mountain
BEST_DURING winter
SUITABLE_FOR camper
SUITABLE_FOR road-trip
```

---

## 4.4 Route

```ts
type RouteNode = {
  id: string
  type: 'route'
  title: string
  durationDays: number
  provinceIds: string[]
  placeIds: string[]
  styleIds: string[]
}
```

Example:

```text
น่านสายภูเขา 3 วัน 2 คืน
PASSES_THROUGH น่าน
HAS_STOP ดอยเสมอดาว
HAS_STOP บ่อเกลือ
HAS_STOP สะปัน
SUITABLE_FOR motorcycle
SUITABLE_FOR camper
```

---

## 4.5 Traveler Persona

```ts
type TravelerPersonaNode = {
  id: string
  type: 'persona'
  name: string
}
```

Personas:

```text
family
motorcycle
camper
photographer
weekend
solo
couple
```

---

## 4.6 Travel Style

```ts
type TravelStyleNode = {
  id: string
  type: 'travel-style'
  nameTh: string
}
```

Styles:

```text
road-trip
camping
nature
culture
beach
family
slow-travel
scenic-drive
weekend
```

---

## 4.7 Season

```ts
type SeasonNode = {
  id: string
  type: 'season'
  nameTh: string
  months: number[]
}
```

Suggested seasons:

```text
cool-season: Nov-Feb
hot-season: Mar-May
rainy-season: Jun-Oct
flower-season: Dec-Feb
sea-season: Nov-Apr
waterfall-season: Jul-Oct
```

---

## 5. Recommendation Logic Draft

### 5.1 Province Recommendation

Input:

```text
Traveler wants: camping
Month: December
Duration: 3 days
Start: Chachoengsao
```

Graph query idea:

```text
Find Province
WHERE has Place suitable_for camper
AND best_during cool-season
AND has Route duration 2-4 days
```

Output:

```text
น่าน
เลย
เชียงราย
เพชรบูรณ์
```

---

### 5.2 Route Recommendation

Input:

```text
Destination: น่าน
Persona: motorcycle
Duration: 3 days
```

Graph query:

```text
Find Route
WHERE passes_through น่าน
AND suitable_for motorcycle
AND durationDays <= 3
```

---

### 5.3 Planner Suggestion

Input:

```text
TripDraft destinationProvinceId = nan
durationDays = 3
style = camping
```

Graph output:

```text
Day 1: เมืองน่าน / วัดภูมินทร์
Day 2: บ่อเกลือ / สะปัน
Day 3: ดอยเสมอดาว
```

---

## 6. Example Graph Seeds

## 6.1 Nan Cluster

```text
Province: น่าน
Tags: mountain, slow-travel, culture, road-trip
Best season: cool-season

Places:
- วัดภูมินทร์
- ดอยเสมอดาว
- บ่อเกลือ
- สะปัน
- ถนนเลข 3

Routes:
- น่านสายภูเขา 3 วัน 2 คืน
- น่าน Slow Travel 4 วัน
```

Relationships:

```text
ดอยเสมอดาว LOCATED_IN น่าน
ดอยเสมอดาว SUITABLE_FOR camper
ดอยเสมอดาว BEST_DURING cool-season
บ่อเกลือ NEAR สะปัน
ถนนเลข 3 SUITABLE_FOR motorcycle
```

---

## 6.2 Chiang Rai Cluster

```text
Province: เชียงราย
Tags: mountain, coffee, border, winter

Places:
- ดอยช้าง
- ผาฮี้
- แม่สาย
- วัดร่องขุ่น
- ภูชี้ฟ้า

Routes:
- เชียงรายกาแฟและภูเขา
- ผาฮี้-ดอยช้าง Road Trip
```

Relationships:

```text
ผาฮี้ HAS_TAG coffee
ดอยช้าง HAS_TAG coffee
ภูชี้ฟ้า BEST_DURING cool-season
เชียงราย SUITABLE_FOR road-trip
```

---

## 6.3 Loei Cluster

```text
Province: เลย
Tags: mountain, culture, winter, camping

Places:
- ภูกระดึง
- ภูเรือ
- เชียงคาน
- ผีตาโขน

Relationships:
ภูกระดึง HAS_ACTIVITY hiking
ภูกระดึง SUITABLE_FOR camper
ผีตาโขน HAPPENS_IN เลย
เชียงคาน SUITABLE_FOR family
```

---

## 7. Graph Storage Strategy

### MVP

Use structured JSON/TypeScript data:

```text
lib/data/graph/
├── nodes.ts
├── edges.ts
├── recommendations.ts
```

### Later

Move to database:

```text
Postgres
+
Graph-like relationship tables
```

### Future

Dedicated graph engine is optional, not required at early stage.

---

## 8. Edge Model

```ts
type GraphEdge = {
  from: string
  to: string
  type:
    | 'BELONGS_TO'
    | 'LOCATED_IN'
    | 'HAS_CATEGORY'
    | 'HAS_TAG'
    | 'SUITABLE_FOR'
    | 'BEST_DURING'
    | 'NEAR'
    | 'INCLUDED_IN'
    | 'PASSES_THROUGH'
    | 'HAS_STOP'
    | 'HAPPENS_IN'
    | 'HAPPENS_DURING'
    | 'HAS_ACTIVITY'
  weight?: number
  source?: string
}
```

---

## 9. AI Planner Benefits

Knowledge Graph จะช่วย AI Planner:

- ไม่แนะนำสถานที่มั่ว
- เข้าใจจังหวัดใกล้เคียง
- เข้าใจฤดูกาล
- เข้าใจ persona
- เข้าใจ route sequence
- ลด hallucination
- อ้างอิงข้อมูลภายใน Roava ได้

AI ไม่ควรเป็นคนสร้างความจริงใหม่ แต่ควรใช้ Graph เป็นแหล่งความจริง

---

## 10. Graph Quality Rules

ก่อนเพิ่ม Node/Edge:

- ต้องมี ID ชัดเจน
- ต้องมี Province mapping
- ต้องมี Category
- ต้องมี Source หรือ Internal reasoning
- ต้องไม่ใช้ข้อมูลที่ยังไม่แน่ใจเป็น fact
- ถ้าไม่แน่ใจให้ status = `needs-verification`

---

## 11. Suggested Graph Status

```ts
type KnowledgeStatus =
  | 'verified'
  | 'curated'
  | 'mock'
  | 'needs-verification'
```

---

## 12. Next Micro Tasks

ไม่ใช้ Codex ตอนนี้ แต่เตรียมไว้:

```text
ROVA-KG-001 Define graph node types
ROVA-KG-002 Define graph edge types
ROVA-KG-003 Create Nan seed graph
ROVA-KG-004 Create Chiang Rai seed graph
ROVA-KG-005 Create recommendation helper
ROVA-KG-006 Connect graph to Planner suggestions
```

---

## 13. Founder Review Questions

ก่อนเริ่ม implement graph:

1. จังหวัด seed แรกควรเป็นอะไร
2. Persona แรกที่ควรรองรับคือใคร
3. Route style แรกควรเน้นอะไร
4. จะเริ่มจาก Mock graph หรือ TAT API ก่อน
5. Graph จะโชว์ใน UI หรือใช้หลังบ้านก่อน
