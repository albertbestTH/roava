import type { Route } from "@/types/route";

export const northeastRoutes: Route[] = [
  {
    "id": "route-loei-phu-ruea-chiang-khan",
    "slug": "loei-phu-ruea-chiang-khan",
    "sortOrder": 5,
    "title": "เลย - ภูเรือ - เชียงคาน",
    "subtitle": "ภูเขาอากาศเย็น เมืองริมโขง และจุดพักชิลปลายทาง",
    "provinceIds": [
      "province-loei"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "mekong",
      "mountain",
      "slow-travel"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "ทริปอีสานเหนือที่รวมภูเรือและเชียงคานในจังหวะไม่เร่ง เหมาะกับปลายฝนถึงหน้าหนาว",
    "durationDays": 3,
    "durationNights": 2,
    "estimatedDistanceKm": 240,
    "estimatedDurationMinutes": 390,
    "editorialRating": 4.7,
    "communityReviewCount": 72,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เลยสู่ภูเรือ",
        "stopIds": [
          "stop-loei-phu-ruea"
        ],
        "estimatedDistanceKm": 85,
        "estimatedDurationMinutes": 150
      },
      {
        "dayNumber": 2,
        "title": "ภูเรือสู่เชียงคาน",
        "stopIds": [
          "stop-loei-chiang-khan",
          "stop-loei-skywalk"
        ],
        "estimatedDistanceKm": 95,
        "estimatedDurationMinutes": 150
      },
      {
        "dayNumber": 3,
        "title": "ริมโขงเช้า",
        "stopIds": [
          "stop-loei-walking-street-repeat"
        ],
        "estimatedDistanceKm": 60,
        "estimatedDurationMinutes": 90
      }
    ],
    "stops": [
      {
        "id": "stop-loei-phu-ruea",
        "placeId": "place-phu-ruea",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-loei-chiang-khan",
        "placeId": "place-chiang-khan-walking-street",
        "order": 2,
        "dayNumber": 2,
        "estimatedArrivalTime": "15:00"
      },
      {
        "id": "stop-loei-skywalk",
        "placeId": "place-skywalk-chiang-khan",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "16:30"
      },
      {
        "id": "stop-loei-walking-street-repeat",
        "placeId": "place-chiang-khan-walking-street",
        "order": 4,
        "dayNumber": 3,
        "estimatedArrivalTime": "08:30"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-loei-weather",
        "routeId": "route-loei-phu-ruea-chiang-khan",
        "label": "ตรวจอุณหภูมิภูเรือ",
        "status": "check",
        "priority": "medium"
      },
      {
        "id": "rtg-loei-stay",
        "routeId": "route-loei-phu-ruea-chiang-khan",
        "label": "จองที่พักเชียงคานล่วงหน้า",
        "status": "check",
        "priority": "high"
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
