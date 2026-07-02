> Superseded: Superseded by docs/user-journey.md for current user journeys.
>
> Do not use this document as the source of truth when it conflicts with the Sprint 02.5 documentation index in docs/README.md.

# User Flow

> Version 0.1  
> Last Updated: 1 July 2026

## Primary Flow — Find and Build a Route

```mermaid
flowchart TD
    A[เปิดหน้าแรก] --> B[เลือกจังหวัดจากแผนที่หรือค้นหา]
    B --> C[หน้าจังหวัด]
    C --> D[ค้นหาและกรองสถานที่]
    D --> E[เปิดหน้าสถานที่]
    E --> F{สนใจสถานที่หรือไม่}
    F -- ไม่สนใจ --> D
    F -- สนใจ --> G[เพิ่มเข้า Route]
    G --> H{เพิ่มสถานที่อื่นหรือไม่}
    H -- ใช่ --> D
    H -- ไม่ --> I[เปิด Route Planner]
    I --> J[เรียงลำดับสถานที่]
    J --> K[ตรวจสถานะและข้อมูลล่าสุด]
    K --> L[Generate Google Maps Route]
    L --> M[เปิด Google Maps]
```

## Secondary Flow — Favorite

```mermaid
flowchart TD
    A[หน้าสถานที่] --> B[กด Favorite]
    B --> C{Login แล้วหรือไม่}
    C -- ไม่ --> D[เข้าสู่ระบบด้วย Magic Link]
    D --> E[บันทึก Favorite]
    C -- ใช่ --> E
    E --> F[ดูรายการ Favorite]
```

## Data Trust Flow

```mermaid
flowchart TD
    A[ผู้ใช้เปิดหน้าสถานที่] --> B[ระบบแสดง Place Status]
    B --> C[แสดง Last Verified]
    C --> D[แสดง Source Summary]
    D --> E{ข้อมูลเก่าหรือไม่}
    E -- ใช่ --> F[แสดงคำเตือนให้ตรวจสอบก่อนเดินทาง]
    E -- ไม่ --> G[แสดงสถานะปกติ]
```

## Admin Flow — Update Place

```mermaid
flowchart TD
    A[Admin Login] --> B[ค้นหาสถานที่]
    B --> C[แก้ข้อมูล]
    C --> D[เลือกแหล่งที่มา]
    D --> E[อัปเดตสถานะ]
    E --> F[ตั้ง Last Verified]
    F --> G[บันทึก Audit Log]
```

## MVP Edge Cases

- สถานที่ไม่มีเวลาเปิด–ปิด
- สถานที่ไม่มี Google Maps URL
- สถานที่ปิดชั่วคราว
- Route มีจุดแวะเกินจำนวนที่ Google Maps URL รองรับ
- ผู้ใช้ยังไม่ได้ Login
- ข้อมูลสถานที่เกินระยะเวลาที่กำหนดว่า “สด”
