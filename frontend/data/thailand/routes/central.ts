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
  },
  {
    "id": "route-bangkok-nakhon-pathom-kanchanaburi-classic",
    "slug": "bangkok-nakhon-pathom-kanchanaburi-classic",
    "sortOrder": 37,
    "title": "กรุงเทพมหานคร - นครปฐม - กาญจนบุรี",
    "subtitle": "เส้นทางเชื่อม พระบรมมหาราชวัง - พระปฐมเจดีย์ - น้ำตกเอราวัณ",
    "provinceIds": [
      "province-bangkok",
      "province-nakhon-pathom",
      "province-kanchanaburi"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "weekend-trip",
      "cultural"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม พระบรมมหาราชวัง - พระปฐมเจดีย์ - น้ำตกเอราวัณ ใน กรุงเทพมหานคร - นครปฐม - กาญจนบุรี.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "กรุงเทพมหานคร - นครปฐม - กาญจนบุรี",
        "stopIds": [
          "stop-bangkok-nakhon-pathom-kanchanaburi-classic-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-bangkok-nakhon-pathom-kanchanaburi-classic-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-bangkok-nakhon-pathom-kanchanaburi-classic-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-bangkok-nakhon-pathom-kanchanaburi-classic-1",
        "placeId": "place-the-grand-palace",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-bangkok-nakhon-pathom-kanchanaburi-classic-2",
        "placeId": "place-phra-pathom-chedi",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-bangkok-nakhon-pathom-kanchanaburi-classic-3",
        "placeId": "place-erawan-waterfall",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/the-grand-palace",
      "sources": [
        {
          "id": "tat-the-grand-palace",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/the-grand-palace",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-pathom-chedi",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-pathom-chedi",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-the-grand-palace",
          "tat-phra-pathom-chedi"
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
    "id": "route-ayutthaya-lop-buri-saraburi-history",
    "slug": "ayutthaya-lop-buri-saraburi-history",
    "sortOrder": 38,
    "title": "พระนครศรีอยุธยา - ลพบุรี - สระบุรี",
    "subtitle": "เส้นทางเชื่อม อุทยานประวัติศาสตร์พระนครศรีอยุธยา - พระปรางค์สามยอด - วัดพระพุทธบาทราชวรมหาวิหาร",
    "provinceIds": [
      "province-phra-nakhon-si-ayutthaya",
      "province-lop-buri",
      "province-saraburi"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "historical-trip",
      "cultural"
    ],
    "summary": "เชื่อม อุทยานประวัติศาสตร์พระนครศรีอยุธยา - พระปรางค์สามยอด - วัดพระพุทธบาทราชวรมหาวิหาร ใน พระนครศรีอยุธยา - ลพบุรี - สระบุรี.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "พระนครศรีอยุธยา - ลพบุรี - สระบุรี",
        "stopIds": [
          "stop-ayutthaya-lop-buri-saraburi-history-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-ayutthaya-lop-buri-saraburi-history-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-ayutthaya-lop-buri-saraburi-history-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-ayutthaya-lop-buri-saraburi-history-1",
        "placeId": "place-ayutthaya-historical-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-ayutthaya-lop-buri-saraburi-history-2",
        "placeId": "place-phra-prang-sam-yot",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-ayutthaya-lop-buri-saraburi-history-3",
        "placeId": "place-wat-phra-phutthabat",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/ayutthaya-historical-park",
      "sources": [
        {
          "id": "tat-ayutthaya-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ayutthaya-historical-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-prang-sam-yot",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-prang-sam-yot",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-wat-phra-phutthabat",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-phutthabat",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-ayutthaya-historical-park",
          "tat-phra-prang-sam-yot",
          "tat-wat-phra-phutthabat"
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
    "id": "route-nonthaburi-pathum-thani-science-community",
    "slug": "nonthaburi-pathum-thani-science-community",
    "sortOrder": 39,
    "title": "นนทบุรี - ปทุมธานี",
    "subtitle": "เส้นทางเชื่อม เกาะเกร็ด - พิพิธภัณฑ์วิทยาศาสตร์แห่งชาติ",
    "provinceIds": [
      "province-nonthaburi",
      "province-pathum-thani"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "community",
      "weekend-trip"
    ],
    "summary": "เชื่อม เกาะเกร็ด - พิพิธภัณฑ์วิทยาศาสตร์แห่งชาติ ใน นนทบุรี - ปทุมธานี.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "นนทบุรี - ปทุมธานี",
        "stopIds": [
          "stop-nonthaburi-pathum-thani-science-community-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-nonthaburi-pathum-thani-science-community-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-nonthaburi-pathum-thani-science-community-1",
        "placeId": "place-ko-kret",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-nonthaburi-pathum-thani-science-community-2",
        "placeId": "place-national-science-museum",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/ko-kret",
      "sources": [
        {
          "id": "tat-ko-kret",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ko-kret",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-national-science-museum",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/national-science-museum",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-ko-kret",
          "tat-national-science-museum"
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
    "id": "route-samut-prakan-bangkok-river-coast",
    "slug": "samut-prakan-bangkok-river-coast",
    "sortOrder": 40,
    "title": "สมุทรปราการ - กรุงเทพมหานคร",
    "subtitle": "เส้นทางเชื่อม สถานตากอากาศบางปู - พระบรมมหาราชวัง",
    "provinceIds": [
      "province-samut-prakan",
      "province-bangkok"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "cultural"
    ],
    "summary": "เชื่อม สถานตากอากาศบางปู - พระบรมมหาราชวัง ใน สมุทรปราการ - กรุงเทพมหานคร.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สมุทรปราการ - กรุงเทพมหานคร",
        "stopIds": [
          "stop-samut-prakan-bangkok-river-coast-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-samut-prakan-bangkok-river-coast-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-samut-prakan-bangkok-river-coast-1",
        "placeId": "place-bang-pu-recreation-center",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-samut-prakan-bangkok-river-coast-2",
        "placeId": "place-the-grand-palace",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/bang-pu-recreation-center",
      "sources": [
        {
          "id": "tat-bang-pu-recreation-center",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/bang-pu-recreation-center",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-the-grand-palace",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/the-grand-palace",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-bang-pu-recreation-center",
          "tat-the-grand-palace"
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
    "id": "route-samut-sakhon-samut-songkhram-coastal-market",
    "slug": "samut-sakhon-samut-songkhram-coastal-market",
    "sortOrder": 41,
    "title": "สมุทรสาคร - สมุทรสงคราม",
    "subtitle": "เส้นทางเชื่อม ดอนหอยหลอด - ตลาดน้ำอัมพวา",
    "provinceIds": [
      "province-samut-sakhon",
      "province-samut-songkhram"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "community"
    ],
    "summary": "เชื่อม ดอนหอยหลอด - ตลาดน้ำอัมพวา ใน สมุทรสาคร - สมุทรสงคราม.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สมุทรสาคร - สมุทรสงคราม",
        "stopIds": [
          "stop-samut-sakhon-samut-songkhram-coastal-market-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-samut-sakhon-samut-songkhram-coastal-market-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-samut-sakhon-samut-songkhram-coastal-market-1",
        "placeId": "place-don-hoi-lot",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-samut-sakhon-samut-songkhram-coastal-market-2",
        "placeId": "place-amphawa-floating-market",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/don-hoi-lot",
      "sources": [
        {
          "id": "tat-don-hoi-lot",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/don-hoi-lot",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-amphawa-floating-market",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/amphawa-floating-market",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-don-hoi-lot",
          "tat-amphawa-floating-market"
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
    "id": "route-ang-thong-sing-buri-chai-nat-temple-dam",
    "slug": "ang-thong-sing-buri-chai-nat-temple-dam",
    "sortOrder": 42,
    "title": "อ่างทอง - สิงห์บุรี - ชัยนาท",
    "subtitle": "เส้นทางเชื่อม วัดม่วง - วัดพิกุลทอง - เขื่อนเจ้าพระยา",
    "provinceIds": [
      "province-ang-thong",
      "province-sing-buri",
      "province-chai-nat"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "cultural",
      "weekend-trip"
    ],
    "summary": "เชื่อม วัดม่วง - วัดพิกุลทอง - เขื่อนเจ้าพระยา ใน อ่างทอง - สิงห์บุรี - ชัยนาท.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "อ่างทอง - สิงห์บุรี - ชัยนาท",
        "stopIds": [
          "stop-ang-thong-sing-buri-chai-nat-temple-dam-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-ang-thong-sing-buri-chai-nat-temple-dam-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-ang-thong-sing-buri-chai-nat-temple-dam-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-ang-thong-sing-buri-chai-nat-temple-dam-1",
        "placeId": "place-wat-muang",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-ang-thong-sing-buri-chai-nat-temple-dam-2",
        "placeId": "place-wat-phikun-thong",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-ang-thong-sing-buri-chai-nat-temple-dam-3",
        "placeId": "place-chao-phraya-dam",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-muang",
      "sources": [
        {
          "id": "tat-wat-muang",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-muang",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-wat-phikun-thong",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phikun-thong",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-chao-phraya-dam",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/chao-phraya-dam",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-muang",
          "tat-wat-phikun-thong",
          "tat-chao-phraya-dam"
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
    "id": "route-suphan-buri-nakhon-pathom-family-road",
    "slug": "suphan-buri-nakhon-pathom-family-road",
    "sortOrder": 43,
    "title": "สุพรรณบุรี - นครปฐม",
    "subtitle": "เส้นทางเชื่อม บึงฉวากเฉลิมพระเกียรติ - พระปฐมเจดีย์",
    "provinceIds": [
      "province-suphan-buri",
      "province-nakhon-pathom"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "weekend-trip",
      "cultural"
    ],
    "summary": "เชื่อม บึงฉวากเฉลิมพระเกียรติ - พระปฐมเจดีย์ ใน สุพรรณบุรี - นครปฐม.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สุพรรณบุรี - นครปฐม",
        "stopIds": [
          "stop-suphan-buri-nakhon-pathom-family-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-suphan-buri-nakhon-pathom-family-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-suphan-buri-nakhon-pathom-family-road-1",
        "placeId": "place-bueng-chawak",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-suphan-buri-nakhon-pathom-family-road-2",
        "placeId": "place-phra-pathom-chedi",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/bueng-chawak",
      "sources": [
        {
          "id": "tat-bueng-chawak",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/bueng-chawak",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-pathom-chedi",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-pathom-chedi",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-bueng-chawak",
          "tat-phra-pathom-chedi"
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
    "id": "route-nakhon-nayok-saraburi-waterfall-temple",
    "slug": "nakhon-nayok-saraburi-waterfall-temple",
    "sortOrder": 44,
    "title": "นครนายก - สระบุรี",
    "subtitle": "เส้นทางเชื่อม เขื่อนขุนด่านปราการชล - วัดพระพุทธบาทราชวรมหาวิหาร",
    "provinceIds": [
      "province-nakhon-nayok",
      "province-saraburi"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "weekend-trip",
      "scenic-route"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม เขื่อนขุนด่านปราการชล - วัดพระพุทธบาทราชวรมหาวิหาร ใน นครนายก - สระบุรี.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "นครนายก - สระบุรี",
        "stopIds": [
          "stop-nakhon-nayok-saraburi-waterfall-temple-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-nakhon-nayok-saraburi-waterfall-temple-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-nakhon-nayok-saraburi-waterfall-temple-1",
        "placeId": "place-khun-dan-dam",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-nakhon-nayok-saraburi-waterfall-temple-2",
        "placeId": "place-wat-phra-phutthabat",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-phra-phutthabat",
      "sources": [
        {
          "id": "tat-wat-phra-phutthabat",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-phutthabat",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-phra-phutthabat"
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
    "id": "route-phetchabun-phitsanulok-mountain-temple",
    "slug": "phetchabun-phitsanulok-mountain-temple",
    "sortOrder": 45,
    "title": "เพชรบูรณ์ - พิษณุโลก",
    "subtitle": "เส้นทางเชื่อม วัดพระธาตุผาซ่อนแก้ว - วัดพระศรีรัตนมหาธาตุวรมหาวิหาร",
    "provinceIds": [
      "province-phetchabun",
      "province-phitsanulok"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "mountain",
      "cultural"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม วัดพระธาตุผาซ่อนแก้ว - วัดพระศรีรัตนมหาธาตุวรมหาวิหาร ใน เพชรบูรณ์ - พิษณุโลก.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เพชรบูรณ์ - พิษณุโลก",
        "stopIds": [
          "stop-phetchabun-phitsanulok-mountain-temple-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phetchabun-phitsanulok-mountain-temple-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phetchabun-phitsanulok-mountain-temple-1",
        "placeId": "place-wat-pha-sorn-kaew",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phetchabun-phitsanulok-mountain-temple-2",
        "placeId": "place-wat-phra-si-rattana-mahathat-phitsanulok",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-phra-si-rattana-mahathat-phitsanulok",
      "sources": [
        {
          "id": "tat-wat-phra-si-rattana-mahathat-phitsanulok",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-si-rattana-mahathat-phitsanulok",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-phra-si-rattana-mahathat-phitsanulok"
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
    "id": "route-bangkok-ayutthaya-historic-day-road",
    "slug": "bangkok-ayutthaya-historic-day-road",
    "sortOrder": 46,
    "title": "กรุงเทพมหานคร - พระนครศรีอยุธยา",
    "subtitle": "เส้นทางเชื่อม พระบรมมหาราชวัง - อุทยานประวัติศาสตร์พระนครศรีอยุธยา",
    "provinceIds": [
      "province-bangkok",
      "province-phra-nakhon-si-ayutthaya"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "historical-trip",
      "weekend-trip"
    ],
    "summary": "เชื่อม พระบรมมหาราชวัง - อุทยานประวัติศาสตร์พระนครศรีอยุธยา ใน กรุงเทพมหานคร - พระนครศรีอยุธยา.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "กรุงเทพมหานคร - พระนครศรีอยุธยา",
        "stopIds": [
          "stop-bangkok-ayutthaya-historic-day-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-bangkok-ayutthaya-historic-day-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-bangkok-ayutthaya-historic-day-road-1",
        "placeId": "place-the-grand-palace",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-bangkok-ayutthaya-historic-day-road-2",
        "placeId": "place-ayutthaya-historical-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/the-grand-palace",
      "sources": [
        {
          "id": "tat-the-grand-palace",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/the-grand-palace",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-ayutthaya-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ayutthaya-historical-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-the-grand-palace",
          "tat-ayutthaya-historical-park"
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
    "id": "route-samut-songkhram-ratchaburi-phetchaburi-heritage",
    "slug": "samut-songkhram-ratchaburi-phetchaburi-heritage",
    "sortOrder": 47,
    "title": "สมุทรสงคราม - ราชบุรี - เพชรบุรี",
    "subtitle": "เส้นทางเชื่อม ตลาดน้ำอัมพวา - อุทยานหินเขางู - อุทยานประวัติศาสตร์พระนครคีรี",
    "provinceIds": [
      "province-samut-songkhram",
      "province-ratchaburi",
      "province-phetchaburi"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "community",
      "historical-trip"
    ],
    "summary": "เชื่อม ตลาดน้ำอัมพวา - อุทยานหินเขางู - อุทยานประวัติศาสตร์พระนครคีรี ใน สมุทรสงคราม - ราชบุรี - เพชรบุรี.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สมุทรสงคราม - ราชบุรี - เพชรบุรี",
        "stopIds": [
          "stop-samut-songkhram-ratchaburi-phetchaburi-heritage-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-samut-songkhram-ratchaburi-phetchaburi-heritage-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-samut-songkhram-ratchaburi-phetchaburi-heritage-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-samut-songkhram-ratchaburi-phetchaburi-heritage-1",
        "placeId": "place-amphawa-floating-market",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-samut-songkhram-ratchaburi-phetchaburi-heritage-2",
        "placeId": "place-khao-ngu-stone-park",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-samut-songkhram-ratchaburi-phetchaburi-heritage-3",
        "placeId": "place-phra-nakhon-khiri-historical-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/amphawa-floating-market",
      "sources": [
        {
          "id": "tat-amphawa-floating-market",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/amphawa-floating-market",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-khao-ngu-stone-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-ngu-stone-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-nakhon-khiri-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-nakhon-khiri-historical-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-amphawa-floating-market",
          "tat-khao-ngu-stone-park",
          "tat-phra-nakhon-khiri-historical-park"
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
    "id": "route-chai-nat-nakhon-sawan-river-road",
    "slug": "chai-nat-nakhon-sawan-river-road",
    "sortOrder": 48,
    "title": "ชัยนาท - นครสวรรค์",
    "subtitle": "เส้นทางเชื่อม เขื่อนเจ้าพระยา - บึงบอระเพ็ด",
    "provinceIds": [
      "province-chai-nat",
      "province-nakhon-sawan"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "scenic-route",
      "weekend-trip"
    ],
    "summary": "เชื่อม เขื่อนเจ้าพระยา - บึงบอระเพ็ด ใน ชัยนาท - นครสวรรค์.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ชัยนาท - นครสวรรค์",
        "stopIds": [
          "stop-chai-nat-nakhon-sawan-river-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chai-nat-nakhon-sawan-river-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chai-nat-nakhon-sawan-river-road-1",
        "placeId": "place-chao-phraya-dam",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chai-nat-nakhon-sawan-river-road-2",
        "placeId": "place-bueng-boraphet",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/chao-phraya-dam",
      "sources": [
        {
          "id": "tat-chao-phraya-dam",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/chao-phraya-dam",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-bueng-boraphet",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/bueng-boraphet",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-chao-phraya-dam",
          "tat-bueng-boraphet"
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
    "id": "route-pathum-thani-ayutthaya-learning-history",
    "slug": "pathum-thani-ayutthaya-learning-history",
    "sortOrder": 49,
    "title": "ปทุมธานี - พระนครศรีอยุธยา",
    "subtitle": "เส้นทางเชื่อม พิพิธภัณฑ์วิทยาศาสตร์แห่งชาติ - อุทยานประวัติศาสตร์พระนครศรีอยุธยา",
    "provinceIds": [
      "province-pathum-thani",
      "province-phra-nakhon-si-ayutthaya"
    ],
    "region": "ภาคกลาง",
    "tags": [
      "foundation-route",
      "museum",
      "historical-trip"
    ],
    "summary": "เชื่อม พิพิธภัณฑ์วิทยาศาสตร์แห่งชาติ - อุทยานประวัติศาสตร์พระนครศรีอยุธยา ใน ปทุมธานี - พระนครศรีอยุธยา.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ปทุมธานี - พระนครศรีอยุธยา",
        "stopIds": [
          "stop-pathum-thani-ayutthaya-learning-history-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-pathum-thani-ayutthaya-learning-history-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-pathum-thani-ayutthaya-learning-history-1",
        "placeId": "place-national-science-museum",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-pathum-thani-ayutthaya-learning-history-2",
        "placeId": "place-ayutthaya-historical-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/national-science-museum",
      "sources": [
        {
          "id": "tat-national-science-museum",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/national-science-museum",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-ayutthaya-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ayutthaya-historical-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-national-science-museum",
          "tat-ayutthaya-historical-park"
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
