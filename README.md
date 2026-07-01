# Thailand Travel Platform — Sprint 01 Foundation Pack

เวอร์ชันเอกสาร: 0.1  
วันที่: 1 กรกฎาคม 2026  
สถานะ: Foundation / ก่อนเริ่มพัฒนา

## เป้าหมายของแพ็กนี้

แพ็กนี้เป็นเอกสารตั้งต้นสำหรับพัฒนา Thailand Travel Platform ด้วยแนวทาง Custom Build

เทคโนโลยีหลักที่เลือกไว้:

- Frontend: Next.js + TypeScript
- Database / Auth / Storage: Supabase
- Automation: n8n
- Deployment: Vercel
- Maps: Google Maps หรือ Mapbox — ตัดสินใจขั้นสุดท้ายใน Sprint 02
- AI: ยังไม่อยู่ใน MVP

## โครงสร้างไฟล์

```text
Sprint-01-Foundation-Pack/
├── README.md
├── docs/
│   ├── vision.md
│   ├── product-principles.md
│   ├── roadmap.md
│   ├── feature-backlog.md
│   ├── user-flow.md
│   ├── sitemap.md
│   ├── system-architecture.md
│   ├── database-schema.md
│   ├── decision-log.md
│   └── risk-register.md
└── database/
    ├── README.md
    └── schema-draft.sql
```

## MVP ที่ตกลงไว้

ผู้ใช้ต้องสามารถ:

1. เปิดแผนที่ประเทศไทยและเลือกจังหวัด
2. ดูรายการสถานที่ในจังหวัด
3. เปิดหน้ารายละเอียดสถานที่
4. ค้นหาและกรองสถานที่
5. บันทึกสถานที่โปรด
6. เลือกสถานที่และจัดลำดับ Route
7. เปิด Route ต่อใน Google Maps
8. เห็นสถานะและวันที่ตรวจสอบข้อมูลล่าสุด

## สิ่งที่ยังไม่ทำใน MVP

- AI ตรวจร้านเปิด–ปิดอัตโนมัติ
- Scraping Facebook อัตโนมัติ
- Push Notification ก่อนเดินทาง
- Business Claim
- Community Editing เต็มรูปแบบ
- Travel Passport / Achievement
- ระบบรีวิวเต็มรูปแบบ

## วิธีอัปโหลดเข้า GitHub

1. แตกไฟล์ ZIP
2. เข้า Repository `thailand-travel-platform`
3. กด **Add file → Upload files**
4. ลากโฟลเดอร์และไฟล์ทั้งหมดลงในหน้า Upload
5. Commit message:

```text
Add Sprint 01 foundation pack
```

## Definition of Done — Sprint 01

Sprint 01 ถือว่าเสร็จเมื่อ:

- เอกสารทั้งหมดถูกอัปโหลดเข้า GitHub
- Founder ยืนยันขอบเขต MVP
- Database model ได้รับการยืนยัน
- User Flow และ Sitemap พร้อมใช้ทำ Wireframe
- พร้อมเริ่ม Sprint 02: UX/UI และ Prototype
