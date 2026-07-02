import type { Route } from "@/types/route";

export const southRoutes: Route[] = [
  {
    "id": "route-chumphon-ranong",
    "slug": "chumphon-ranong",
    "sortOrder": 9,
    "title": "ชุมพร - ระนอง",
    "subtitle": "ข้ามจากอ่าวไทยสู่อันดามันผ่านเมืองฝนและป่าเขียว",
    "provinceIds": [
      "province-chumphon",
      "province-ranong"
    ],
    "region": "ภาคใต้",
    "tags": [
      "south",
      "coast",
      "rainy-road"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางใต้ตอนบนที่ตัดจากฝั่งอ่าวไทยสู่ระนอง เหมาะกับคนชอบทะเลและเมืองสงบ",
    "durationDays": 3,
    "durationNights": 2,
    "estimatedDistanceKm": 320,
    "estimatedDurationMinutes": 500,
    "editorialRating": 4.6,
    "communityReviewCount": 58,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ชุมพรชายฝั่ง",
        "stopIds": [
          "stop-chumphon-coast",
          "stop-chumphon-matang"
        ],
        "estimatedDistanceKm": 90,
        "estimatedDurationMinutes": 140
      },
      {
        "dayNumber": 2,
        "title": "ข้ามเขาสู่ระนอง",
        "stopIds": [
          "stop-ranong-hot-spring"
        ],
        "estimatedDistanceKm": 150,
        "estimatedDurationMinutes": 260
      },
      {
        "dayNumber": 3,
        "title": "พักเมืองระนอง",
        "stopIds": [
          "stop-ranong-phayam-pier"
        ],
        "estimatedDistanceKm": 80,
        "estimatedDurationMinutes": 100
      }
    ],
    "stops": [
      {
        "id": "stop-chumphon-coast",
        "placeId": "place-chumphon-cabana-viewpoint",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-chumphon-matang",
        "placeId": "place-khao-matang-viewpoint",
        "order": 2,
        "dayNumber": 1,
        "estimatedArrivalTime": "15:30"
      },
      {
        "id": "stop-ranong-hot-spring",
        "placeId": "place-ranong-hot-spring",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "14:00"
      },
      {
        "id": "stop-ranong-phayam-pier",
        "placeId": "place-koh-phayam-pier",
        "order": 4,
        "dayNumber": 3,
        "estimatedArrivalTime": "09:00"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-chum-ran-rain",
        "routeId": "route-chumphon-ranong",
        "label": "ตรวจฝนระนองและถนนลื่น",
        "status": "warning",
        "priority": "high"
      },
      {
        "id": "rtg-chum-ran-fuel",
        "routeId": "route-chumphon-ranong",
        "label": "เติมน้ำมันก่อนช่วงข้ามเขา",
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
    "id": "route-phang-nga-khao-lak-phuket",
    "slug": "phang-nga-khao-lak-phuket",
    "sortOrder": 10,
    "title": "พังงา - เขาหลัก - ภูเก็ต",
    "subtitle": "วิวอันดามัน เขาหลัก สะพานสารสิน และเมืองเก่าภูเก็ต",
    "provinceIds": [
      "province-phang-nga",
      "province-phuket"
    ],
    "region": "ภาคใต้",
    "tags": [
      "andaman",
      "beach",
      "coastal-road"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เส้นทางอันดามันที่รวมวิวอ่าวพังงา ชายหาดเขาหลัก และจุดปลายทางภูเก็ต",
    "durationDays": 3,
    "durationNights": 2,
    "estimatedDistanceKm": 275,
    "estimatedDurationMinutes": 430,
    "editorialRating": 4.8,
    "communityReviewCount": 102,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "พังงาและเสม็ดนางชี",
        "stopIds": [
          "stop-pn-samet-nangshe"
        ],
        "estimatedDistanceKm": 70,
        "estimatedDurationMinutes": 120
      },
      {
        "dayNumber": 2,
        "title": "เขาหลักสู่ภูเก็ต",
        "stopIds": [
          "stop-pn-khao-lak",
          "stop-phuket-sarasin"
        ],
        "estimatedDistanceKm": 120,
        "estimatedDurationMinutes": 190
      },
      {
        "dayNumber": 3,
        "title": "เมืองเก่าภูเก็ต",
        "stopIds": [
          "stop-phuket-old-town"
        ],
        "estimatedDistanceKm": 85,
        "estimatedDurationMinutes": 120
      }
    ],
    "stops": [
      {
        "id": "stop-pn-samet-nangshe",
        "placeId": "place-samet-nangshe-viewpoint",
        "order": 1,
        "dayNumber": 1,
        "estimatedArrivalTime": "06:00"
      },
      {
        "id": "stop-pn-khao-lak",
        "placeId": "place-khao-lak-beach",
        "order": 2,
        "dayNumber": 2,
        "estimatedArrivalTime": "10:00"
      },
      {
        "id": "stop-phuket-sarasin",
        "placeId": "place-sarasin-bridge",
        "order": 3,
        "dayNumber": 2,
        "estimatedArrivalTime": "14:00"
      },
      {
        "id": "stop-phuket-old-town",
        "placeId": "place-phuket-old-town",
        "order": 4,
        "dayNumber": 3,
        "estimatedArrivalTime": "10:00"
      }
    ],
    "readyToGoItems": [
      {
        "id": "rtg-andaman-traffic",
        "routeId": "route-phang-nga-khao-lak-phuket",
        "label": "เลี่ยงชั่วโมงรถติดเข้าเมืองภูเก็ต",
        "status": "check",
        "priority": "medium"
      },
      {
        "id": "rtg-andaman-weather",
        "routeId": "route-phang-nga-khao-lak-phuket",
        "label": "ตรวจมรสุมอันดามัน",
        "status": "warning",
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
