# Roava Product Brief

Version: 0.1
Sprint: 02.5 Product Alignment Reset
Status: Source of truth
Last updated: 2 July 2026

## Product Name And Pronunciation

Product name: Roava

Pronunciation: roh-vah / โร-วา

Roava combines the feeling of roaming, routes, and road adventure. The name should feel friendly, mobile, and useful for travelers who want to plan a road trip without turning planning into a second job.

## Product Positioning

Roava is a Road Trip Community Platform for travelers in Thailand.

The first audience is motorcycle road-trip travelers because they have strong route-planning needs, care about road conditions, fuel, stops, weather, and place freshness, and often share knowledge with other riders. The product architecture must stay extensible to car travelers, campers, and general road-trip users.

Roava sits between inspiration, route planning, and community-verified travel information. It helps users discover where to go, understand what matters for a road trip, customize a route, and open the final route in Google Maps.

## Core Problem

Road-trip planning in Thailand is fragmented. Travelers often switch between Google Maps, Facebook pages, TikTok, blogs, review sites, weather checks, and local advice just to answer basic questions:

- Is this place still open?
- Is the route practical for a motorcycle trip?
- What stops should be grouped together?
- Which places are worth adding to the route?
- What should I check before leaving?
- How do I turn inspiration into an actual route?

This creates planning fatigue and makes spontaneous trips harder than they should be.

## Target Users

Initial primary users:

- Motorcycle road-trip travelers in Thailand
- Weekend riders who want ready-to-use route ideas
- Travelers who care about scenic roads, cafes, viewpoints, camping spots, fuel stops, and safe pacing
- Users who want to save places and export the final route to Google Maps

Secondary users for later expansion:

- Car road-trip travelers
- Campers
- Groups planning multi-stop trips
- Local contributors who report changed information
- Admins or editors managing route and place data

## Product Promise

Roava reduces the difficulty of road-trip planning so users only need to pack and go.

This promise means Roava should reduce planning friction, not replace the traveler's judgment. The product should help travelers discover, compare, save, prepare, and export.

## Product Principles

1. Road-trip first
   Every feature should support the reality of multi-stop travel, not generic travel browsing.

2. Trust before quantity
   A small amount of recent, useful, verified information is better than a large directory of stale places.

3. Inspiration must become action
   Users should be able to move from a beautiful route idea to a practical route plan.

4. Google Maps remains the navigation layer
   Roava helps plan and prepare. Google Maps handles turn-by-turn navigation.

5. Community information should be structured
   Reports and corrections should flow into reviewable data, not unmanaged comments.

6. Extensible data before advanced automation
   Mock data, admin data, and future Supabase data should follow the same contracts.

7. Mobile matters, but the public web must stand alone
   The desktop public homepage should be a real landing experience. Mobile previews and mobile product work should be separated when needed.

## What Roava Is

Roava is:

- A road-trip planning platform
- A route discovery product
- A place discovery product for road-trip contexts
- A community information layer
- A saved-route and favorites product
- A readiness checklist for travelers
- A future data-backed product that can move from mock data to Supabase

## What Roava Is Not

Roava is not:

- A generic travel review website
- A replacement for Google Maps navigation
- A hotel or flight booking platform
- An AI-only trip generator
- A social network first
- A full travel agency product
- A scraping-only information product

## Initial Market Focus

The initial market focus is Thailand road trips for motorcycle travelers.

The early content strategy should focus on routes, provinces, and places that are especially relevant to riders:

- Scenic roads
- Viewpoints
- Cafes
- Camping spots
- Fuel stops
- Road-trip-friendly communities
- Places with high freshness risk, such as seasonal or social-media-driven destinations

## Long-Term Extensibility

Roava should be designed so the same product foundation can later support:

- Car travelers
- Camper and overlanding trips
- Group trip planning
- Vehicle-specific recommendations
- More advanced fuel cost estimation
- Community editing
- Business claim workflows
- AI-assisted planning
- Accommodation integrations
- Travel passport or achievement systems

The data model must keep routes and places separate. Routes should contain ordered references to route stops or places, while places remain reusable public entities.
