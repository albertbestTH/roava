# Frontend Component Architecture

Sprint: 03.1.5 Frontend Component Architecture
Status: Implemented as a refactor-only sprint
Last updated: 2 July 2026

## Scope

This sprint splits the approved Roava homepage and mobile preview into maintainable components without changing the approved UI, user-visible content, routes, styling approach, dependencies, Supabase state, or application behavior.

No /routes or /routes/[slug] pages were introduced in this sprint.

## Final Component Structure

Active component folders used by the current UI:

- frontend/components/layout/
  - roava-logo.tsx
  - site-header.tsx
  - site-footer.tsx
- frontend/components/home/
  - hero-section.tsx
  - category-dock.tsx
  - map-preview-section.tsx
  - featured-routes-panel.tsx
  - map-marker.tsx
  - prototype-overview-section.tsx
- frontend/components/mobile/
  - mobile-home-preview.tsx
  - mobile-header.tsx
  - mobile-category-shortcuts.tsx
  - mobile-featured-routes.tsx
  - mobile-popular-places.tsx
  - mobile-bottom-navigation.tsx
  - mobile-planner-preview.tsx
  - mobile-types.ts
- frontend/components/route/
  - route-card.tsx
  - mini-route-card.tsx
  - route-format.ts
- frontend/components/category/
  - category-icon.tsx
  - category-shortcut.tsx
- frontend/components/ui/
  - section-heading.tsx

Existing legacy components/sections/*, components/layout/header.tsx, components/layout/footer.tsx, and frontend/lib/routes.ts were left untouched because they are not imported by the approved homepage or mobile preview. Removing or rewriting them should be a separate cleanup decision.

## Component Responsibilities

layout components own the public shell pieces shared by the real homepage:

- RoavaLogo renders the existing logo markup and class names.
- SiteHeader renders the current header, search button, auth buttons, and mobile preview link.
- DesktopNavigation keeps header navigation labels and links in one place.
- SiteFooter renders the current footer copy and links.

home components own the public landing page sections:

- HeroSection renders the approved hero and receives category shortcut props.
- CategoryDock renders the hero shortcut dock.
- MapPreviewSection renders the interactive map preview shell and composes map markers plus the route panel.
- FeaturedRoutesPanel renders the current route card list inside the map section.
- MapMarker renders the numbered decorative map markers.
- PrototypeOverviewSection renders the current feature card section.

mobile components own the prototype-only /mobile-preview route:

- MobileHomePreview composes the first phone mockup.
- MobileHeader, MobileCategoryShortcuts, MobileFeaturedRoutes, MobilePopularPlaces, and MobileBottomNavigation represent sections already present in the mockup.
- MobilePlannerPreview renders the second phone planning mockup.

route and category components own reusable domain presentation behavior:

- RouteCard renders the desktop route card presentation.
- MiniRouteCard renders the compact mobile card presentation.
- route-format.ts centralizes route metadata formatting used by both route card variants.
- category-icon.tsx maps category icon keys to Lucide icons.
- CategoryShortcut renders the desktop shortcut item used by the category dock.

ui components are kept small and generic:

- SectionHeading renders the current section heading structure where it is already used.

## Data Flow

The intended data direction is preserved:

~~~text
frontend/data/*
  -> frontend/lib/mock-db.ts
  -> app page composition files
  -> section components
  -> typed presentation components
~~~

Page files still retrieve domain data through mock-db functions. Presentation components do not import raw datasets and do not call mock-db directly.

## Page Boundaries

frontend/app/page.tsx now composes the public homepage. It retrieves route, place, and category data, prepares display props such as category shortcuts and filter labels, and passes those props into sections.

frontend/app/mobile-preview/page.tsx now composes the prototype preview route. It retrieves category and route data through mock-db, prepares mobile category props, and passes current planner preview copy into the mobile planner component.

Neither page creates product routes or implements Dynamic Routes.

## Section Boundaries

Section components may contain product copy and layout composition for the approved screen they represent. They should not import raw domain data arrays. If a future section needs route or place data, it should receive typed props from a page or a data-aware section container.

## Presentation Component Rules

Future Route and Place components should follow these rules:

- Receive typed props from frontend/types.
- Avoid importing frontend/data/* directly.
- Avoid calling mock-db from low-level presentation components.
- Keep desktop and mobile variants separate when their markup or sizing is meaningfully different.
- Share small helpers only when they preserve clarity, such as route formatting or icon lookup.
- Do not add many boolean props to make one component handle unrelated layouts.

A true PlaceCard was not created in this sprint because the current approved UI does not render a real place card. The mobile preview still visually labels a section as popular places, but it reuses the existing compact route card mockup from the approved design.

## Styling Ownership

The approved styling approach remains unchanged:

- frontend/app/roava-styles.ts still owns the current Roava visual system.
- Existing class names were preserved.
- No Tailwind conversion, CSS module migration, or palette change was introduced.
- Components rely on the same global class names that were already rendered by the page files.

Any future styling migration should be handled as a dedicated sprint after Dynamic Routes are stable.

## Sharing Decisions

Shared intentionally:

- RoavaLogo is shared by homepage header, footer, and mobile preview header.
- route-format.ts is shared by desktop and mobile route card variants.
- category-icon.tsx is shared by desktop category dock and mobile category shortcuts.

Kept separate intentionally:

- RouteCard and MiniRouteCard stay separate because desktop and mobile cards use different class names and layout constraints.
- CategoryShortcut and MobileCategoryShortcuts stay separate because desktop shortcuts show Thai and English labels, while mobile shortcuts show a compact Thai-only label.
- SiteHeader and MobileHeader stay separate because the public header and phone mockup header are different UI contexts.
- MobilePlannerPreview remains mobile-specific because it is a prototype mockup, not the production planner.

## Preparing For Dynamic Routes

This structure prepares the next sprint by giving /routes and /routes/[slug] reusable building blocks without creating those routes yet:

- Route cards already accept the reusable Route type.
- Route metadata formatting is centralized.
- Page-level data access remains behind mock-db, so Supabase can replace mock arrays later.
- Home and mobile components no longer own route/category datasets.

## Deliberate Non-Abstractions

The feature overview copy remains inside PrototypeOverviewSection because it is static landing-page copy rather than reusable domain data.

The map preview remains a decorative mock map. MapMarker only wraps the existing numbered markers and does not introduce real map coordinates or map provider behavior.

The planner preview stop labels remain page-provided prototype copy until the planner sprint defines the real planner data flow.
