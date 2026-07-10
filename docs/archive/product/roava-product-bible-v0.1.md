# Roava Product Bible v0.1

**Status:** Draft for Founder Review  
**Owner:** Product Owner + ChatGPT Product Lead  
**Purpose:** เอกสารเข็มทิศกลางของ Roava สำหรับ Product, UX, Data, Architecture, QA และ Codex Task ทุกครั้ง

---

## 1. Product Vision

Roava ไม่ใช่เว็บรวมสถานที่ท่องเที่ยวทั่วไป

Roava คือ **Travel Operating System for Thailand** — แพลตฟอร์มที่ช่วยให้ Traveler ค้นพบ วางแผน และออกเดินทางในประเทศไทยได้ง่ายขึ้น ตั้งแต่ไอเดียแรกจนถึงวันเดินทางจริง

### Vision Statement

> Roava helps travelers discover Thailand, plan meaningful journeys, and move from inspiration to the road with confidence.

ภาษาไทย:

> Roava ช่วยให้นักเดินทางค้นพบประเทศไทย วางแผนทริปที่เหมาะกับตัวเอง และออกเดินทางได้อย่างมั่นใจ

---

## 2. Mission

Roava มีภารกิจหลัก 3 อย่าง

1. **Discover** — ทำให้ Traveler ค้นพบสถานที่ เส้นทาง จังหวัด และช่วงเวลาที่น่าเดินทาง
2. **Plan** — ทำให้การวางแผนทริปง่าย ไม่ซับซ้อน ไม่เหมือน Excel
3. **Go** — ทำให้ Traveler พร้อมออกเดินทางจริง ไม่ใช่แค่ดูข้อมูลแล้วจบ

---

## 3. Core Product Principle

ก่อนสร้าง Feature ใหม่ ต้องถามเสมอว่า:

> สิ่งนี้ช่วยให้ Traveler วางแผนหรือออกเดินทางได้ง่ายขึ้นจริงหรือ?

ถ้าคำตอบคือ “ไม่” ให้ตัดออก หรือเลื่อนไป Backlog

---

## 4. Product Principles

### 4.1 Traveler First

เราไม่เรียกผู้ใช้ว่า User แต่เรียกว่า **Traveler**

ทุกการตัดสินใจต้องเริ่มจาก:

- Traveler ต้องการรู้อะไร
- Traveler ตัดสินใจอย่างไร
- Traveler จะออกเดินทางง่ายขึ้นไหม

### 4.2 Thailand First

Roava คือผลิตภัณฑ์สำหรับการท่องเที่ยวประเทศไทย

สิ่งที่ต้องยึด:

- ภาพต้องเป็นประเทศไทย หรือไม่ดูเป็นต่างประเทศ
- ข้อมูลต้องเกี่ยวกับประเทศไทย
- Route, Place, Province, Festival, Park ต้องอ้างอิงบริบทไทย
- หลีกเลี่ยงภาพแนว Dolomites, Alps, Europe, generic lake/mountain ที่ทำให้รู้สึกไม่ใช่ไทย

### 4.3 Less but Better

Roava ไม่ควรมี Feature เยอะจนรก

ควรมี Feature ที่จำเป็นและทำได้ดีจริง

หลักคิด:

- ตัดสิ่งที่ไม่ช่วยการเดินทาง
- ลดคำอธิบายยาว
- ใช้ CTA ที่ชัด
- ให้ Traveler เข้าใจหน้าเว็บภายใน 5 วินาที

### 4.4 Discover Naturally

Traveler ไม่ควรถูกบังคับให้ “Search” อย่างเดียว

Roava ควรชวนให้ค้นพบผ่าน:

- จังหวัด
- ภูมิภาค
- ฤดูกาล
- เส้นทาง
- สถานที่ใกล้เคียง
- Thailand Today
- Map Preview

### 4.5 Planning Should Feel Easy

Planner ต้องรู้สึกง่ายและเป็นมิตร

ไม่ควรเหมือน Spreadsheet หรือระบบจองที่ซับซ้อน

Planner ต้องเริ่มจาก:

1. วันเดินทาง
2. จุดเริ่มต้น
3. จังหวัด/จุดหมาย
4. จำนวนวัน
5. รายการสถานที่
6. แผนรายวัน

### 4.6 Map Is the Signature

Roava ควรมี Signature ที่คนจำได้

Signature Product Concept:

> ประเทศไทยทั้งประเทศอยู่บนหน้าจอเดียว

Traveler ควรสามารถไหลจาก:

```text
Thailand Map
↓
Region
↓
Province
↓
Place
↓
Route
↓
Planner
↓
ออกเดินทาง
```

### 4.7 Data Must Be Useful

Roava ไม่ได้โชว์ข้อมูลเพื่อให้ดูเยอะ

ข้อมูลต้องช่วยตัดสินใจ เช่น:

- ไปช่วงไหนดี
- เหมาะกับใคร
- ใช้เวลากี่วัน
- ไปต่อที่ไหนได้
- เหมาะกับครอบครัวไหม
- มีเทศกาล/ฤดูกาลอะไร
- ควรวางแผนแบบไหน

---

## 5. Traveler Personas

### 5.1 Family Traveler

เดินทางเป็นครอบครัว ต้องการความปลอดภัย ความสะดวก และแผนที่ไม่เหนื่อยเกินไป

Needs:

- Route ไม่หนัก
- จุดแวะระหว่างทาง
- สถานที่เหมาะกับเด็ก
- ที่พัก/จุดพักผ่อน
- เวลาเดินทางสมเหตุสมผล

### 5.2 Motorcycle Traveler

ชอบเส้นทาง วิว ถนน และประสบการณ์ระหว่างทาง

Needs:

- Scenic Route
- Road Trip
- จุดแวะถ่ายรูป
- เส้นทางภูเขา
- ระยะทางต่อวัน
- จุดพักรถ

### 5.3 Camper / Nature Traveler

สนใจธรรมชาติ ภูเขา อุทยาน ลานกางเต็นท์ และฤดูกาล

Needs:

- National Park
- Camping Area
- Season
- Weather
- Opening/Closing
- Difficulty
- Facilities

### 5.4 Weekend Traveler

มีเวลาน้อย ต้องการทริปสั้น 1–3 วัน

Needs:

- ใกล้กรุงเทพ/จังหวัดต้นทาง
- ใช้เวลาเดินทางไม่มาก
- แผนพร้อมใช้
- ไปได้จริงในเสาร์-อาทิตย์

### 5.5 Inspiration Traveler

ยังไม่รู้จะไปไหน ต้องการแรงบันดาลใจ

Needs:

- Thailand Today
- Seasonal Ideas
- Collections
- Popular Routes
- Map Discovery

---

## 6. Product DNA

Roava มี DNA หลัก 5 คำ

```text
Explore
Discover
Plan
Journey
Memory
```

ความหมาย:

- **Explore:** เปิดพื้นที่ให้ค้นหา
- **Discover:** ชวนให้พบสิ่งใหม่
- **Plan:** เปลี่ยนไอเดียเป็นแผน
- **Journey:** โฟกัสการเดินทาง ไม่ใช่แค่จุดหมาย
- **Memory:** ทริปควรกลายเป็นความทรงจำ

---

## 7. Traveler Journey

Homepage ต้องสื่อ Journey นี้ให้ชัดภายใน 5 วินาที

```text
สำรวจไอเดีย
↓
เลือกจังหวัดหรือสถานที่
↓
สร้างเส้นทาง
↓
วางแผนแล้วออกเดินทาง
```

ทุกหน้าใน Roava ควรเชื่อมกลับสู่ Journey นี้

---

## 8. Information Architecture

### 8.1 Homepage

หน้าที่:

- สื่อว่า Roava คืออะไร
- ชวนเริ่มต้น
- แนะนำ Thailand Today
- พาไป Explore / Map / Planner

ไม่ควร:

- ยัดข้อมูลทุกอย่าง
- ทำเหมือน Blog ท่องเที่ยวทั่วไป
- ใช้ภาพต่างประเทศ

### 8.2 Explore

หน้าที่:

- ให้ Traveler ค้นพบสถานที่และจังหวัด
- ใช้ Filter / Category / Region
- เชื่อมไป Place, Province, Route, Planner

### 8.3 Planner

หน้าที่:

- เปลี่ยนไอเดียเป็นแผน
- เลือกวันเดินทาง จุดเริ่มต้น ปลายทาง
- สร้างแผนรายวัน
- บันทึก Draft

### 8.4 Routes

หน้าที่:

- รวมเส้นทางเดินทาง
- จัดกลุ่มตามระยะเวลา ภูมิภาค และสไตล์
- เชื่อม Planner

### 8.5 Places

หน้าที่:

- รวมสถานที่
- จัดกลุ่มตามประเภท
- เชื่อม Province / Route / Planner

### 8.6 Provinces

หน้าที่:

- เป็นหน้าศูนย์กลางของแต่ละจังหวัด
- รวม Places, Routes, Seasons, Events
- เชื่อม Map และ Planner

### 8.7 Thailand Map

หน้าที่:

- เป็น Signature Experience
- ให้ Traveler เห็นประเทศไทยทั้งประเทศ
- กด Region / Province / Place / Route ได้
- ไม่ใช่แค่แผนที่ตกแต่ง

---

## 9. Data Principles

ก่อนสร้าง Feature ที่เกี่ยวข้องกับข้อมูล ต้องตอบให้ได้ว่า:

1. ข้อมูลมาจากไหน
2. เป็น Mock, Internal DB หรือ External API
3. อัปเดตบ่อยแค่ไหน
4. ต้อง Cache ไหม
5. มี Source Attribution ไหม
6. ใช้ข้อมูลนั้นเพื่อช่วย Traveler ตัดสินใจอย่างไร

### Primary Data Sources

- Internal Mock Data
- TAT API
- National Park Data
- Weather Data
- OpenStreetMap
- Internal Editorial Data

### API Rule

Frontend ไม่ควรเรียก External API โดยตรง

Pattern ที่ต้องใช้:

```text
Frontend
↓
Roava API / Backend
↓
External Data Source
```

เหตุผล:

- ซ่อน API Key
- Cache ได้
- เปลี่ยน Source ได้
- รวมหลาย Source ได้
- ควบคุม Rate Limit ได้

---

## 10. Codex Usage Policy

Codex คือ Resource จำกัด

ใช้ Codex เฉพาะ Implementation เท่านั้น

### Codex ทำได้

- Create Component
- Update Component
- Create Hook
- API
- Type
- Test
- Bug Fix
- Scoped Refactor

### Codex ห้ามทำ

- คิด Product
- คิด UX
- เปลี่ยน Architecture เอง
- Refactor ทั้งโปรเจกต์
- เปลี่ยน Design เอง
- ทำ Documentation/Planning โดยไม่จำเป็น

---

## 11. Development Workflow

```text
Vision
↓
Epic
↓
Feature
↓
Story
↓
Micro Task
↓
Codex Implementation
↓
ChatGPT Review
↓
Founder Review
↓
Commit
↓
Merge
```

ห้ามข้ามขั้น

---

## 12. Review Gates

ก่อน Commit ต้องผ่าน:

### Function Review

ทำงานถูกไหม

### UX Review

ใช้จริงแล้วเข้าใจไหม

### Visual Review

ตรงกับ Design Direction ไหม

### Architecture Review

ไม่หลุดโครงสร้างเดิม

### Regression Review

ไม่พังส่วนอื่น

### Screenshot Review

Build ผ่านไม่พอ ต้องเห็นภาพจริง

---

## 13. Definition of Done

Task เสร็จเมื่อ:

- Scope ครบ
- Files ไม่เกิน Scope
- Build ผ่านเมื่อจำเป็น
- ไม่มี Type Error
- ไม่มี Thai mojibake
- ไม่มี Layout overlap
- Screenshot ผ่าน Review
- Founder อนุมัติ
- Commit message ชัดเจน

---

## 14. Product Roadmap Draft

### Phase 1 — MVP Foundation

- Homepage
- Search
- Explore
- Planner
- Routes
- Places
- Provinces

### Phase 2 — Traveler Experience

- Homepage Excellence
- Design System
- Thailand Map Preview
- Better Planner UX
- Better Discovery Flow

### Phase 3 — Data Platform

- TAT API
- Events / Festivals
- National Parks
- Weather
- Caching Layer

### Phase 4 — Account & Memory

- Saved Trips
- Favorites
- Trip History
- Personal Recommendations

### Phase 5 — AI Travel Assistant

- AI Planner
- Route Suggestions
- Seasonal Recommendations
- Family/Motorcycle/Camping Modes

---

## 15. Non-Negotiables

1. Thailand-first
2. Traveler-first
3. Less but better
4. Map is a signature
5. Planner must feel easy
6. No Codex without clear scope
7. No Commit without visual review
8. Data must help decision-making
9. UI must be calm, premium, and natural
10. Roava is a long-term platform, not a one-off website

---

## 16. Current Product Focus

**Current Sprint:** Homepage Excellence

Current goal:

> Make the homepage feel unmistakably like Roava Thailand and explain the traveler journey within 5 seconds.

Open issues:

- Hero image must feel clearly Thailand
- Thailand Today should feel more alive
- Thailand Map Preview should become Roava Signature
- Design System must be established
