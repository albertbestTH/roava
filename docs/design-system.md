# Roava Design System

Sprint: 03.5.5 Design System Specification
Status: UI source of truth
Last updated: 2 July 2026

## Purpose

This document records the approved Roava visual language as the source of truth for future UI work. It is derived from the current approved homepage, route pages, place pages, mobile preview, shared components, frontend/app/globals.css, and frontend/app/roava-styles.ts.

This document does not introduce a new visual direction. It documents what already exists and defines how future UI should extend it.

## 1. Brand Experience

Roava should feel friendly, natural, trustworthy, adventurous, warm, modern, and calm.

Core UI question:

> Does this help travelers plan more easily or feel inspired to travel?

Roava should reduce planning fatigue. Interfaces should feel useful and grounded, not decorative for their own sake. The visual language should support road-trip inspiration, route comparison, place trust, readiness, and handoff to Google Maps.

## 2. Typography

Primary UI font: Ekkamai Vibe.

Use Ekkamai Vibe for Thai UI text, headings, body text, navigation, buttons, cards, forms, labels, badges, and longer content.

Secondary numeric font: Inter.

Use Inter only for numbers and technical information such as distance, time, ratings, coordinates, statistics, and compact numeric metadata.

Current implementation note: the current CSS uses Inter/system fallback globally. Ekkamai Vibe has not yet been bundled or verified in the repository.

### Font Implementation Requirements

- Do not assume available Ekkamai Vibe weights.
- Verify actual font files and supported weights before implementation.
- Verify commercial-use licensing from the official font source before bundling the font.
- Do not use AI-generated substitute fonts.
- If Ekkamai Vibe cannot support required Thai shaping, pause and ask for Founder approval before choosing another Thai UI font.

### Semantic Typography Roles

| Role | Intended Size | Line Height | Semantic Weight | Typical Usage | Mobile Behavior |
| --- | ---: | ---: | --- | --- | --- |
| Display | 68-72px | 1.05 | Extra bold / black | Large homepage hero emphasis | Reduce to 40-46px; preserve line breaks |
| Hero | 46-68px | 1.05 | Extra bold / black | Route/place hero titles and major page intros | Reduce to 40-42px |
| H1 | 42-68px | 1.05 | Extra bold / black | Listing pages, not-found pages, detail page titles | Clamp down to 40-42px |
| H2 | 26-44px | 1.12-1.18 | Bold / extra bold | Section headings, panel headings | Keep readable; avoid viewport-width scaling |
| H3 | 20-24px | 1.2-1.35 | Bold | Route list panel headings, day cards, phone headings | Keep compact and wrap naturally |
| Title | 14-20px | 1.3-1.45 | Bold / extra bold | Card titles, stat values, stop names | Avoid truncation unless space is fixed-format |
| Body | 16-20px | 1.65-1.75 | Regular / medium | Hero supporting copy, descriptions, notes | Keep line height generous for Thai text |
| Small | 12-14px | 1.45-1.6 | Medium / bold | Metadata, card secondary text, labels | Do not go below 11px for real product UI |
| Caption | 9-12px | 1.3-1.5 | Bold | Mobile prototype labels, compact badge labels | Use sparingly; verify Thai marks do not clip |
| Numeric | 11-20px | 1.2-1.5 | Bold / extra bold | Distance, duration, ratings, coordinates | Use Inter and preserve tabular readability where needed |

### Current Type Values Observed

- Body/global: Inter/system fallback in current implementation.
- Public nav: 14px, weight 800.
- Buttons: 13px, weight 850.
- Homepage hero: clamp(46px, 6vw, 72px), line-height 1.05, weight 950.
- Route/place page H1: clamp(42px, 6vw, 68px), line-height 1.05, weight 950.
- Section H2: clamp(30px, 4vw, 44px), line-height 1.12.
- Detail section H2: 26px, line-height 1.18.
- Route/place cards: title 15px, metadata 12px.
- Mobile preview labels: 9-14px depending on density.

### Thai Rendering Rules

- Thai vowels and tone marks must align correctly.
- Do not use fonts with incomplete or poor Thai shaping.
- Test mixed Thai and Latin content before adopting a font.
- Avoid excessive letter spacing on Thai text.
- Buttons, badges, filters, and navigation items must not clip Thai marks.
- Avoid negative letter spacing for Thai-heavy text.
- Fixed-height controls must allow enough vertical padding for Thai marks.

### Required Thai Test Strings

- ออกเดินทางง่ายกว่าที่เคย
- เชียงใหม่ ปาย แม่ฮ่องสอน
- น้ำตก คาเฟ่ ลานกางเต็นท์
- 420 กม. · 3 วัน 2 คืน · 4.8

## 3. Color Tokens

Use semantic tokens. The current UI defines raw variables in roava-styles.ts; future implementation should map those to durable semantic names.

| Semantic Token | Current Value | Current Source / Usage |
| --- | --- | --- |
| brand-primary | #165f43 | --forest, primary buttons, logo, nav hover, active states |
| brand-primary-hover | #104a34 | Not yet defined; use a darker forest only when hover states need contrast |
| brand-primary-soft | #e7f2eb | Active map sidebar, active filters, verified soft backgrounds |
| background | #fbfaf7 | --soft, global warm page background |
| background-gradient-end | #f6f4ef | Homepage/page radial gradient end |
| surface | #ffffff | Panels, cards, inputs, buttons |
| surface-muted | #f8f7f2 | Route cards, ready items, notes, mini cards |
| text-primary | #17231f | --slate, main text |
| text-secondary | #6d776f | --muted, supporting text |
| text-secondary-strong | rgba(23,35,31,.76) | Hero and route detail supporting copy |
| border | #dfe5df | --line, panel/card separators |
| border-strong | #a8c4b8 | Secondary button border |
| success | #165f43 | Ready/verified/positive status |
| success-soft | #e7f2eb | Verified and active soft state |
| warning | #f39b32 | --sun, ratings, warning markers, check status |
| warning-soft | #fff1d8 | Needs-check verification state |
| danger | #9d2a17 | Warning readiness dot |
| information | #6eb8d6 | --sky, map/water/information accent |
| information-strong | #2d79bd | Blue map marker |
| neutral-soft | #edf0ed | Gray feature/status background |
| neutral-strong | #55605a | Gray feature/status foreground |
| verification-verified | #165f43 on #e7f2eb | Verified badge/status |
| verification-needs-check | #9b6800 on #fff1d8 | Needs-check badge/status |
| verification-stale | #55605a on #edf0ed | Stale badge/status |
| verification-unknown | #55605a on #edf0ed | Unknown badge/status |
| opening-ready | #165f43 on #e7f2eb | Current OpeningStatus ready presentation |
| opening-check | #9b6800 on #fff1d8 | Future check state |

Do not redesign the palette without Founder approval.

## 4. Spacing And Layout

### Spacing Scale

- 3px: tiny metadata gap.
- 4px: compact phone text gap.
- 7-9px: small card/label spacing and icon gaps.
- 10-12px: compact control padding and list gaps.
- 14px: standard card internal gaps.
- 16px: common grid gap and mobile shell gutter unit.
- 18px: standard button/card padding and filter gaps.
- 20-24px: panel/card padding and desktop gutters.
- 28-34px: header/footer and section layout gaps.
- 42-52px: empty/not-found panel padding.
- 64-72px: hero copy padding.
- 70-76px: major section spacing.
- 92px: large homepage hero top copy padding.

Avoid arbitrary new spacing values in future components. If a new value becomes necessary, document it here before broad adoption.

### Content Width

- Primary shell: width min(1180px, calc(100% - 48px)).
- Tablet/mobile shell: width min(100% - 32px, 720px) at max-width 980px.
- Mobile preview stage: two columns of minmax(300px, 390px), then one column below 980px.

### Desktop Grid

- Homepage map layout: two columns, minmax(0, 1.12fr) and minmax(320px, .88fr).
- Feature overview: .42fr 1fr.
- Route listing: three columns.
- Place listing: four columns in the current Dynamic Places implementation.
- Route/detail layout: main content plus 360px side panel.
- Route stats: three columns.

### Responsive Breakpoints

- At max-width 980px: header/footer stack, nav wraps, map and feature layouts collapse, feature grid becomes two columns, detail layout becomes one column, sticky side panels become static.
- At max-width 680px: header actions spread, listing grids become one column, map preview sidebar hides, hero/detail padding reduces, category dock becomes two columns.

## 5. Shape And Elevation

### Radius Scale

- 9px: buttons, search boxes, compact cards, map sidebar active items.
- 10px: planner stop rows.
- 11px: feature icon tiles.
- 14px: cards, stats, route/day rows, place panels, repeated items.
- 22px: category dock.
- 24px: large panels and hero panels.
- 30px: mobile phone mockup shell.
- 999px / 50%: pills, badges, markers, circular buttons.

### Elevation

- Level 0: flat surface with border only.
- Level 1: small input/search shadow, 0 6px 20px rgba(23,35,31,.1).
- Level 2: badge/pill shadow, 0 12px 26px rgba(23,35,31,.09).
- Level 3: dock/card hover shadow, 0 18px 40-45px rgba(23,35,31,.10-.18).
- Level 4: major panel shadow, 0 24px 70px rgba(23,35,31,.12-.15).

Borders should use #dfe5df for quiet structure. Avoid heavy outlines unless communicating focus or an active state.

## 6. Component Rules

### Buttons

Purpose: express clear commands such as starting planning, opening maps, login, or signup. Primary buttons use forest background, white text, 9px radius, 12px 18px padding, and soft forest shadow. Secondary buttons use white background, forest text, and inset #a8c4b8 border. Disabled states should reduce contrast and prevent pointer interaction without relying on color alone. Mobile buttons must keep comfortable tap targets and Thai-safe vertical padding.

### Links

Links inherit text color by default, avoid underlines in navigation/card contexts, and may shift to brand-primary on hover. Keyboard focus must be visible.

### Navigation

Desktop nav is compact, bold, and horizontal. At tablet width, it wraps instead of shrinking text. Active links should use brand-primary or soft active backgrounds. Keep the header task-oriented.

### Cards

Cards use white or surface-muted backgrounds, 14px radius, borders for structure, and restrained shadows. Content should be scannable: image, title, metadata, trust/action signal. Avoid nested card-in-card layouts.

### Route Cards

Route cards use image plus route metadata. Listing cards may use image-on-top layout. Ratings use warning/sun color. Cards link to /routes/[slug]. Numeric route metadata must stay legible.

### Place Cards

Place cards use the recommended-stop treatment: image, category, title, short description, 14px radius, existing spacing, and links to /places/[slug].

### Category Shortcuts

Category shortcuts are icon-first with label and supporting text. Icons use brand-primary. Desktop dock is elevated and translucent white. Mobile shortcuts are circular, compact, and Thai-first.

### Badges

Badges use pill radius and short text. Verified uses green/soft green, needs-check uses amber/soft amber, unknown/stale uses neutral gray. Do not rely on color alone.

### Status Indicators

Ready/check/warning/unknown states must include both color and text. Dot indicators may supplement, not replace, text.

### Form Controls

Inputs should use white surfaces, 9px radius, clear border or shadow, and Thai-safe vertical padding. Labels must stay visible and should not rely only on placeholder text. Disabled state should lower contrast while preserving readability.

### Search Inputs

The current search box is a visual preview, not a full Search UI. Use white surface, 9px radius, 12px 16px padding, subtle shadow, and muted placeholder text. Future search must follow docs/search-foundation.md.

### Map Markers

Markers are circular, 28-32px, white bordered, and bold. Brand-primary, warning, and information colors are approved marker accents. Map previews remain illustrative until production map provider approval.

### Empty States

Use a white panel with a short title, explanatory text, and a clear next action. Keep tone helpful and use existing panel radius and spacing.

### Loading States

Prefer calm skeletons or soft placeholders. Avoid spinners as the only signal for longer waits. Preserve layout dimensions to prevent shift and support reduced motion.

### Error States

Use clear text and a recovery action. Do not use red-only communication. Keep error pages inside the normal Roava shell.

### Not-Found States

Current route/place not-found pattern: panel, small English kicker, large Thai heading, explanation, primary action back to listing. Reuse this pattern for future public detail pages.

### Mobile Bottom Navigation

Use five evenly spaced items. Active/add action can use a circular brand-primary button. Labels should be short and Thai-first. Tap targets must remain comfortable.

## 7. Images And Visual Content

Use real travel photography, natural lighting, Thai destinations, roads, viewpoints, cafes, camping spots, outdoor environments, and route/place-relevant scenes. Maintain readable text contrast over images.

Avoid excessive illustrations, neon styling, aggressive gradients, generic corporate imagery, dark/blurred/overly cropped destination images, and purely atmospheric media that does not help route or place understanding.

Hero overlays should preserve readability with white-to-transparent gradients, as in the current homepage and detail hero patterns.

## 8. Motion

Motion should be subtle and functional. Hover transitions should generally sit around 150-220ms. Page or panel transitions, if added later, should sit around 180-300ms. Use transform and opacity for lightweight effects. Avoid distracting decorative animation and support prefers-reduced-motion.

## 9. Accessibility

- Maintain sufficient text contrast on all surfaces and image overlays.
- Keyboard focus must be visible for links, buttons, filters, and cards.
- Interactive elements should meet a practical minimum touch target of about 44px where possible.
- Icons must have labels or accessible names when they represent actions.
- Status must not rely on color alone.
- Thai text must be readable at mobile sizes and must not clip tone marks.
- Avoid viewport-width-only font sizing in compact UI.
- Do not lock text into fixed-height containers without overflow testing.
- Test responsive layouts at desktop, tablet, and mobile widths.

## 10. Design Governance

- docs/design-system.md is the UI source of truth.
- docs/data-contracts.md remains the data source of truth.
- Future UI implementation must follow this specification.
- Visual changes require Founder approval.
- Codex must not introduce arbitrary fonts, colors, sizes, radii, or shadows.
- New tokens require documentation before broad adoption.
- Product direction and data model decisions continue to follow docs/README.md.

## Decisions Locked

- Roava uses a warm, natural, road-trip-first visual language.
- The current palette is forest green, warm off-white, slate text, muted green-gray text, soft borders, sun warning, and sky/information accents.
- Cards and panels use rounded but restrained geometry with soft shadows.
- Hero experiences use real photography with readable overlays.
- Route and Place pages use the same public shell and typed component approach.
- Ekkamai Vibe is the intended Thai UI font direction, pending file/weight/license verification.
- Inter is reserved for numeric and technical data.

## Decisions Still Pending

- Official Ekkamai Vibe source, available files, supported weights, and commercial-use license.
- Production font loading strategy.
- Whether numeric Inter should use tabular numbers in selected contexts.
- Production map provider and real map styling.
- Final focus-ring token and keyboard-focus visual treatment.
- Full form-control states for future authentication, admin, and planner flows.

## Font License Verification Status

Not verified yet.

Before any font files are bundled or referenced in production, Ekkamai Vibe licensing must be verified from the official font source, including commercial-use permission, redistribution/bundling terms, available weights, and Thai shaping quality.
