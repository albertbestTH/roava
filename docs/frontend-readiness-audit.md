# Frontend Readiness Audit

Sprint: 03.0 Frontend Readiness Audit
Status: Documentation only
Last updated: 2 July 2026

## Scope

This audit inspects the current frontend implementation and prepares the next implementation sprint. It does not introduce new application features, change the UI, install dependencies, or create new product routes.

Next recommended implementation sprint: Sprint 03.1 — Mock Data Foundation + Dynamic Routes

## 1. Current Frontend Structure

### App Routes Currently Available

Current App Router routes:

- / — Public Roava homepage
- /mobile-preview — Mobile prototype preview page

No dynamic public product routes exist yet. The following proposed MVP routes from the information architecture are not implemented yet:

- /routes
- /routes/[slug]
- /provinces
- /provinces/[slug]
- /places
- /places/[slug]
- /planner
- /saved
- /favorites
- /login
- /profile
- /report
- /admin

### Key Files

Current active app files:

- frontend/app/layout.tsx — Root metadata and app shell.
- frontend/app/globals.css — Minimal global reset and base colors.
- frontend/app/page.tsx — Current public homepage implementation.
- frontend/app/mobile-preview/page.tsx — Mobile prototype preview route.
- frontend/app/roava-styles.ts — Shared CSS string injected into the current homepage and mobile preview.

Existing legacy or currently disconnected frontend files:

- frontend/components/layout/header.tsx
- frontend/components/layout/footer.tsx
- frontend/components/sections/hero.tsx
- frontend/components/sections/featured-routes.tsx
- frontend/components/sections/features.tsx
- frontend/components/ui/button.tsx
- frontend/lib/routes.ts

These files may contain useful UI or mock data patterns, but the current root page does not import the old section components. Future refactor work should decide whether to reuse, replace, or remove them after data extraction.

### Current Homepage Structure

The root page currently contains:

- Header
  - Roava logo
  - Navigation links
  - Search icon button
  - Login and signup buttons
  - Link to /mobile-preview

- Hero
  - Road-trip background image
  - Product promise copy
  - Primary and secondary calls to action
  - Category shortcut dock

- Interactive map preview
  - Mock map surface
  - Sidebar navigation labels
  - Search box
  - Filter chips
  - Static map pins

- Route cards
  - Three hardcoded route cards
  - Image, title, metadata, rating display

- Prototype overview / feature cards
  - Six hardcoded feature cards

- Footer
  - Roava logo
  - Short description
  - Footer links including /mobile-preview

The homepage now reads as a public landing page rather than a design board. The previous dashboard elements such as prototype progress, desktop/mobile toggle, next steps, and large mobile phone mockups are not part of /.

### Mobile Preview Route

The /mobile-preview route is present and displays only the mobile UI mockup:

- Mobile home mockup
- Mobile route planning mockup
- Shared Roava styling from frontend/app/roava-styles.ts

This route is intentionally a prototype preview, not an MVP product route.

## 2. Current UI Status

### What Is Working

- The public homepage route exists at /.
- The mobile preview route exists at /mobile-preview.
- The homepage and mobile preview share the same Roava visual direction.
- Header, hero, category shortcuts, map preview, route cards, feature cards, and footer render from the current app files.
- The homepage includes a visible link to /mobile-preview.
- The current frontend uses mock data only.
- TypeScript currently has enough local type annotations for the page-level mock arrays.

### Approved And Should Not Be Changed Without Founder Approval

The following should be treated as approved visual direction:

- Roava brand tone and green-led visual system
- Public homepage direction
- Hero composition and visual mood
- Category shortcut style
- Map preview style
- Route card style
- Feature card style
- Footer link to mobile preview
- Separation between public homepage and mobile prototype preview
- /mobile-preview as a prototype-only route

### Still Temporary

The following still looks or behaves like prototype implementation:

- Route card data is hardcoded inside frontend/app/page.tsx.
- Category data is hardcoded inside frontend/app/page.tsx and duplicated in mobile preview.
- Map pins are static CSS classes rather than data-driven coordinates.
- Map preview is decorative and not connected to real map data.
- Buttons and calls to action do not connect to real flows yet.
- Route cards do not link to /routes/[slug] because dynamic route pages do not exist yet.
- Mobile preview duplicates route/category mock data instead of using shared data.
- Shared CSS is stored as a TypeScript string in roava-styles.ts, which is acceptable for the current prototype but not ideal long-term.
- Legacy components and frontend/lib/routes.ts remain in the repository but are not clearly connected to the active page structure.

## 3. Hardcoded Data Audit

### Route Cards

Current location:

- frontend/app/page.tsx
- frontend/app/mobile-preview/page.tsx
- frontend/lib/routes.ts also contains route-like data but is not used by the current root page.

Current hardcoded fields:

- title
- meta string combining duration and distance
- rating
- image URL

Risks:

- No slug field yet.
- Duration and distance are stored as display strings instead of structured values.
- Rating source is undefined.
- Same route concepts are duplicated across page-level mock arrays and frontend/lib/routes.ts.
- Future route detail pages will need reusable route contracts rather than card-only data.

### Place Cards

Current location:

- frontend/lib/routes.ts contains a places array.
- /mobile-preview visually shows place-like cards by reusing route data rather than true place data.
- The current homepage does not render a true place card list.

Current hardcoded fields in frontend/lib/routes.ts:

- name
- province
- category
- status
- verifiedAt
- travelTime
- image

Risks:

- No slug field.
- No provinceId.
- No DataVerification object matching docs/data-contracts.md.
- No latitude or longitude.
- Current place data is not used by active app pages.

### Map Mock Data

Current location:

- frontend/app/page.tsx
- frontend/app/roava-styles.ts

Current hardcoded map content:

- sidebar items
- filter labels
- map pin class names m1 through m8
- pin numbers
- decorative CSS gradient map surface

Risks:

- Pins are layout classes, not data.
- Filters are text-only and not wired to data.
- No province, place, or route relationship exists yet.
- Future map behavior will need data-driven markers and filter state.

### Category Shortcuts

Current location:

- frontend/app/page.tsx
- frontend/app/mobile-preview/page.tsx
- frontend/components/sections/hero.tsx contains another category list in legacy UI.

Current hardcoded fields:

- icon component
- Thai label
- English sublabel on homepage

Risks:

- Categories are duplicated.
- Category values do not yet align with PlaceCategory enum values in docs/data-contracts.md.
- Icons are UI concerns, but category identifiers should come from shared data or config.

### Mobile Preview Data

Current location:

- frontend/app/mobile-preview/page.tsx

Current hardcoded content:

- categories
- route cards
- stop list: เชียงใหม่, ปาย, ปางอุ๋ง, แม่ฮ่องสอน
- route distance and duration summary
- bottom nav labels

Risks:

- Duplicates route/category data from homepage.
- The route planner mockup is not connected to a Route or RouteStop contract.
- Mobile preview could drift from actual product data if it is not switched to shared mock data later.

## 4. Refactor Recommendations

### Move Into /data

Recommended for Sprint 03.1:

- frontend/data/routes.ts
  - Published route mock data
  - Route stops
  - Route days
  - Route verification data
  - Slugs for /routes/[slug]

- frontend/data/places.ts
  - Place mock data
  - Province references
  - Categories
  - Verification data
  - Slugs for /places/[slug]

Optional later data files:

- frontend/data/provinces.ts
- frontend/data/categories.ts
- frontend/data/ready-to-go.ts

### Move Into /types

Recommended for Sprint 03.1:

- frontend/types/route.ts
  - Route
  - RouteStop
  - RouteDay
  - ReadyToGoItem

- frontend/types/place.ts
  - Place
  - PlaceCategory
  - Province reference fields
  - DataVerification if not placed in a shared type file

Optional later type files:

- frontend/types/user.ts
- frontend/types/favorite.ts
- frontend/types/report.ts
- frontend/types/shared.ts

### Become Reusable Components

Recommended reusable components after data extraction:

- Logo
- PublicHeader
- PublicFooter
- HeroSection
- CategoryShortcutDock
- MapPreview
- RouteCard
- RouteCardList
- FeatureCard
- FeatureGrid
- MobilePreviewHome
- MobilePreviewPlanner
- MiniRouteCard

Component refactor should happen after mock data and types exist, so components can be designed around stable props rather than current hardcoded arrays.

### Remain Untouched For Now

The following should remain unchanged until Sprint 03.1 is explicitly started:

- Approved homepage visual style
- /mobile-preview visual style
- Color palette
- Typography direction
- Border radius and spacing language
- Current route separation between / and /mobile-preview
- Dependencies and package setup
- Supabase connection state
- Existing public homepage content structure

## 5. Required Structure For Next Sprint

Sprint 03.1 should introduce the following structure without changing the approved visual direction:

~~~text
frontend/
├── app/
│   ├── routes/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── mobile-preview/
│   │   └── page.tsx
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── roava-styles.ts
├── data/
│   ├── routes.ts
│   └── places.ts
├── types/
│   ├── route.ts
│   └── place.ts
└── components/
    ├── layout/
    ├── sections/
    └── ui/
~~~

### /data/routes.ts

Should export route mock data that follows docs/data-contracts.md:

- Route records
- RouteStop records
- RouteDay records
- slugs
- verification data
- ordered references to places or custom stops

### /data/places.ts

Should export place mock data that follows docs/data-contracts.md:

- Place records
- category values
- province references
- location fields
- verification data
- slugs

### /types/route.ts

Should define reusable frontend TypeScript types for:

- Route
- RouteStop
- RouteDay
- ReadyToGoItem

### /types/place.ts

Should define reusable frontend TypeScript types for:

- Place
- PlaceCategory
- Province if not placed elsewhere
- DataVerification if not placed in a shared type file

### /app/routes/page.tsx

Should become the route listing page.

Responsibilities:

- Read mock route data from /data/routes.ts
- Render list/grid of routes
- Link each route to /routes/[slug]
- Preserve current route card visual language

### /app/routes/[slug]/page.tsx

Should become the route detail page.

Responsibilities:

- Resolve route by slug from /data/routes.ts
- Render route overview
- Render ordered stops and days
- Render route readiness information
- Prepare Google Maps export placeholder
- Handle missing slug with an appropriate not-found state

## 6. Risks

### UI Coupling Risk

Current homepage, mobile preview, data, and small components are coupled inside page files. This makes it fast to prototype but harder to scale into dynamic routes and place detail pages.

Mitigation:

- Extract mock data first.
- Then extract reusable components around stable prop types.

### Hardcoded Content Risk

Route, category, map, and mobile preview content are hardcoded in multiple places.

Mitigation:

- Create /data/routes.ts and /data/places.ts.
- Make homepage and mobile preview consume shared mock data.
- Avoid adding new hardcoded domain data inside components.

### Route Detail Scalability Risk

Current route cards only include display fields. Dynamic detail pages need structured stops, days, verification, and slugs.

Mitigation:

- Introduce route contracts before building /routes/[slug].
- Keep routes and places separate.
- Use ordered references from routes to places or custom stops.

### Styling Risks

Current shared styling is stored in frontend/app/roava-styles.ts as an injected CSS string. This is stable enough for the current prototype but may become harder to maintain as components grow.

Mitigation:

- Do not change visual style yet.
- After data and route structure are stable, decide whether to keep the injected CSS, move to CSS modules, or consolidate styles into globals.css.

### Legacy File Risk

Legacy components and frontend/lib/routes.ts remain in the repository. They may confuse future implementation if engineers assume they are active.

Mitigation:

- During Sprint 03.1, either reuse these files intentionally or mark/remove them in a cleanup task.
- Do not import legacy hardcoded data into new route pages without aligning it to the data contracts.

## 7. Next Recommended Implementation Sprint

Sprint 03.1 — Mock Data Foundation + Dynamic Routes

Sprint 03.1 should:

- Create frontend/types/route.ts
- Create frontend/types/place.ts
- Create frontend/data/routes.ts
- Create frontend/data/places.ts
- Refactor homepage route cards to consume shared mock route data
- Refactor mobile preview to consume shared mock route data where appropriate
- Create /routes listing page
- Create /routes/[slug] dynamic detail page

Sprint 03.1 should not:

- Connect Supabase
- Add authentication
- Build planner persistence
- Add favorites or saved routes
- Build admin tooling
- Change the approved visual direction

## Confirmation

No frontend application code or UI was changed for this audit. This document is the only intended output of Sprint 03.0.

Recommended commit message:

~~~text
docs: add frontend readiness audit
~~~
