import type { Route } from "@/types/route";

export const westRoutes: Route[] = [
  {
    "id": "route-kanchanaburi-sangkhla-buri",
    "slug": "kanchanaburi-sangkhla-buri",
    "sortOrder": 6,
    "title": "กาญจนบุรี - สังขละบุรี",
    "subtitle": "เขื่อน น้ำตก เส้นทางป่า และเมืองชายแดนปลายทาง",
    "provinceIds": [
      "province-kanchanaburi"
    ],
    "region": "ภาคตะวันตก",
    "tags": [
      "forest",
      "waterfall",
      "long-ride"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางตะวันตกที่ไกลขึ้นแต่คุ้มกับวิวเขื่อน น้ำตก และบรรยากาศสังขละบุรี",
    "durationDays": 3,
    "durationNights": 2,
    "estimatedDistanceKm": 395,
    "estimatedDurationMinutes": 610,
    "editorialRating": 4.8,
    "communityReviewCount": 81,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ตัวเมืองสู่เขื่อน",
        "stopIds": [
          "stop-kan-erawan",
          "stop-kan-srinakarin"
        ],
        "estimatedDistanceKm": 145,
        "estimatedDurationMinutes": 240
      },
      {
        "dayNumber": 2,
        "title": "ขึ้นสู่ชายแดน",
        "stopIds": [
          "stop-kan-pilok",
          "stop-kan-sangkhla"
        ],
        "estimatedDistanceKm": 170,
        "estimatedDurationMinutes": 270
      },
      {
        "dayNumber": 3,
        "title": "เช้าสังขละบุรี",
        "stopIds": [
          "stop-kan-sangkhla-repeat"
        ],
        "estimatedDistanceKm": 80,
        "estimatedDurationMinutes": 100
      }
    ],
    "stops": [
      {
        "id": "stop-kan-erawan",
        "placeId": "place-erawan-waterfall",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-kan-srinakarin",
        "placeId": "place-srinakarin-dam",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "14:00"
      },
      {
        "id": "stop-kan-pilok",
        "placeId": "place-pilok-village",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "11:00"
      },
      {
        "id": "stop-kan-sangkhla",
        "placeId": "place-sangkhla-buri-bridge",
        "order": 4,
        "dayNumber": 2,
        "estimatedArrivalTime": "17:00"
      },
      {
        "id": "stop-kan-sangkhla-repeat",
        "placeId": "place-sangkhla-buri-bridge",
        "order": 5,
        "dayNumber": 3,
        "estimatedArrivalTime": "07:00"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-kan-fuel",
        "routeId": "route-kanchanaburi-sangkhla-buri",
        "label": "เติมน้ำมันก่อนออกช่วงไกล",
        "status": "check",
        "priority": "high"
      },
      {
        "id": "rtg-kan-rain",
        "routeId": "route-kanchanaburi-sangkhla-buri",
        "label": "ตรวจฝนและถนนลื่น",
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
