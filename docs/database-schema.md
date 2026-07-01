# Thailand Travel Platform

> Database Schema v0.1  
> Stack: Supabase PostgreSQL  
> Last Updated: 1 July 2026

---

# Design Decision

เราเลือกโครงสร้างแบบ Hybrid Category Model

หมายความว่า:

- `places` เป็นตารางกลางของสถานที่ทั้งหมด
- สถานที่ทุกประเภทต้องมี record ใน `places`
- ตารางเฉพาะประเภท เช่น `cafes`, `restaurants`, `attractions`, `campgrounds`, `hotels` ใช้เก็บข้อมูลเฉพาะของหมวดนั้น

เหตุผล:

- ค้นหาสถานที่รวมทุกประเภทได้ง่าย
- ทำแผนที่รวมได้ง่าย
- ทำ Route Planner ได้ง่าย
- ยังรองรับข้อมูลเฉพาะของแต่ละหมวดได้
- ขยายระบบในอนาคตได้

---

# Core Tables

## 1. provinces

เก็บข้อมูลจังหวัดทั้งหมดในประเทศไทย

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| name_th | text | ชื่อจังหวัดภาษาไทย |
| name_en | text | ชื่อจังหวัดภาษาอังกฤษ |
| region | text | ภาค เช่น north, central, south |
| slug | text | URL slug |
| description | text | รายละเอียดจังหวัด |
| cover_image_url | text | รูปภาพหน้าปก |
| latitude | numeric | พิกัดกลางจังหวัด |
| longitude | numeric | พิกัดกลางจังหวัด |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 2. place_categories

หมวดหมู่หลักของสถานที่

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| name_th | text | ชื่อหมวดภาษาไทย |
| name_en | text | ชื่อหมวดภาษาอังกฤษ |
| slug | text | cafe, restaurant, attraction |
| icon | text | icon name |
| created_at | timestamp | วันที่สร้าง |

ตัวอย่าง:

- cafe
- restaurant
- attraction
- campground
- hotel
- viewpoint
- waterfall
- temple
- market

---

## 3. places

ตารางกลางของสถานที่ทั้งหมด

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| province_id | uuid | FK → provinces.id |
| category_id | uuid | FK → place_categories.id |
| name_th | text | ชื่อสถานที่ภาษาไทย |
| name_en | text | ชื่อสถานที่ภาษาอังกฤษ |
| slug | text | URL slug |
| short_description | text | คำอธิบายสั้น |
| description | text | รายละเอียด |
| address | text | ที่อยู่ |
| latitude | numeric | พิกัด latitude |
| longitude | numeric | พิกัด longitude |
| cover_image_url | text | รูปหลัก |
| phone | text | เบอร์โทร |
| website_url | text | เว็บไซต์ |
| facebook_url | text | Facebook |
| google_maps_url | text | Google Maps |
| price_min | numeric | ราคาเริ่มต้น |
| price_max | numeric | ราคาสูงสุด |
| status | text | active, temporarily_closed, permanently_closed, checking |
| verification_status | text | unverified, verified, admin_verified, owner_verified |
| last_verified_at | timestamp | ตรวจสอบข้อมูลล่าสุด |
| data_source | text | manual, community, owner, api, ai_assisted |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

# Category Specific Tables

## 4. cafes

ข้อมูลเฉพาะคาเฟ่

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| has_coffee | boolean | มีเมนูกาแฟ |
| has_food | boolean | มีอาหาร |
| has_dessert | boolean | มีขนม |
| parking_available | boolean | มีที่จอดรถ |
| pet_friendly | boolean | นำสัตว์เลี้ยงเข้าได้ |
| good_for_photos | boolean | เหมาะถ่ายรูป |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 5. restaurants

ข้อมูลเฉพาะร้านอาหาร

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| cuisine_type | text | ประเภทอาหาร |
| price_level | text | cheap, medium, expensive |
| has_parking | boolean | มีที่จอดรถ |
| family_friendly | boolean | เหมาะกับครอบครัว |
| accepts_reservation | boolean | รับจองโต๊ะ |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 6. attractions

ข้อมูลเฉพาะสถานที่ท่องเที่ยว

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| attraction_type | text | temple, waterfall, viewpoint, museum |
| entrance_fee | numeric | ค่าเข้า |
| recommended_duration_minutes | integer | เวลาที่แนะนำให้ใช้ |
| best_time_to_visit | text | morning, afternoon, evening |
| suitable_for_family | boolean | เหมาะกับครอบครัว |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 7. campgrounds

ข้อมูลเฉพาะลานกางเต็นท์

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| tent_fee | numeric | ค่ากางเต็นท์ |
| has_electricity | boolean | มีไฟฟ้า |
| has_toilet | boolean | มีห้องน้ำ |
| has_shower | boolean | มีห้องอาบน้ำ |
| phone_signal_quality | text | good, medium, weak, none |
| booking_required | boolean | ต้องจองล่วงหน้า |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 8. hotels

ข้อมูลเฉพาะที่พัก

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| hotel_type | text | hotel, resort, homestay, hostel |
| price_per_night_min | numeric | ราคาเริ่มต้นต่อคืน |
| price_per_night_max | numeric | ราคาสูงสุดต่อคืน |
| has_parking | boolean | มีที่จอดรถ |
| booking_url | text | ลิงก์จอง |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

# Opening Hours

## 9. opening_hours

เวลาเปิด-ปิดปกติของสถานที่

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| day_of_week | integer | 0 = Sunday, 1 = Monday |
| open_time | time | เวลาเปิด |
| close_time | time | เวลาปิด |
| is_closed | boolean | ปิดประจำวันนั้น |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 10. special_opening_hours

วันเปิด-ปิดพิเศษ เช่น วันหยุดร้าน วันหยุดยาว เทศกาล

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| date | date | วันที่พิเศษ |
| open_time | time | เวลาเปิดพิเศษ |
| close_time | time | เวลาปิดพิเศษ |
| is_closed | boolean | ปิดทั้งวัน |
| note | text | หมายเหตุ |
| source | text | manual, owner, community, ai_assisted |
| confidence_score | numeric | 0-100 |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

# Route Planner

## 11. routes

แผนการเดินทางที่ผู้ใช้สร้าง

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | FK → auth.users.id |
| title | text | ชื่อ Route |
| description | text | รายละเอียด |
| province_id | uuid | FK → provinces.id |
| is_public | boolean | เปิดเผยหรือส่วนตัว |
| cover_image_url | text | รูปปก |
| google_maps_url | text | Google Maps multi-stop URL |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 12. route_items

สถานที่แต่ละจุดใน Route

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| route_id | uuid | FK → routes.id |
| place_id | uuid | FK → places.id |
| sort_order | integer | ลำดับการเดินทาง |
| planned_arrival_time | timestamp | เวลาที่วางแผนจะถึง |
| note | text | หมายเหตุ |
| created_at | timestamp | วันที่สร้าง |

---

# User Features

## 13. profiles

ข้อมูลผู้ใช้เพิ่มเติมจาก Supabase Auth

| Field | Type | Description |
|---|---|---|
| id | uuid | FK → auth.users.id |
| display_name | text | ชื่อที่แสดง |
| avatar_url | text | รูปโปรไฟล์ |
| role | text | user, admin, business_owner |
| created_at | timestamp | วันที่สร้าง |
| updated_at | timestamp | วันที่อัปเดต |

---

## 14. favorites

สถานที่ที่ผู้ใช้บันทึกไว้

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| user_id | uuid | FK → auth.users.id |
| place_id | uuid | FK → places.id |
| created_at | timestamp | วันที่สร้าง |

---

# Tags

## 15. tags

ใช้สำหรับ filter เพิ่มเติม

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| name_th | text | ชื่อ tag ภาษาไทย |
| name_en | text | ชื่อ tag ภาษาอังกฤษ |
| slug | text | URL slug |
| created_at | timestamp | วันที่สร้าง |

ตัวอย่าง:

- family-friendly
- motorcycle-friendly
- photo-spot
- sunset
- sunrise
- pet-friendly
- camping
- parking
- toilet

---

## 16. place_tags

เชื่อมสถานที่กับ tag

| Field | Type | Description |
|---|---|---|
| id | uuid | Primary key |
| place_id | uuid | FK → places.id |
| tag_id | uuid | FK → tags.id |
| created_at | timestamp | วันที่สร้าง |

---

# Future Tables

ตารางเหล่านี้ยังไม่ต้องสร้างใน MVP แต่ควรออกแบบเผื่อไว้

## reviews

รีวิวสถานที่

## reports

แจ้งข้อมูลผิด

## business_claims

เจ้าของร้านขอ Claim สถานที่

## travel_passports

สะสมจังหวัดที่เคยเที่ยว

## achievements

ระบบ Badge

## ai_place_checks

บันทึกการตรวจสอบข้อมูลด้วย AI

---

# MVP Required Tables

สำหรับ MVP ต้องสร้างก่อน:

1. `provinces`
2. `place_categories`
3. `places`
4. `opening_hours`
5. `special_opening_hours`
6. `profiles`
7. `favorites`
8. `routes`
9. `route_items`
10. `tags`
11. `place_tags`

Category specific tables ที่ควรสร้างใน MVP:

1. `cafes`
2. `restaurants`
3. `attractions`
4. `campgrounds`
5. `hotels`

---

# Important Notes

## Place Status

`places.status` ใช้บอกสถานะหลักของสถานที่

Possible values:

- active
- temporarily_closed
- permanently_closed
- checking

---

## Verification Status

`places.verification_status` ใช้บอกความน่าเชื่อถือของข้อมูล

Possible values:

- unverified
- verified
- admin_verified
- owner_verified

---

## Data Source

`places.data_source` ใช้บอกที่มาของข้อมูล

Possible values:

- manual
- community
- owner
- api
- ai_assisted

---

# MVP Query Examples

## Get all places in a province

```sql
select *
from places
where province_id = :province_id
and status = 'active';
