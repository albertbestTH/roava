# Roava MVP Scope

Version: 0.1
Sprint: 02.5 Product Alignment Reset
Status: Source of truth
Last updated: 2 July 2026

## MVP Goal

The MVP should prove that travelers want to discover road-trip inspiration, inspect useful route and place information, customize a trip, check readiness, and export the route to Google Maps.

The MVP should not attempt to become a complete travel ecosystem.

## Must Have

### Public Homepage

A public landing page that explains Roava, shows route inspiration, category shortcuts, an interactive map preview, and a link to mobile preview when needed.

### Route Listing

A browsable list of road-trip routes. Users can scan route names, duration, distance, region or province, rating or quality signal, and key stops.

### Dynamic Route Detail

A public route detail page powered by reusable route data. It should show route overview, ordered stops, days, map preview, readiness notes, and Google Maps export entry point.

### Province Discovery

Province-level discovery that helps users start from a province and browse relevant routes and places.

### Place Listing

A browsable list of places with filters for category, province, tags, and readiness-relevant attributes.

### Dynamic Place Detail

A public place detail page powered by reusable place data. It should show category, location, status, last verification, useful road-trip notes, and add-to-route action.

### Basic Route Planner

A planner that lets users collect places or stops into a route draft.

### Add And Remove Places From A Route

Users can add places to the current route draft and remove them before export.

### Reorder Route Stops

Users can change stop order so a route becomes practical for real travel.

### Ready-To-Go Checklist

A checklist that shows trip readiness items such as fuel, opening status, weather, time, distance, and verification freshness.

### Google Maps Export

A route export or open-in-Google-Maps action. Roava does not replace Google Maps navigation.

### Login

Basic authentication for saving favorites and routes.

### Favorites

Users can save places or routes for later.

### Saved Routes

Users can persist route drafts or finished routes.

### Last Verified Information

Places and route-relevant data must show verification status and last-verified timestamp.

### Report Incorrect Information

Users can submit structured reports when place or route information is wrong.

### Simple Admin Data Management

Admins can manage basic route, place, province, category, verification, and report data.

## Later

- AI trip planner
- AI Facebook status checking
- Live confidence score
- Business claim system
- Full community editing
- Reviews and rating system
- Notifications
- Achievements
- Travel passport
- Vehicle garage
- Advanced fuel cost calculation
- Accommodation and booking integrations

## Explicit MVP Out Of Scope

The following are out of scope for the MVP:

- Turn-by-turn navigation
- Booking hotels, flights, buses, trains, or tours
- Payment or checkout
- Full social feed
- Full review platform
- Public business owner dashboard
- Automatic social media scraping
- Production AI recommendations
- Real-time traffic intelligence
- Full weather integration
- Multi-user collaborative planning
- Vehicle garage and maintenance records
- Travel passport or gamified achievements
- Push notifications
- Complex fuel pricing engine
- Any Supabase implementation before the data contracts are approved

## Scope Guardrails

- Do not implement a feature unless it maps to the core journey.
- Mock data is allowed, but it must follow the future data contracts.
- UI should be replaceable from mock data to Supabase without rewriting page structure.
- Routes and places must remain separate entities.
- Route export should hand off to Google Maps instead of duplicating navigation.
