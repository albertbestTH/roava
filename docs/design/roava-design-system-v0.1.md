# Roava Design System v0.1

**Status:** Draft for Founder Review  
**Purpose:** มาตรฐานกลางของสี ฟอนต์ ระยะห่าง Component และ Visual Direction ของ Roava

---

## 1. Design Direction

Roava ต้องให้ความรู้สึก:

```text
Minimal
Natural
Premium
Calm
Travel-focused
Thailand-first
```

คำจำกัดความ:

> น้อยแต่มาก อบอุ่น เป็นธรรมชาติ ใช้ง่าย และชวนให้ออกเดินทาง

Roava ไม่ควรดูเหมือน:

- เว็บทัวร์ราคาถูก
- Blog ท่องเที่ยวรก ๆ
- Dashboard แข็ง ๆ
- เว็บต่างประเทศ generic
- UI ที่ใช้สีเยอะเกินไป

---

## 2. Visual Personality

### Keywords

- Forest
- Road
- Journey
- Thailand
- Nature
- Calm
- Discovery
- Warmth

### Mood

- ไม่ฉูดฉาด
- ไม่ Luxury จนไกลตัว
- ไม่ Adventure จนแข็ง
- ต้องดูเข้าถึงง่ายและน่าเชื่อถือ

---

## 3. Color System

### 3.1 Primary Palette

| Token | Name | Hex | Usage |
|---|---|---:|---|
| `--roava-forest` | Forest Green | `#214E3A` | Primary brand, main CTA, header accent |
| `--roava-moss` | Moss Green | `#2F6B4F` | Secondary CTA, hover, active state |
| `--roava-leaf` | Leaf Soft | `#DCE9DF` | Soft card background, badges |
| `--roava-cream` | Warm Cream | `#F7F4EC` | Page background, hero background |
| `--roava-paper` | Paper White | `#FFFEFA` | Card background |
| `--roava-ink` | Deep Ink | `#17231D` | Main text |
| `--roava-muted` | Muted Text | `#64736B` | Body secondary text |
| `--roava-line` | Soft Line | `#D9E1DB` | Border |
| `--roava-sand` | Sand | `#E9DFC9` | Warm section/card background |
| `--roava-sunset` | Sunset Orange | `#C87542` | Accent, festival, highlight |
| `--roava-sky` | Mist Sky | `#DDE9EB` | Map/weather/travel atmosphere |

### 3.2 Usage Rules

- Primary CTA ใช้ Forest Green
- Secondary CTA ใช้ Outline หรือ Leaf Soft
- Accent Orange ใช้เฉพาะจุดที่ต้องการพลัง เช่น Festival, Highlight, Today
- Background หลักควรเป็น Cream หรือ Paper
- ห้ามใช้สีสดเยอะจนเว็บเสียความ Calm/Premium

---

## 4. Typography

### 4.1 Font

Preferred Thai/Web font:

```text
Noto Sans Thai
```

Fallback:

```text
Inter, system-ui, sans-serif
```

### 4.2 Type Scale

| Token | Size | Weight | Line Height | Usage |
|---|---:|---:|---:|---|
| Display XL | 52px | Bold | 1.15 | Hero desktop |
| Display L | 40px | Bold | 1.2 | Page title |
| Heading 1 | 32px | Bold | 1.25 | Section title |
| Heading 2 | 25px | Bold | 1.3 | Card group title |
| Heading 3 | 19px | Bold | 1.4 | Card title |
| Body L | 18px | Regular | 1.6 | Hero body |
| Body | 16px | Regular | 1.6 | Main body |
| Body S | 14px | Regular/Medium | 1.5 | Card body |
| Caption | 12px | Bold/Medium | 1.4 | Kicker, badge |

### 4.3 Thai Text Rules

- ภาษาไทยต้องไม่ยาวเกินไป
- หัวข้อควรสั้นและชัด
- Body text ควรไม่เกิน 1–2 บรรทัดใน Card
- หลีกเลี่ยงคำประดิษฐ์เยอะเกินไป
- ห้ามมี Mojibake หรือข้อความซ้อนกัน

---

## 5. Spacing System

ใช้ 8pt Grid เป็นหลัก

| Token | Value | Usage |
|---|---:|---|
| `space-1` | 4px | Fine adjustment |
| `space-2` | 8px | Small gap |
| `space-3` | 12px | Compact gap |
| `space-4` | 16px | Default inner gap |
| `space-5` | 24px | Card padding |
| `space-6` | 32px | Section internal gap |
| `space-7` | 48px | Large spacing |
| `space-8` | 64px | Section spacing |
| `space-9` | 96px | Major section spacing |

### Rules

- Section spacing desktop: 80–104px
- Section spacing mobile: 48–64px
- Card padding desktop: 24px
- Card padding mobile: 20px
- Hero ต้องโปร่ง แต่ไม่สูงจน Traveler ต้อง Scroll มากเกินไป

---

## 6. Radius System

| Token | Value | Usage |
|---|---:|---|
| `radius-sm` | 8px | Small tag/input |
| `radius-md` | 12px | Button |
| `radius-lg` | 16px | Small card |
| `radius-xl` | 20px | Card |
| `radius-2xl` | 24px | Hero/card section |
| `radius-3xl` | 28px | Large feature blocks |
| `radius-pill` | 999px | Badge/pill |

---

## 7. Shadow System

Roava ควรใช้ Shadow เบา ๆ เท่านั้น

| Token | Value | Usage |
|---|---|---|
| `shadow-soft` | `0 10px 30px rgba(23, 35, 29, 0.08)` | Card hover |
| `shadow-floating` | `0 20px 60px rgba(23, 35, 29, 0.12)` | Modal / large feature |
| `shadow-none` | none | Default |

Rules:

- ห้ามใช้ Shadow หนักเกินไป
- Card ปกติใช้ Border มากกว่า Shadow
- Hover ค่อยเพิ่ม Shadow ได้เล็กน้อย

---

## 8. Component Principles

ทุก Component ต้อง:

- อ่านง่าย
- กดง่าย
- มี State ชัด
- Responsive
- ไม่ใช้สีเกินจำเป็น
- ใช้ Copy สั้น
- เชื่อม Journey ได้

---

## 9. Buttons

### 9.1 Primary Button

Usage:

- Main CTA
- Start Planner
- Explore Trip

Style:

- Background: Forest Green
- Text: White
- Radius: 14px
- Padding: 14px 20px
- Hover: Moss Green

### 9.2 Secondary Button

Usage:

- Alternative action
- Learn more
- View map

Style:

- Background: White / Transparent
- Border: Soft Line
- Text: Forest Green
- Hover background: Leaf Soft

### 9.3 Soft Button

Usage:

- On dark/green background
- Secondary CTA inside feature block

Style:

- Background: Leaf Soft
- Text: Forest Green

---

## 10. Cards

### 10.1 Route Card

ต้องมี:

- Image / visual
- Title
- Duration / Region / Style
- Short description
- Link to route

### 10.2 Place Card

ต้องมี:

- Image / visual
- Place name
- Province
- Category
- Short description

### 10.3 Journey Step Card

ต้องมี:

- Step number / icon
- Short title
- One-line description
- Optional CTA

Example Journey:

```text
1. สำรวจไอเดีย
2. เลือกจังหวัดหรือสถานที่
3. สร้างเส้นทาง
4. วางแผนแล้วออกเดินทาง
```

### 10.4 Today Card

ต้องรู้สึกเหมือน “กำลังเกิดขึ้นตอนนี้”

Card อาจใช้:

- Season
- Festival
- Weather-like label
- Nature moment
- Road trip idea

ห้าม fake live data ถ้ายังไม่มี API ต้องใช้คำที่ไม่หลอก เช่น:

```text
แนะนำช่วงนี้
เหมาะกับฤดูกาล
ไอเดียหน้าฝน
ทริปทะเล
```

---

## 11. Hero

Hero ต้องตอบใน 5 วินาที:

1. Roava คืออะไร
2. ช่วย Traveler อย่างไร
3. ต้องกดอะไรต่อ

### Current Hero Direction

Headline:

```text
เที่ยวไทยแบบมีแผน ตั้งแต่ไอเดียถึงวันออกเดินทาง
```

Supporting Copy:

```text
ค้นพบเส้นทาง สถานที่ และช่วงเวลาที่เหมาะกับคุณ แล้วเปลี่ยนเป็นแผนทริปที่ออกเดินทางได้จริง
```

CTA:

```text
เริ่มวางแผน
สำรวจไอเดีย
```

### Hero Image Rule

- ต้องเป็นประเทศไทย หรือดูเป็นไทยอย่างชัดเจน
- หลีกเลี่ยงภูเขา/ทะเลสาบที่ดูยุโรป
- ถ้าไม่มีภาพจริง ให้ใช้ Roava abstract placeholder ดีกว่าใช้ภาพต่างประเทศ

---

## 12. Thailand Today

Purpose:

ทำให้ Roava ดูมีชีวิต

ไม่ใช่แค่เว็บข้อมูลนิ่ง

### Section Title

```text
ที่น่าไปช่วงนี้
```

### Card Types

- ภูเขาและทะเลหมอก
- ทะเลและชายหาด
- เมืองวัฒนธรรม
- ทริปครอบครัว
- Road Trip
- เทศกาล
- อุทยาน

### Rule

ถ้ายังไม่มี Live API ห้ามใช้ข้อความที่เหมือนข้อมูลสดจริง เช่น “วันนี้ฝนตก” เว้นแต่มี data source

ใช้คำว่า:

```text
แนะนำช่วงนี้
เหมาะกับฤดูกาล
ไอเดียทริป
```

---

## 13. Map Preview

Map คือ Signature ของ Roava

### Goal

ให้ Traveler เห็นว่า:

> Roava เริ่มจากประเทศไทยทั้งประเทศ แล้วพาไหลไปสู่แผนทริป

### Map Preview Should Show

- Thailand / Region feel
- Province clusters
- Highlight state
- Link to Explore / Province / Planner
- ไม่ใช่แค่ภาพประกอบ

### Future States

- Hover Region
- Click Province
- Show popular routes
- Show seasonal events
- Add to Planner

---

## 14. Forms

### Inputs

- Radius: 12px
- Border: Soft Line
- Focus: Forest Green
- Background: White
- Padding: 12–14px

### Dropdown

- ใช้สำหรับ Province, Category, Duration, Starting Point
- ต้องอ่านง่ายบน Mobile
- ห้ามใช้ Dropdown ถ้าตัวเลือกน้อยและควรเห็นทั้งหมด

### Date Inputs

Planner ใช้ Date Input / Calendar

Rules:

- Departure date ต้องมาก่อน Return date
- Return date ต้องไม่ก่อน Departure
- Duration คำนวณจากวันที่ ไม่ให้ Traveler เลือก Duration แยกเองถ้ามี Date แล้ว

---

## 15. Navigation

Current Primary Nav:

```text
หน้าแรก
สำรวจ
วางแผน
ค้นหา
เพิ่มเติม
```

More Menu:

```text
Routes
Places
Provinces
```

Rules:

- Primary nav ต้องไม่เยอะ
- Traveler ต้องเข้าใจภายใน 3 วินาที
- Header ห้ามแย่งความสนใจจาก Hero

---

## 16. Footer

Footer ควรมี:

- About Roava
- Explore
- Planner
- Routes
- Places
- Provinces
- Data Sources
- Privacy
- Contact
- Version

Mood:

- เรียบ
- ไม่รก
- ให้ความรู้สึกน่าเชื่อถือ

---

## 17. Photography Guidelines

### Must

- Thailand only
- Natural light
- Real road / real place / real atmosphere
- Warm and calm
- Not over-saturated

### Avoid

- Generic Alps/Dolomites/Europe
- AI-generated surreal landscape
- Overly luxury resort imagery
- Stock photo ที่ดู fake
- ภาพที่ไม่สื่อการเดินทาง

### Preferred Image Subjects

- ถนนภูเขาไทย
- วัดไทย
- ทะเลไทย
- ดอย/ทะเลหมอกไทย
- เมืองเก่า
- ครอบครัวเดินทาง
- มอเตอร์ไซค์/รถบนถนน
- อุทยานแห่งชาติ

---

## 18. Iconography

Direction:

- Minimal line icons
- Rounded ends
- Not too playful
- Consistent stroke width

Use for:

- Journey step
- Category
- Map
- Planner
- Search
- Route
- Province

Avoid:

- Emoji เป็น UI หลัก
- Icon หลาย style ปนกัน
- Icon ที่ดู corporate เกินไป

---

## 19. Motion

Motion ต้องช่วย UX ไม่ใช่เพื่อโชว์

Recommended:

- Button hover: 120–180ms
- Card hover lift: 160–220ms
- Section reveal: subtle
- Map hover: clear but calm

Avoid:

- Animation มากเกินไป
- Scroll effect ที่ทำให้เว็บช้า
- Motion ที่ทำให้ Mobile หน่วง

---

## 20. Responsive Rules

### Desktop

- Max content width: 1280–1320px
- Hero split layout
- Cards 3–4 columns
- Section spacing 80–104px

### Tablet

- 2-column card layout
- Hero image can move below text if needed

### Mobile

- Single column
- Hero text first
- CTA full width or stacked
- Card height must not be too tall
- Avoid horizontal scroll
- Map preview must remain readable

---

## 21. Accessibility

Minimum rules:

- Text contrast must pass common readability standards
- Button target at least 44px height
- Link text must be meaningful
- Focus state visible
- Image alt text required
- Do not rely on color alone

---

## 22. CSS Variables Recommendation

```css
:root {
  --roava-forest: #214E3A;
  --roava-moss: #2F6B4F;
  --roava-leaf: #DCE9DF;
  --roava-cream: #F7F4EC;
  --roava-paper: #FFFEFA;
  --roava-ink: #17231D;
  --roava-muted: #64736B;
  --roava-line: #D9E1DB;
  --roava-sand: #E9DFC9;
  --roava-sunset: #C87542;
  --roava-sky: #DDE9EB;

  --roava-radius-sm: 8px;
  --roava-radius-md: 12px;
  --roava-radius-lg: 16px;
  --roava-radius-xl: 20px;
  --roava-radius-2xl: 24px;
  --roava-radius-3xl: 28px;

  --roava-shadow-soft: 0 10px 30px rgba(23, 35, 29, 0.08);
  --roava-shadow-floating: 0 20px 60px rgba(23, 35, 29, 0.12);
}
```

---

## 23. Design Review Checklist

ก่อน Commit งาน UI ต้องตอบได้ว่า:

- หน้าอ่านรู้เรื่องภายใน 5 วินาทีไหม
- ภาพดูเป็นประเทศไทยไหม
- CTA ชัดไหม
- Mobile ใช้ง่ายไหม
- Thai text ไม่ซ้อนกันไหม
- ใช้สีตามระบบไหม
- มีอะไรเกินจำเป็นไหม
- หน้านี้ช่วยให้ Traveler เดินทางง่ายขึ้นไหม

---

## 24. Current Homepage Design Notes

Current approved direction:

- Clean, premium, forest green
- Hero + Journey Flow
- Thailand Today
- Recommended Routes
- Thailand Map Preview
- Weekend Inspiration
- Categories
- Festival/Event
- National Park/Nature
- Final Planner CTA

Current refinements needed:

- Hero image must feel clearly Thailand
- Reduce hero visual height 15–20%
- Replace foreign-looking Today images
- Upgrade Map Preview into signature component
