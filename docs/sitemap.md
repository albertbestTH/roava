> Superseded: Superseded by docs/information-architecture.md for proposed MVP routes.
>
> Do not use this document as the source of truth when it conflicts with the Sprint 02.5 documentation index in docs/README.md.

# Sitemap

> Version 0.1  
> Last Updated: 1 July 2026

```text
/
├── /provinces
│   └── /provinces/[province-slug]
│       ├── ?category=
│       ├── ?tag=
│       └── ?search=
├── /places
│   └── /places/[place-slug]
├── /search
├── /route
│   ├── /route/new
│   └── /route/[route-id]
├── /favorites
├── /login
├── /profile
├── /about
├── /privacy
├── /terms
└── /admin
    ├── /admin/places
    ├── /admin/places/new
    ├── /admin/places/[place-id]
    ├── /admin/provinces
    └── /admin/categories
```

## Public Pages

### `/`

- Hero
- Interactive Thailand Map
- Province Search
- Popular Provinces
- Featured Places
- CTA to create Route

### `/provinces/[province-slug]`

- Province Header
- Search
- Category Filters
- Tag Filters
- Place Cards
- Map / List Toggle

### `/places/[place-slug]`

- Place Information
- Status
- Last Verified
- Opening Hours
- Special Closures
- Contact and Maps
- Favorite
- Add to Route

### `/route/new`

- Selected Places
- Drag and Drop Ordering
- Remove Place
- Route Summary
- Google Maps Export

## Authenticated Pages

### `/favorites`

- Favorite Places
- Remove Favorite
- Add Favorite to Route

### `/profile`

- Basic Profile
- Saved Routes
- Favorites

## Admin Pages

Admin UI ใน MVP ควรเรียบง่ายและจำกัดสิทธิ์เฉพาะผู้ดูแล

หน้าหลัก:

- Place List
- Create Place
- Edit Place
- Update Status
- Update Opening Hours
- Update Last Verified
