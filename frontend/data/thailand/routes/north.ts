import type { Route } from "@/types/route";

export const northRoutes: Route[] = [
  {
    "id": "route-chiang-mai-pai-mae-hong-son",
    "slug": "chiang-mai-pai-mae-hong-son",
    "sortOrder": 1,
    "title": "เชียงใหม่ - ปาย - แม่ฮ่องสอน",
    "subtitle": "เส้นทางภูเขาคลาสสิกสำหรับสายสองล้อ",
    "provinceIds": [
      "province-chiang-mai",
      "province-mae-hong-son"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "motorcycle",
      "mountain",
      "scenic-road"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางโค้งสวยจากเชียงใหม่สู่ปายและแม่ฮ่องสอน เหมาะกับทริป 3 วัน",
    "durationDays": 3,
    "durationNights": 2,
    "estimatedDistanceKm": 420,
    "estimatedDurationMinutes": 630,
    "editorialRating": 4.8,
    "communityReviewCount": 120,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เชียงใหม่สู่ปาย",
        "stopIds": [
          "stop-cm-tha-phae",
          "stop-cm-doi-suthep",
          "stop-cm-huai-nam-dang",
          "stop-mhs-pai"
        ],
        "estimatedDistanceKm": 150,
        "estimatedDurationMinutes": 240
      },
      {
        "dayNumber": 2,
        "title": "ปายสู่แม่ฮ่องสอน",
        "stopIds": [
          "stop-mhs-pai-canyon",
          "stop-mhs-ban-rak-thai",
          "stop-mhs-pang-ung"
        ],
        "estimatedDistanceKm": 170,
        "estimatedDurationMinutes": 270
      },
      {
        "dayNumber": 3,
        "title": "เก็บจุดแวะและกลับ",
        "stopIds": [
          "stop-mhs-walking-street"
        ],
        "estimatedDistanceKm": 100,
        "estimatedDurationMinutes": 120
      }
    ],
    "stops": [
      {
        "id": "stop-cm-tha-phae",
        "placeId": "place-tha-phae-gate",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "08:00"
      },
      {
        "id": "stop-cm-doi-suthep",
        "placeId": "place-doi-suthep",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "09:30"
      },
      {
        "id": "stop-cm-huai-nam-dang",
        "placeId": "place-huai-nam-dang",
        "order": 3,
        "dayNumber": 1,
        "estimatedArrivalTime": "13:30"
      },
      {
        "id": "stop-mhs-pai",
        "placeId": "place-pai-walking-street",
        "order": 4,
        "dayNumber": 1,
        "estimatedArrivalTime": "17:00"
      },
      {
        "id": "stop-mhs-pai-canyon",
        "placeId": "place-pai-canyon",
        "order": 5,
        "dayNumber": 2,
        "estimatedArrivalTime": "09:00"
      },
      {
        "id": "stop-mhs-ban-rak-thai",
        "placeId": "place-ban-rak-thai",
        "order": 6,
        "dayNumber": 2,
        "estimatedArrivalTime": "14:00"
      },
      {
        "id": "stop-mhs-pang-ung",
        "placeId": "place-pang-ung",
        "order": 7,
        "dayNumber": 2,
        "estimatedArrivalTime": "16:00"
      },
      {
        "id": "stop-mhs-walking-street",
        "placeId": "place-pai-walking-street",
        "order": 8,
        "dayNumber": 3,
        "estimatedArrivalTime": "10:00"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-cm-fuel",
        "routeId": "route-chiang-mai-pai-mae-hong-son",
        "label": "เติมน้ำมันก่อนขึ้นเขา",
        "status": "check",
        "priority": "high"
      },
      {
        "id": "rtg-cm-weather",
        "routeId": "route-chiang-mai-pai-mae-hong-son",
        "label": "ตรวจฝนและหมอก",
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
    "id": "route-nan-bo-kluea-sapan",
    "slug": "nan-bo-kluea-sapan",
    "sortOrder": 3,
    "title": "น่าน - บ่อเกลือ - สะปัน",
    "subtitle": "ถนนสงบ หมู่บ้านกลางหุบเขา และเส้นทางสายวิว",
    "provinceIds": [
      "province-nan"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "motorcycle",
      "slow-travel",
      "mountain"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางน่านที่เน้นถนนสวยและจุดพักสงบ เหมาะกับทริป 3 วัน",
    "durationDays": 3,
    "durationNights": 2,
    "estimatedDistanceKm": 260,
    "estimatedDurationMinutes": 420,
    "editorialRating": 4.9,
    "communityReviewCount": 156,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ตัวเมืองน่าน",
        "stopIds": [
          "stop-nan-wat-phumin",
          "stop-nan-cafe"
        ],
        "estimatedDistanceKm": 40,
        "estimatedDurationMinutes": 90
      },
      {
        "dayNumber": 2,
        "title": "ถนนลอยฟ้าและบ่อเกลือ",
        "stopIds": [
          "stop-nan-road-1256",
          "stop-nan-bo-kluea"
        ],
        "estimatedDistanceKm": 130,
        "estimatedDurationMinutes": 240
      },
      {
        "dayNumber": 3,
        "title": "สะปัน",
        "stopIds": [
          "stop-nan-sapan"
        ],
        "estimatedDistanceKm": 90,
        "estimatedDurationMinutes": 90
      }
    ],
    "stops": [
      {
        "id": "stop-nan-wat-phumin",
        "placeId": "place-wat-phumin",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "09:00"
      },
      {
        "id": "stop-nan-cafe",
        "placeId": "place-nan-riverside-cafe",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "11:00"
      },
      {
        "id": "stop-nan-road-1256",
        "placeId": "place-road-1256",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-nan-bo-kluea",
        "placeId": "place-bo-kluea",
        "order": 4,
        "dayNumber": 2,
        "estimatedArrivalTime": "13:00"
      },
      {
        "id": "stop-nan-sapan",
        "placeId": "place-sapan-village",
        "order": 5,
        "dayNumber": 3,
        "estimatedArrivalTime": "09:00"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-nan-weather",
        "routeId": "route-nan-bo-kluea-sapan",
        "label": "ตรวจถนนช่วงฝน",
        "status": "check",
        "priority": "high"
      },
      {
        "id": "rtg-nan-stay",
        "routeId": "route-nan-bo-kluea-sapan",
        "label": "ตรวจที่พักสะปัน",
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
    "id": "route-chiang-rai-doi-chang-pha-hee",
    "slug": "chiang-rai-doi-chang-pha-hee",
    "sortOrder": 4,
    "title": "เชียงราย - ดอยช้าง - ผาฮี้",
    "subtitle": "กาแฟบนดอย ถนนชายแดน และหมู่บ้านวิวภูเขา",
    "provinceIds": [
      "province-chiang-rai"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "coffee",
      "mountain",
      "border-road"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางเชียงรายสำหรับคนชอบกาแฟและหมู่บ้านบนดอย มีช่วงถนนชันและวิวชายแดน",
    "durationDays": 3,
    "durationNights": 2,
    "estimatedDistanceKm": 310,
    "estimatedDurationMinutes": 510,
    "editorialRating": 4.8,
    "communityReviewCount": 88,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ตัวเมืองเชียงรายสู่ดอยช้าง",
        "stopIds": [
          "stop-cr-white-temple",
          "stop-cr-doi-chang-cafe"
        ],
        "estimatedDistanceKm": 95,
        "estimatedDurationMinutes": 180
      },
      {
        "dayNumber": 2,
        "title": "ดอยตุงและผาฮี้",
        "stopIds": [
          "stop-cr-doi-tung",
          "stop-cr-pha-hee"
        ],
        "estimatedDistanceKm": 110,
        "estimatedDurationMinutes": 210
      },
      {
        "dayNumber": 3,
        "title": "เช้าบนภูชี้ฟ้า",
        "stopIds": [
          "stop-cr-phu-chi-fa"
        ],
        "estimatedDistanceKm": 105,
        "estimatedDurationMinutes": 120
      }
    ],
    "stops": [
      {
        "id": "stop-cr-white-temple",
        "placeId": "place-white-temple",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "09:00"
      },
      {
        "id": "stop-cr-doi-chang-cafe",
        "placeId": "place-doi-chang-cafe",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "13:30"
      },
      {
        "id": "stop-cr-doi-tung",
        "placeId": "place-doi-tung",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "09:00"
      },
      {
        "id": "stop-cr-pha-hee",
        "placeId": "place-pha-hee-village",
        "order": 4,
        "dayNumber": 2,
        "estimatedArrivalTime": "14:00"
      },
      {
        "id": "stop-cr-phu-chi-fa",
        "placeId": "place-phu-chi-fa",
        "order": 5,
        "dayNumber": 3,
        "estimatedArrivalTime": "05:30"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-cr-brake",
        "routeId": "route-chiang-rai-doi-chang-pha-hee",
        "label": "ตรวจเบรกและยางก่อนขึ้นดอย",
        "status": "warning",
        "priority": "high"
      },
      {
        "id": "rtg-cr-cafe-hours",
        "routeId": "route-chiang-rai-doi-chang-pha-hee",
        "label": "ตรวจเวลาเปิดคาเฟ่บนดอย",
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
  }
];
