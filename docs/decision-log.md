# Architecture Decision Log

> Last Updated: 1 July 2026

## ADR-001 — Custom Build Instead of No-code

**Status:** Accepted

### Decision

ใช้ Next.js + Supabase + n8n แทน Airtable + Softr เป็นระบบหลัก

### Reason

- ต้องการควบคุม UX
- ต้องการรองรับ Route Planner และฟีเจอร์เฉพาะ
- ลดความเสี่ยงจาก Platform Lock-in
- รองรับการเติบโตระยะยาว

### Trade-off

- เริ่มต้นยากกว่า
- ต้องเรียนรู้และดูแลโค้ด
- MVP อาจใช้เวลามากกว่า No-code

---

## ADR-002 — Hybrid Place Category Model

**Status:** Accepted

### Decision

ใช้ `places` เป็นตารางกลาง และมีตาราง Extension แยกตามประเภท

### Reason

- Search และ Route ใช้ข้อมูลกลางง่าย
- ยังเก็บรายละเอียดเฉพาะประเภทได้
- ลดการทำซ้ำของข้อมูลพื้นฐาน

---

## ADR-003 — Google Maps for Navigation

**Status:** Accepted for MVP

### Decision

ระบบจัดลำดับจุดแวะและส่งต่อเส้นทางให้ Google Maps

### Reason

ไม่สร้าง Routing Engine เองใน MVP

---

## ADR-004 — Data Freshness in MVP

**Status:** Accepted

### Decision

MVP ต้องมี Place Status และ Last Verified

### Reason

ความสดและความน่าเชื่อถือของข้อมูลเป็นจุดต่างหลักของผลิตภัณฑ์

---

## ADR-005 — AI Deferred

**Status:** Accepted

### Decision

ไม่ทำ AI Monitoring หรือ AI Open/Close Detection ใน MVP

### Reason

ต้องมี Data, Moderation และ User Behavior ก่อน
