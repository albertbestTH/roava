# Roava Information Architecture

Version: 0.1
Sprint: 02.5 Product Alignment Reset
Status: Source of truth
Last updated: 2 July 2026

## Purpose

This document defines the proposed MVP routes and page responsibilities. These routes are product architecture only. Do not create these application pages in Sprint 02.5.

## Proposed MVP Routes

### /

Public homepage.

Responsibilities:

- Explain Roava positioning
- Show hero and core promise
- Show category shortcuts
- Show route inspiration
- Show interactive map preview
- Link to route, map, and mobile preview experiences
- Establish visual direction

### /routes

Route listing page.

Responsibilities:

- Show all published routes
- Support filters by province, region, duration, distance, category, or tags
- Link to route detail pages
- Use reusable route data

### /routes/[slug]

Dynamic route detail page.

Responsibilities:

- Show one public route by slug
- Show route overview, distance, duration, days, stops, readiness notes, and verification status
- Allow adding route to planner
- Allow saving route
- Provide Google Maps export entry point

### /provinces

Province discovery index.

Responsibilities:

- Show supported provinces
- Help users start discovery by geography
- Highlight provinces with active routes and places

### /provinces/[slug]

Dynamic province detail page.

Responsibilities:

- Show one province by slug
- Show routes and places in that province
- Support category filters and search
- Link to route and place details

### /places

Place listing page.

Responsibilities:

- Show places across supported provinces
- Support category, province, tag, and status filters
- Link to place detail pages
- Use reusable place data

### /places/[slug]

Dynamic place detail page.

Responsibilities:

- Show one public place by slug
- Show category, location, status, last verified timestamp, notes, and route relevance
- Allow adding place to planner
- Allow saving to favorites
- Allow reporting incorrect information

### /planner

Route planner page.

Responsibilities:

- Show current route draft
- Add or remove route stops
- Reorder route stops
- Show basic readiness checks
- Prepare Google Maps export

### /saved

Saved routes page.

Responsibilities:

- Show logged-in user's saved route drafts and finished routes
- Allow reopening a saved route in planner

### /favorites

Favorites page.

Responsibilities:

- Show user's favorite places and routes
- Allow quick add to route draft

### /login

Authentication page.

Responsibilities:

- Provide login and signup entry point
- Unlock favorites, saved routes, reports, and profile

### /profile

User profile page.

Responsibilities:

- Show user account information
- Show user activity summary in later versions
- Link to saved routes, favorites, and reports

### /report

Information report page or shared report flow.

Responsibilities:

- Accept structured incorrect-information reports
- Capture report type, target entity, details, and optional source
- Submit report to admin review queue

### /admin

Simple admin data management area.

Responsibilities:

- Manage provinces, places, routes, categories, verification, and reports
- Review submitted corrections
- Keep MVP data quality high

## Route Ownership Rules

- Public discovery routes should be SEO-friendly where possible.
- Detail pages must use slugs.
- Admin IDs can use internal identifiers, but public pages should not expose database IDs as primary URLs.
- The mobile preview route can exist during prototype work, but it is not a core MVP product route.
