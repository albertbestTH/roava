import type { Route } from "@/types/route";

export const centralRoutes: Route[] = [
  {
    "id": "route-khao-kho-phu-thap-boek",
    "slug": "khao-kho-phu-thap-boek",
    "sortOrder": 2,
    "title": "เขาค้อ - ภูทับเบิก",
    "subtitle": "ทริปภูเขาใกล้กรุงเทพฯ พร้อมทะเลหมอกและถนนชัน",
    "provinceIds": [
      "province-phetchabun"
    ],
    "region": "ภาคกลางตอนบน",
    "tags": [
      "fog",
      "mountain",
      "weekend"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางยอดนิยมสำหรับทริปสั้น เน้นวิวเขาค้อและถนนขึ้นภูทับเบิก",
    "durationDays": 2,
    "durationNights": 1,
    "estimatedDistanceKm": 180,
    "estimatedDurationMinutes": 300,
    "editorialRating": 4.7,
    "communityReviewCount": 96,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เขาค้อ",
        "stopIds": [
          "stop-phet-wat-pha-sorn-kaew",
          "stop-phet-khao-kho-viewpoint"
        ],
        "estimatedDistanceKm": 80,
        "estimatedDurationMinutes": 120
      },
      {
        "dayNumber": 2,
        "title": "ภูทับเบิก",
        "stopIds": [
          "stop-phet-phu-thap-boek",
          "stop-phet-camping"
        ],
        "estimatedDistanceKm": 100,
        "estimatedDurationMinutes": 180
      }
    ],
    "stops": [
      {
        "id": "stop-phet-wat-pha-sorn-kaew",
        "placeId": "place-wat-pha-sorn-kaew",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-phet-khao-kho-viewpoint",
        "placeId": "place-khao-kho-viewpoint",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "15:30"
      },
      {
        "id": "stop-phet-phu-thap-boek",
        "placeId": "place-phu-thap-boek",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "09:00"
      },
      {
        "id": "stop-phet-camping",
        "placeId": "place-tank-camp-khao-kho",
        "order": 4,
        "dayNumber": 2,
        "estimatedArrivalTime": "13:00"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-phet-brake",
        "routeId": "route-khao-kho-phu-thap-boek",
        "label": "ตรวจเบรกก่อนขึ้นภูทับเบิก",
        "status": "warning",
        "priority": "high"
      },
      {
        "id": "rtg-phet-fog",
        "routeId": "route-khao-kho-phu-thap-boek",
        "label": "ตรวจหมอกตอนเช้า",
        "status": "check",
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
  },
  {
    "id": "route-nakhon-nayok-khao-yai-prachin-buri",
    "slug": "nakhon-nayok-khao-yai-prachin-buri",
    "sortOrder": 8,
    "title": "นครนายก - เขาใหญ่ - ปราจีนบุรี",
    "subtitle": "เขื่อน น้ำตก ป่าเขาใหญ่ และทางลงเมืองรองฝั่งตะวันออก",
    "provinceIds": [
      "province-nakhon-nayok",
      "province-nakhon-ratchasima",
      "province-prachin-buri"
    ],
    "region": "ภาคกลาง / ภาคตะวันออก",
    "tags": [
      "forest",
      "national-park",
      "short-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางใกล้กรุงเทพฯ ที่เชื่อมนครนายก เขาใหญ่ และปราจีนบุรี เหมาะกับทริป 2 วัน",
    "durationDays": 2,
    "durationNights": 1,
    "estimatedDistanceKm": 250,
    "estimatedDurationMinutes": 390,
    "editorialRating": 4.7,
    "communityReviewCount": 91,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "นครนายกและเขาใหญ่",
        "stopIds": [
          "stop-ny-khun-dan",
          "stop-ny-nang-rong",
          "stop-korat-khao-yai"
        ],
        "estimatedDistanceKm": 140,
        "estimatedDurationMinutes": 240
      },
      {
        "dayNumber": 2,
        "title": "ลงปราจีนบุรี",
        "stopIds": [
          "stop-prachin-bamboo",
          "stop-korat-lam-takhong"
        ],
        "estimatedDistanceKm": 110,
        "estimatedDurationMinutes": 150
      }
    ],
    "stops": [
      {
        "id": "stop-ny-khun-dan",
        "placeId": "place-khun-dan-dam",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "09:00"
      },
      {
        "id": "stop-ny-nang-rong",
        "placeId": "place-nang-rong-waterfall",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "11:00"
      },
      {
        "id": "stop-korat-khao-yai",
        "placeId": "place-khao-yai-viewpoint",
        "order": 3,
        "dayNumber": 1,
        "estimatedArrivalTime": "15:00"
      },
      {
        "id": "stop-prachin-bamboo",
        "placeId": "place-prachin-buri-bamboo-garden",
        "order": 4,
        "dayNumber": 2,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-korat-lam-takhong",
        "placeId": "place-lam-takhong",
        "order": 5,
        "dayNumber": 2,
        "estimatedArrivalTime": "14:00"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-ky-park",
        "routeId": "route-nakhon-nayok-khao-yai-prachin-buri",
        "label": "ตรวจเวลาขึ้นอุทยานเขาใหญ่",
        "status": "check",
        "priority": "high"
      },
      {
        "id": "rtg-ky-rain",
        "routeId": "route-nakhon-nayok-khao-yai-prachin-buri",
        "label": "เช็กฝนในโซนน้ำตก",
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
