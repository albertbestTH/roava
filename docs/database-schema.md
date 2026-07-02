> Superseded: Superseded for product-level data shape by docs/data-contracts.md. Keep as historical schema draft only.
>
> Do not use this document as the source of truth when it conflicts with the Sprint 02.5 documentation index in docs/README.md.

# Database Schema

> Version 0.2  
> Database: Supabase PostgreSQL  
> Last Updated: 1 July 2026

## Model Decision

ใช้ Hybrid Category Model:

- `places` เก็บข้อมูลร่วมของสถานที่ทั้งหมด
- ตาราง Extension เก็บข้อมูลเฉพาะประเภท
- Route, Search, Favorite และ Map อ้างอิง `places`
- สถานที่หนึ่งแห่งมีหมวดหลักหนึ่งหมวดใน MVP
- รองรับ Tags หลายรายการ

## Entity Relationship

```mermaid
erDiagram
    REGIONS ||--o{ PROVINCES : contains
    PROVINCES ||--o{ DISTRICTS : contains
    DISTRICTS ||--o{ SUBDISTRICTS : contains
    PROVINCES ||--o{ PLACES : contains
    PLACE_CATEGORIES ||--o{ PLACES : categorizes
    PLACES ||--o{ OPENING_HOURS : has
    PLACES ||--o{ SPECIAL_OPENING_HOURS : has
    PLACES ||--o{ PLACE_TAGS : tagged
    TAGS ||--o{ PLACE_TAGS : maps
    PROFILES ||--o{ FAVORITES : owns
    PLACES ||--o{ FAVORITES : saved
    PROFILES ||--o{ ROUTES : creates
    ROUTES ||--o{ ROUTE_ITEMS : contains
    PLACES ||--o{ ROUTE_ITEMS : selected
    PLACES ||--o| CAFE_DETAILS : extends
    PLACES ||--o| RESTAURANT_DETAILS : extends
    PLACES ||--o| ATTRACTION_DETAILS : extends
    PLACES ||--o| CAMPGROUND_DETAILS : extends
    PLACES ||--o| ACCOMMODATION_DETAILS : extends
```

## Core Tables

### `regions`

- `id` smallint PK
- `code` text UNIQUE
- `name_th` text
- `name_en` text

### `provinces`

- `id` uuid PK
- `region_id` FK
- `code` text UNIQUE
- `name_th` text
- `name_en` text
- `slug` text UNIQUE
- `description_th` text
- `description_en` text
- `cover_image_url` text
- `center_latitude` numeric
- `center_longitude` numeric
- `published` boolean
- timestamps

### `districts`

- `id` uuid PK
- `province_id` FK
- `name_th` text
- `name_en` text
- `slug` text
- UNIQUE `(province_id, slug)`

### `subdistricts`

- `id` uuid PK
- `district_id` FK
- `name_th` text
- `name_en` text
- `slug` text

### `place_categories`

- `id` uuid PK
- `code` text UNIQUE
- `name_th` text
- `name_en` text
- `icon` text
- `active` boolean

ตัวอย่าง:

- cafe
- restaurant
- attraction
- campground
- accommodation

### `places`

ข้อมูลร่วมของสถานที่ทุกประเภท

- `id` uuid PK
- `province_id` FK
- `district_id` FK nullable
- `subdistrict_id` FK nullable
- `category_id` FK
- `name_th` text
- `name_en` text nullable
- `slug` text UNIQUE
- `short_description_th` text
- `description_th` text
- `address_th` text
- `latitude` numeric
- `longitude` numeric
- `cover_image_url` text
- `phone` text
- `website_url` text
- `facebook_url` text
- `google_maps_url` text
- `google_place_id` text nullable
- `price_min` numeric nullable
- `price_max` numeric nullable
- `currency` text default `THB`
- `place_status` enum
- `verification_status` enum
- `source_type` enum
- `source_url` text nullable
- `last_verified_at` timestamptz nullable
- `published_at` timestamptz nullable
- timestamps

### Place Status Values

- `open`
- `temporarily_closed`
- `permanently_closed`
- `seasonal`
- `unknown`
- `checking`

### Verification Status Values

- `unverified`
- `admin_verified`
- `owner_verified`
- `community_confirmed`

### Source Type Values

- `manual`
- `official_website`
- `official_social`
- `owner`
- `community`
- `approved_api`
- `ai_assisted`

## Category Extension Tables

แต่ละตารางมี `place_id` เป็น PK และ FK เพื่อบังคับความสัมพันธ์หนึ่งต่อหนึ่ง

### `cafe_details`

- `place_id`
- `has_food`
- `has_dessert`
- `has_parking`
- `pet_friendly`
- `photo_friendly`
- `wifi_available`

### `restaurant_details`

- `place_id`
- `cuisine_type`
- `price_level`
- `has_parking`
- `family_friendly`
- `accepts_reservation`

### `attraction_details`

- `place_id`
- `attraction_type`
- `entrance_fee`
- `recommended_duration_minutes`
- `best_visit_period`
- `family_friendly`

### `campground_details`

- `place_id`
- `tent_fee`
- `electricity_available`
- `toilet_available`
- `shower_available`
- `phone_signal_level`
- `booking_required`

### `accommodation_details`

- `place_id`
- `accommodation_type`
- `price_per_night_min`
- `price_per_night_max`
- `has_parking`
- `booking_url`

## Opening Hours

### `opening_hours`

รองรับหลายช่วงเวลาในวันเดียว เช่น 09:00–12:00 และ 13:00–18:00

- `id` uuid PK
- `place_id` FK
- `day_of_week` smallint
- `period_no` smallint
- `open_time` time
- `close_time` time
- `is_closed` boolean
- UNIQUE `(place_id, day_of_week, period_no)`

### `special_opening_hours`

ใช้ override เวลาปกติในวันที่กำหนด

- `id` uuid PK
- `place_id` FK
- `special_date` date
- `open_time` time nullable
- `close_time` time nullable
- `is_closed` boolean
- `note` text
- `source_type`
- `source_url`
- `confidence_score` numeric nullable
- `verified_at` timestamptz nullable
- timestamps

## Users

### `profiles`

- `id` uuid PK และ FK → `auth.users.id`
- `display_name`
- `avatar_url`
- `role`
- timestamps

### `favorites`

- `user_id` FK
- `place_id` FK
- `created_at`
- PK `(user_id, place_id)`

## Routes

### `routes`

- `id` uuid PK
- `user_id` FK
- `title`
- `description`
- `province_id` nullable
- `visibility`
- `cover_image_url`
- timestamps

### `route_items`

- `id` uuid PK
- `route_id` FK
- `place_id` FK
- `sort_order`
- `planned_arrival_at` nullable
- `note`
- UNIQUE `(route_id, sort_order)`

## Tags

### `tags`

- `id`
- `code` UNIQUE
- `name_th`
- `name_en`

### `place_tags`

- `place_id`
- `tag_id`
- PK `(place_id, tag_id)`

## Audit

### `place_change_logs`

เก็บประวัติการแก้ข้อมูลสำคัญ

- `id`
- `place_id`
- `changed_by`
- `change_type`
- `before_data` jsonb
- `after_data` jsonb
- `source_type`
- `created_at`

## Required Indexes

- `places(province_id, category_id, published_at)`
- `places(place_status, last_verified_at)`
- `places(latitude, longitude)`
- `places(name_th)`
- `opening_hours(place_id, day_of_week)`
- `special_opening_hours(place_id, special_date)`
- `route_items(route_id, sort_order)`

## MVP RLS Rules

- Public อ่าน `provinces`, `categories`, `tags` ที่ active/published
- Public อ่าน `places` ที่ published
- User อ่านและแก้ `favorites` ของตนเอง
- User อ่านและแก้ `routes` ของตนเอง
- Public อ่าน Route ที่ visibility = public
- Admin แก้ข้อมูล Place ผ่าน role ที่กำหนด
