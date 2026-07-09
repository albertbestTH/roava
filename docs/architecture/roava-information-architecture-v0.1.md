# Roava Information Architecture v0.1

**Status:** Draft for Founder Review  
**Date:** 2026-07-08  
**Purpose:** กำหนดโครงสร้างข้อมูลและเส้นทางการใช้งานของ Roava ให้ทุกหน้าเชื่อมกันเป็น Traveler Journey เดียว

---

## 1. IA Principle

Roava ไม่ใช่เว็บที่แยกหน้าเป็นก้อน ๆ แต่เป็นระบบที่พา Traveler ไหลจากแรงบันดาลใจไปสู่แผนเดินทางจริง

Core flow:

```text
Homepage
↓
Explore / Thailand Map
↓
Province
↓
Place
↓
Route
↓
Planner
↓
Trip
```

ทุกหน้าต้องตอบคำถามเดียว:

> หน้านี้ช่วยให้ Traveler ไปต่อขั้นไหนของการเดินทาง?

---

## 2. Primary Navigation

Current navigation:

```text
หน้าแรก
สำรวจ
วางแผน
ค้นหา
เพิ่มเติม
```

### Navigation Roles

| Nav | Role | Destination |
|---|---|---|
| หน้าแรก | Explain Roava + inspire | `/` |
| สำรวจ | Discover places/provinces/routes | `/explore` |
| วางแผน | Create trip plan | `/planner` |
| ค้นหา | Search across travel data | `/search` |
| เพิ่มเติม | Secondary discovery | Routes / Places / Provinces |

### More Menu

```text
เส้นทาง
สถานที่
จังหวัด
```

Rule:

- Primary nav ต้องไม่เกิน 5 items
- Routes / Places / Provinces เป็น discovery depth ไม่ใช่ primary entry เสมอไป
- Map จะกลายเป็น signature entry เมื่อพร้อม

---

## 3. Core Page Responsibilities

## 3.1 Homepage

### Job

ทำให้ Traveler เข้าใจ Roava ใน 5 วินาที

### Must answer

- Roava คืออะไร
- ช่วยฉันวางแผนอย่างไร
- ฉันควรกดอะไรต่อ

### Sections

```text
Hero
Traveler Journey Flow
Thailand Today
Recommended Routes
Thailand Map Preview
Weekend Inspiration
Collections
Festivals / Events
National Parks / Nature
Final Planner CTA
```

### Primary CTA

```text
เริ่มวางแผน
สำรวจไอเดีย
เปิดแผนที่ไทย
```

### Do not

- ใช้ภาพที่ดูต่างประเทศ
- ยัดข้อมูลทุกอย่าง
- ทำให้ Homepage เป็น Blog
- ทำให้ Traveler ต้องคิดเองว่าจะไปไหนต่อ

---

## 3.2 Explore

### Job

ให้ Traveler ค้นพบสิ่งที่ยังไม่รู้ว่าตัวเองอยากค้นหา

### Inputs

- Region
- Province
- Category
- Travel style
- Duration
- Season

### Outputs

- Place
- Route
- Province
- Collection
- Planner CTA

### Explore Flow

```text
เลือกสิ่งที่สนใจ
↓
ดูรายการแนะนำ
↓
เปิด Detail
↓
เพิ่มเข้า Planner
```

---

## 3.3 Search

### Job

ค้นหาสิ่งที่ Traveler รู้อยู่แล้วว่าต้องการหา

### Search Targets

- Province
- Place
- Route
- Category
- Festival
- National Park

### Search should support

- Thai keyword
- English keyword
- Province alias
- Category alias
- Fuzzy typo tolerance in future

---

## 3.4 Planner

### Job

เปลี่ยน Inspiration ให้เป็นแผนเดินทางจริง

### Planner Core Flow

```text
เลือกวันเดินทาง
↓
เลือกจุดเริ่มต้น
↓
เลือกจังหวัด/จุดหมาย
↓
สร้างจำนวนวัน
↓
เติมสถานที่
↓
จัดลำดับ
↓
บันทึกแผน
```

### Current Contract

- Starting province dropdown
- Destination province dropdown
- Departure date
- Return date
- Inclusive duration calculation
- Planner days
- LocalStorage draft

### Future Contract

- Account saved trips
- Share trip
- Export itinerary
- AI-assisted route suggestion
- Distance/time estimation

---

## 3.5 Routes

### Job

แนะนำเส้นทางเดินทางที่เริ่มต้นได้เร็ว

### Grouping

- Duration
- Region
- Travel style

### Route Detail Should Include

- Overview
- Duration
- Best season
- Route stops
- Suitable persona
- Planner CTA

---

## 3.6 Places

### Job

แสดงสถานที่แต่ละแห่ง พร้อมบริบทสำหรับตัดสินใจ

### Place Detail Should Include

- Name
- Province
- Category
- Description
- Best for
- Nearby places
- Related routes
- Add to planner

---

## 3.7 Provinces

### Job

เป็น Hub ของจังหวัด

### Province Detail Should Include

- Province overview
- Region
- Best season
- Popular places
- Recommended routes
- Festivals/events
- National parks
- Planner CTA

---

## 3.8 Thailand Map

### Job

เป็น Signature Experience ของ Roava

### Map Flow

```text
Thailand
↓
Region
↓
Province
↓
Place / Route / Festival / Park
↓
Planner
```

### States

- Default: Thailand overview
- Hover: region/province highlight
- Selected: province detail panel
- Deep link: province page
- CTA: plan trip from this province

---

## 4. Content Relationships

```text
Province
├── Places
├── Routes
├── Festivals
├── National Parks
├── Seasonal highlights
└── Planner entry
```

```text
Place
├── Province
├── Category
├── Nearby places
├── Related routes
└── Planner item
```

```text
Route
├── Provinces
├── Places
├── Duration
├── Travel style
└── Planner template
```

---

## 5. Traveler Decision Model

Traveler ใช้ Roava เพื่อตอบ 6 คำถาม:

1. ไปไหนดี
2. ไปช่วงไหนดี
3. ไปกี่วันดี
4. ไปกับใครเหมาะ
5. ระหว่างทางมีอะไร
6. จะจัดแผนยังไง

ทุกหน้าใน IA ต้องช่วยตอบอย่างน้อย 1 ข้อ

---

## 6. IA Review Checklist

ก่อนเพิ่มหน้าใหม่ ต้องตอบได้ว่า:

- หน้านี้อยู่ตรงไหนใน Traveler Journey
- เชื่อมไปหน้าไหนต่อ
- รับข้อมูลจากอะไร
- ส่งต่อข้อมูลไป Planner ได้ไหม
- ซ้ำกับหน้าเดิมหรือไม่
- Traveler ได้ประโยชน์ชัดเจนไหม
