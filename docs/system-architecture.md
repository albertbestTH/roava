> Superseded: Superseded for product architecture by docs/information-architecture.md and docs/data-contracts.md. Keep as historical technical context only.
>
> Do not use this document as the source of truth when it conflicts with the Sprint 02.5 documentation index in docs/README.md.

# System Architecture

> Version 0.1  
> Last Updated: 1 July 2026

## Architecture Goals

- เริ่มพัฒนาได้เร็ว
- รองรับ SEO
- รองรับมือถือ
- ปรับขยายได้โดยไม่ต้องย้ายฐานข้อมูลทันที
- มีระบบสิทธิ์และความปลอดภัยตั้งแต่แรก
- แยกงาน Web, Data และ Automation อย่างชัดเจน

## High-Level Architecture

```mermaid
flowchart LR
    U[User Browser] --> V[Vercel CDN]
    V --> N[Next.js Application]
    N --> S[Supabase API]
    S --> P[(PostgreSQL)]
    S --> A[Supabase Auth]
    S --> ST[Supabase Storage]
    N --> GM[Google Maps]
    N --> MB[Map Provider]
    W[n8n Automation] --> S
    W --> EXT[Approved External Sources]
```

## Components

### Frontend — Next.js

รับผิดชอบ:

- Public Website
- Server-rendered SEO Pages
- Search UI
- Route Planner UI
- Authentication UI
- Admin UI เบื้องต้น

### Backend — Supabase

รับผิดชอบ:

- PostgreSQL Database
- Authentication
- Row Level Security
- Storage
- Generated APIs
- Server-side functions เมื่อจำเป็น

### Automation — n8n

ใช้ในระยะหลังสำหรับ:

- Data Import
- Scheduled Verification Reminders
- Translation Draft
- Notifications to Admin
- Approved External Integrations

n8n จะไม่เขียนข้อมูลสำคัญเข้า Production โดยไม่มี Validation

### Maps

MVP แยกเป็นสองความสามารถ:

1. Thailand Province Selection Map  
   ใช้ SVG/GeoJSON เพื่อให้คลิกจังหวัดได้

2. Road Navigation  
   ส่ง Route ต่อให้ Google Maps

## Route Export

ระบบเก็บลำดับสถานที่ใน `route_items` แล้วสร้าง Google Maps URL จากพิกัดหรือ Place ID

MVP จะไม่คำนวณเส้นทางถนนเอง

## Authentication

- Email Magic Link
- Supabase Auth
- Roles: `user`, `admin`
- `business_owner` เตรียมไว้สำหรับอนาคต

## Security

- Row Level Security เปิดใช้งานทุกตารางที่มีข้อมูลผู้ใช้
- Public อ่านเฉพาะสถานที่ที่ Published
- User แก้ได้เฉพาะ Route และ Favorite ของตนเอง
- Admin เท่านั้นที่แก้ Place หลัก
- Secrets เก็บใน Environment Variables
- ห้ามใส่ API Key ลงใน GitHub

## Environments

- Local
- Preview
- Production

ใช้ Supabase Project แยกอย่างน้อยระหว่าง Development และ Production เมื่อเริ่มมีผู้ใช้จริง

## Observability

MVP ควรมี:

- Error Tracking
- Vercel Logs
- Supabase Logs
- Basic Product Analytics
- Admin Audit Log

## Future Expansion

- Search Engine แยก เมื่อข้อมูลมีขนาดใหญ่
- Background Jobs
- Cache
- Notification Service
- AI Data Processing Pipeline
- Business Portal
