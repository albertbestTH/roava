import type { Route } from "@/types/route";

export const eastRoutes: Route[] = [
  {
    "id": "route-chanthaburi-khung-wiman-noen-nangphaya",
    "slug": "chanthaburi-khung-wiman-noen-nangphaya",
    "sortOrder": 7,
    "title": "จันทบุรี - คุ้งวิมาน - เนินนางพญา",
    "subtitle": "ถนนเลียบทะเล จุดชมวิวโค้งสวย และชุมชนริมน้ำ",
    "provinceIds": [
      "province-chanthaburi"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "coastal-road",
      "photo-spot",
      "weekend"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "ทริปชายฝั่งตะวันออกที่ไปง่าย เหมาะกับการถ่ายรูปและพักเมืองจันทบุรี",
    "durationDays": 2,
    "durationNights": 1,
    "estimatedDistanceKm": 190,
    "estimatedDurationMinutes": 280,
    "editorialRating": 4.6,
    "communityReviewCount": 64,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เมืองจันทบุรีสู่คุ้งวิมาน",
        "stopIds": [
          "stop-chan-riverside",
          "stop-chan-khung-wiman"
        ],
        "estimatedDistanceKm": 90,
        "estimatedDurationMinutes": 130
      },
      {
        "dayNumber": 2,
        "title": "เนินนางพญา",
        "stopIds": [
          "stop-chan-noen-nangphaya"
        ],
        "estimatedDistanceKm": 100,
        "estimatedDurationMinutes": 150
      }
    ],
    "stops": [
      {
        "id": "stop-chan-riverside",
        "placeId": "place-chanthaburi-riverside-community",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-chan-khung-wiman",
        "placeId": "place-khung-wiman-beach",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "15:00"
      },
      {
        "id": "stop-chan-noen-nangphaya",
        "placeId": "place-noen-nangphaya-viewpoint",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "08:30"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-chan-sunset",
        "routeId": "route-chanthaburi-khung-wiman-noen-nangphaya",
        "label": "วางเวลาช่วงเย็นที่เนินนางพญา",
        "status": "check",
        "priority": "medium"
      },
      {
        "id": "rtg-chan-parking",
        "routeId": "route-chanthaburi-khung-wiman-noen-nangphaya",
        "label": "ระวังจุดจอดริมถนนเลียบทะเล",
        "status": "warning",
        "priority": "medium"
      }
    ],
    "verification": {
      "status": "verified",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava seed data",
      "sourceLabel": "Mock editorial data"
    },
    "isPublished": true
  }
];
