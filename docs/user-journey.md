# Roava User Journey

Version: 0.1
Sprint: 02.5 Product Alignment Reset
Status: Source of truth
Last updated: 2 July 2026

## Core Journey

Discover inspiration -> Select a route, province, or place -> Review useful road-trip information -> Customize the trip -> Check trip readiness -> Export or open the route in Google Maps -> Return to report or update community information

## Route Discovery Flow

Path:

Home -> Route listing -> Route detail -> Customize route -> Ready to Go -> Google Maps export

### User Goal

Find a route worth riding, understand whether it fits the trip, customize it, and open it in Google Maps.

### Entry Point

- Homepage route inspiration
- Interactive map preview
- Route listing
- Saved route link
- Shared route link in later versions

### Main Actions

1. User scans route inspiration or route listing.
2. User opens a route detail page.
3. User reviews duration, distance, route stops, tags, verification status, and travel notes.
4. User customizes the route by adding, removing, or reordering stops.
5. User checks Ready-to-Go items.
6. User exports or opens the route in Google Maps.

### Expected Result

The user has a route that is practical enough to follow and a clear handoff to Google Maps for navigation.

### Empty States

- No routes found for selected filters: show suggested provinces, categories, or popular routes.
- Route has no stops: show a placeholder explaining that the route is being prepared.
- No saved routes: invite the user to explore route listing.

### Error States

- Google Maps export fails: show manual fallback with stop list and map search links.
- Route data is incomplete: show missing fields and avoid claiming readiness.
- Verification is stale: show warning and encourage checking before departure.

## Place Discovery Flow

Path:

Home or Map -> Province -> Place listing -> Place detail -> Add to route

### User Goal

Find places that are useful for a road trip and add them to a route draft.

### Entry Point

- Homepage category shortcuts
- Interactive map
- Province page
- Place listing
- Search result

### Main Actions

1. User selects a province, category, or map region.
2. User browses place listing.
3. User filters by category, tag, province, or status.
4. User opens a place detail page.
5. User reviews status, last verified timestamp, location, category, notes, and road-trip usefulness.
6. User adds the place to a route draft.

### Expected Result

The user has found a place and added it to a route draft or saved it for later.

### Empty States

- No places in a province: show nearby provinces or route inspiration.
- No places for a category: suggest broader filters.
- Place has no verification data: show status as unknown and ask users to verify before visiting.

### Error States

- Place detail cannot load: show retry and return to listing.
- Place location is missing: hide map export for that place and show report action.
- Add-to-route fails: keep the current draft state and show a clear retry action.

## Community Correction Flow

Path:

Place or route detail -> Report incorrect information -> Submit correction -> Admin review

### User Goal

Help correct stale or inaccurate road-trip information.

### Entry Point

- Place detail report link
- Route detail report link
- Ready-to-Go warning
- Admin request for validation in later versions

### Main Actions

1. User identifies incorrect information.
2. User opens the report form.
3. User selects report type such as closed, wrong hours, wrong location, bad contact, unsafe route note, duplicate, or other.
4. User submits correction details and optional source.
5. Admin reviews the report.
6. Admin updates data or rejects the report with reason.

### Expected Result

The report enters an admin review queue and can improve the shared data after approval.

### Empty States

- No existing reports: show that no community correction has been submitted yet.
- User is not logged in: allow lightweight report if approved later, or ask for login depending on policy.
- Report form has no category selected: prompt user to choose report type.

### Error States

- Report submission fails: keep typed content and show retry.
- Duplicate report detected: show existing report state.
- Admin cannot verify report: keep existing public data and mark the report as unresolved.

## Journey Rules

- Route and place data should be reusable across listing, detail, planner, saved routes, and admin.
- Users should not need to understand database structure.
- Every public detail page should have a slug.
- Verification status should be visible whenever it affects travel decisions.
