# Risk Register

> Version 0.1  
> Last Updated: 1 July 2026

| Risk | Probability | Impact | Mitigation |
|---|---:|---:|---|
| ข้อมูลสถานที่ไม่สด | High | High | แสดง Last Verified และเริ่มจากจังหวัดนำร่อง |
| ป้อนข้อมูลไม่ทัน | High | High | จำกัด MVP 1–2 จังหวัดและสร้าง Template การกรอก |
| Scope ใหญ่เกินไป | High | High | ยึด MUST HAVE และ Decision Log |
| Founder ไม่มีพื้นฐานเทคนิค | High | Medium | ทำทีละ Sprint และใช้คู่มือ Step-by-step |
| Route Export มีข้อจำกัดจำนวนจุด | Medium | Medium | จำกัดจำนวน Stop และแจ้งผู้ใช้ |
| API/Map มีค่าใช้จ่ายเพิ่ม | Medium | Medium | ตั้ง Budget Alert และใช้ Free Tier อย่างระวัง |
| ข้อมูลจาก Social ใช้งานไม่ได้ตามข้อกำหนด | High | High | ไม่ Scrape โดยพลการ ใช้ Source ที่ได้รับอนุญาต |
| ข้อมูลผู้ใช้รั่วไหล | Low | High | RLS, Secret Management, Least Privilege |
| SEO ไม่ติด | Medium | Medium | Server-rendered Place/Province Pages |
| ผู้ใช้ไม่เห็นคุณค่าของ Route Planner | Medium | High | ทดสอบกับผู้ใช้จริงเร็วที่สุด |
| Admin ดูแลข้อมูลไม่ไหว | Medium | High | Dashboard เรียบง่ายและมี Data Freshness Queue |
| พัฒนาใช้เวลานาน | Medium | High | Demo ทุก Sprint และตัดฟีเจอร์ที่ไม่จำเป็น |

## Top 3 Risks to Review Every Sprint

1. ขอบเขตงานใหญ่เกินกำลัง
2. คุณภาพและความสดของข้อมูล
3. ไม่มีผู้ใช้จริงมาทดสอบ
