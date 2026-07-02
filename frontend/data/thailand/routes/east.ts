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
  },
  {
    "id": "route-chachoengsao-prachin-buri-nakhon-nayok-weekend",
    "slug": "chachoengsao-prachin-buri-nakhon-nayok-weekend",
    "sortOrder": 50,
    "title": "ฉะเชิงเทรา - ปราจีนบุรี - นครนายก",
    "subtitle": "เส้นทางเชื่อม วัดโสธรวรารามวรวิหาร - สวนไผ่ปราจีนบุรี - เขื่อนขุนด่านปราการชล",
    "provinceIds": [
      "province-chachoengsao",
      "province-prachin-buri",
      "province-nakhon-nayok"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "foundation-route",
      "weekend-trip",
      "cultural"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม วัดโสธรวรารามวรวิหาร - สวนไผ่ปราจีนบุรี - เขื่อนขุนด่านปราการชล ใน ฉะเชิงเทรา - ปราจีนบุรี - นครนายก.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ฉะเชิงเทรา - ปราจีนบุรี - นครนายก",
        "stopIds": [
          "stop-chachoengsao-prachin-buri-nakhon-nayok-weekend-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chachoengsao-prachin-buri-nakhon-nayok-weekend-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-chachoengsao-prachin-buri-nakhon-nayok-weekend-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chachoengsao-prachin-buri-nakhon-nayok-weekend-1",
        "placeId": "place-wat-sothon-wararam-worawihan",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chachoengsao-prachin-buri-nakhon-nayok-weekend-2",
        "placeId": "place-prachin-buri-bamboo-garden",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-chachoengsao-prachin-buri-nakhon-nayok-weekend-3",
        "placeId": "place-khun-dan-dam",
        "order": 3,
        "dayNumber": 3
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-sothon-wararam-worawihan",
      "sources": [
        {
          "id": "tat-wat-sothon-wararam-worawihan",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-sothon-wararam-worawihan",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-sothon-wararam-worawihan"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02T08:00:00+07:00",
        "reviewedBy": "Codex",
        "note": "Route uses existing province and place records. Place facts are source-backed where available; route sequence should receive future editorial review before production use."
      }
    },
    "isPublished": true
  },
  {
    "id": "route-chonburi-rayong-coastal-drive",
    "slug": "chonburi-rayong-coastal-drive",
    "sortOrder": 51,
    "title": "ชลบุรี - ระยอง",
    "subtitle": "เส้นทางเชื่อม บางแสน - อุทยานแห่งชาติเขาแหลมหญ้า-หมู่เกาะเสม็ด",
    "provinceIds": [
      "province-chonburi",
      "province-rayong"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "national-park"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม บางแสน - อุทยานแห่งชาติเขาแหลมหญ้า-หมู่เกาะเสม็ด ใน ชลบุรี - ระยอง.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ชลบุรี - ระยอง",
        "stopIds": [
          "stop-chonburi-rayong-coastal-drive-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chonburi-rayong-coastal-drive-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chonburi-rayong-coastal-drive-1",
        "placeId": "place-bang-saen",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chonburi-rayong-coastal-drive-2",
        "placeId": "place-khao-laem-ya-mu-ko-samet-national-park",
        "order": 2,
        "dayNumber": 2
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/khao-laem-ya-mu-ko-samet-national-park",
      "sources": [
        {
          "id": "tat-khao-laem-ya-mu-ko-samet-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-laem-ya-mu-ko-samet-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-khao-laem-ya-mu-ko-samet-national-park"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02T08:00:00+07:00",
        "reviewedBy": "Codex",
        "note": "Route uses existing province and place records. Place facts are source-backed where available; route sequence should receive future editorial review before production use."
      }
    },
    "isPublished": true
  },
  {
    "id": "route-rayong-chanthaburi-trat-eastern-coast",
    "slug": "rayong-chanthaburi-trat-eastern-coast",
    "sortOrder": 52,
    "title": "ระยอง - จันทบุรี - ตราด",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติเขาแหลมหญ้า-หมู่เกาะเสม็ด - จุดชมวิวเนินนางพญา - อุทยานแห่งชาติหมู่เกาะช้าง",
    "provinceIds": [
      "province-rayong",
      "province-chanthaburi",
      "province-trat"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "scenic-route"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม อุทยานแห่งชาติเขาแหลมหญ้า-หมู่เกาะเสม็ด - จุดชมวิวเนินนางพญา - อุทยานแห่งชาติหมู่เกาะช้าง ใน ระยอง - จันทบุรี - ตราด.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ระยอง - จันทบุรี - ตราด",
        "stopIds": [
          "stop-rayong-chanthaburi-trat-eastern-coast-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-rayong-chanthaburi-trat-eastern-coast-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-rayong-chanthaburi-trat-eastern-coast-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-rayong-chanthaburi-trat-eastern-coast-1",
        "placeId": "place-khao-laem-ya-mu-ko-samet-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-rayong-chanthaburi-trat-eastern-coast-2",
        "placeId": "place-noen-nangphaya-viewpoint",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-rayong-chanthaburi-trat-eastern-coast-3",
        "placeId": "place-mu-ko-chang-national-park",
        "order": 3,
        "dayNumber": 3
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/khao-laem-ya-mu-ko-samet-national-park",
      "sources": [
        {
          "id": "tat-khao-laem-ya-mu-ko-samet-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-laem-ya-mu-ko-samet-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-mu-ko-chang-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/mu-ko-chang-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-khao-laem-ya-mu-ko-samet-national-park",
          "tat-mu-ko-chang-national-park"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02T08:00:00+07:00",
        "reviewedBy": "Codex",
        "note": "Route uses existing province and place records. Place facts are source-backed where available; route sequence should receive future editorial review before production use."
      }
    },
    "isPublished": true
  },
  {
    "id": "route-sa-kaeo-prachin-buri-heritage-road",
    "slug": "sa-kaeo-prachin-buri-heritage-road",
    "sortOrder": 53,
    "title": "สระแก้ว - ปราจีนบุรี",
    "subtitle": "เส้นทางเชื่อม ปราสาทสด๊กก๊อกธม - สวนไผ่ปราจีนบุรี",
    "provinceIds": [
      "province-sa-kaeo",
      "province-prachin-buri"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "foundation-route",
      "historical-trip",
      "weekend-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม ปราสาทสด๊กก๊อกธม - สวนไผ่ปราจีนบุรี ใน สระแก้ว - ปราจีนบุรี.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สระแก้ว - ปราจีนบุรี",
        "stopIds": [
          "stop-sa-kaeo-prachin-buri-heritage-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-sa-kaeo-prachin-buri-heritage-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-sa-kaeo-prachin-buri-heritage-road-1",
        "placeId": "place-prasat-sdok-kok-thom",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-sa-kaeo-prachin-buri-heritage-road-2",
        "placeId": "place-prachin-buri-bamboo-garden",
        "order": 2,
        "dayNumber": 2
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/prasat-sdok-kok-thom",
      "sources": [
        {
          "id": "tat-prasat-sdok-kok-thom",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/prasat-sdok-kok-thom",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-prasat-sdok-kok-thom"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02T08:00:00+07:00",
        "reviewedBy": "Codex",
        "note": "Route uses existing province and place records. Place facts are source-backed where available; route sequence should receive future editorial review before production use."
      }
    },
    "isPublished": true
  },
  {
    "id": "route-trat-chanthaburi-island-coast",
    "slug": "trat-chanthaburi-island-coast",
    "sortOrder": 54,
    "title": "ตราด - จันทบุรี",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติหมู่เกาะช้าง - หาดคุ้งวิมาน - ชุมชนริมน้ำจันทบูร",
    "provinceIds": [
      "province-trat",
      "province-chanthaburi"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "community"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม อุทยานแห่งชาติหมู่เกาะช้าง - หาดคุ้งวิมาน - ชุมชนริมน้ำจันทบูร ใน ตราด - จันทบุรี.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ตราด - จันทบุรี",
        "stopIds": [
          "stop-trat-chanthaburi-island-coast-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-trat-chanthaburi-island-coast-2",
          "stop-trat-chanthaburi-island-coast-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-trat-chanthaburi-island-coast-1",
        "placeId": "place-mu-ko-chang-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-trat-chanthaburi-island-coast-2",
        "placeId": "place-khung-wiman-beach",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-trat-chanthaburi-island-coast-3",
        "placeId": "place-chanthaburi-riverside-community",
        "order": 3,
        "dayNumber": 2
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/mu-ko-chang-national-park",
      "sources": [
        {
          "id": "tat-mu-ko-chang-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/mu-ko-chang-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-mu-ko-chang-national-park"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02T08:00:00+07:00",
        "reviewedBy": "Codex",
        "note": "Route uses existing province and place records. Place facts are source-backed where available; route sequence should receive future editorial review before production use."
      }
    },
    "isPublished": true
  },
  {
    "id": "route-chonburi-chachoengsao-short-loop",
    "slug": "chonburi-chachoengsao-short-loop",
    "sortOrder": 55,
    "title": "ชลบุรี - ฉะเชิงเทรา",
    "subtitle": "เส้นทางเชื่อม เขาเขียว - วัดโสธรวรารามวรวิหาร",
    "provinceIds": [
      "province-chonburi",
      "province-chachoengsao"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "foundation-route",
      "weekend-trip",
      "cultural"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม เขาเขียว - วัดโสธรวรารามวรวิหาร ใน ชลบุรี - ฉะเชิงเทรา.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ชลบุรี - ฉะเชิงเทรา",
        "stopIds": [
          "stop-chonburi-chachoengsao-short-loop-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chonburi-chachoengsao-short-loop-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chonburi-chachoengsao-short-loop-1",
        "placeId": "place-khao-kheow",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chonburi-chachoengsao-short-loop-2",
        "placeId": "place-wat-sothon-wararam-worawihan",
        "order": 2,
        "dayNumber": 2
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-sothon-wararam-worawihan",
      "sources": [
        {
          "id": "tat-wat-sothon-wararam-worawihan",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-sothon-wararam-worawihan",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-sothon-wararam-worawihan"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02T08:00:00+07:00",
        "reviewedBy": "Codex",
        "note": "Route uses existing province and place records. Place facts are source-backed where available; route sequence should receive future editorial review before production use."
      }
    },
    "isPublished": true
  },
  {
    "id": "route-chanthaburi-sa-kaeo-border-heritage",
    "slug": "chanthaburi-sa-kaeo-border-heritage",
    "sortOrder": 56,
    "title": "จันทบุรี - สระแก้ว",
    "subtitle": "เส้นทางเชื่อม ชุมชนริมน้ำจันทบูร - ปราสาทสด๊กก๊อกธม",
    "provinceIds": [
      "province-chanthaburi",
      "province-sa-kaeo"
    ],
    "region": "ภาคตะวันออก",
    "tags": [
      "foundation-route",
      "cultural",
      "historical-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม ชุมชนริมน้ำจันทบูร - ปราสาทสด๊กก๊อกธม ใน จันทบุรี - สระแก้ว.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "จันทบุรี - สระแก้ว",
        "stopIds": [
          "stop-chanthaburi-sa-kaeo-border-heritage-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chanthaburi-sa-kaeo-border-heritage-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chanthaburi-sa-kaeo-border-heritage-1",
        "placeId": "place-chanthaburi-riverside-community",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chanthaburi-sa-kaeo-border-heritage-2",
        "placeId": "place-prasat-sdok-kok-thom",
        "order": 2,
        "dayNumber": 2
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/prasat-sdok-kok-thom",
      "sources": [
        {
          "id": "tat-prasat-sdok-kok-thom",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/prasat-sdok-kok-thom",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-prasat-sdok-kok-thom"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02T08:00:00+07:00",
        "reviewedBy": "Codex",
        "note": "Route uses existing province and place records. Place facts are source-backed where available; route sequence should receive future editorial review before production use."
      }
    },
    "isPublished": true
  }
];
