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
  },
  {
    "id": "route-lamphun-lampang-heritage",
    "slug": "lamphun-lampang-heritage",
    "sortOrder": 11,
    "title": "ลำพูน - ลำปาง",
    "subtitle": "เส้นทางเชื่อม วัดพระธาตุหริภุญชัยวรมหาวิหาร - วัดพระธาตุลำปางหลวง",
    "provinceIds": [
      "province-lamphun",
      "province-lampang"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "cultural",
      "weekend-trip"
    ],
    "summary": "เชื่อม วัดพระธาตุหริภุญชัยวรมหาวิหาร - วัดพระธาตุลำปางหลวง ใน ลำพูน - ลำปาง.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ลำพูน - ลำปาง",
        "stopIds": [
          "stop-lamphun-lampang-heritage-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-lamphun-lampang-heritage-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-lamphun-lampang-heritage-1",
        "placeId": "place-wat-phra-that-hariphunchai",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-lamphun-lampang-heritage-2",
        "placeId": "place-wat-phra-that-lampang-luang",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-phra-that-hariphunchai",
      "sources": [
        {
          "id": "tat-wat-phra-that-hariphunchai",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-hariphunchai",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-wat-phra-that-lampang-luang",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-lampang-luang",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-phra-that-hariphunchai",
          "tat-wat-phra-that-lampang-luang"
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
    "id": "route-lampang-phrae-forest-park",
    "slug": "lampang-phrae-forest-park",
    "sortOrder": 12,
    "title": "ลำปาง - แพร่",
    "subtitle": "เส้นทางเชื่อม วัดพระธาตุลำปางหลวง - วนอุทยานแพะเมืองผี",
    "provinceIds": [
      "province-lampang",
      "province-phrae"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "cultural",
      "scenic-route"
    ],
    "summary": "เชื่อม วัดพระธาตุลำปางหลวง - วนอุทยานแพะเมืองผี ใน ลำปาง - แพร่.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ลำปาง - แพร่",
        "stopIds": [
          "stop-lampang-phrae-forest-park-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-lampang-phrae-forest-park-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-lampang-phrae-forest-park-1",
        "placeId": "place-wat-phra-that-lampang-luang",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-lampang-phrae-forest-park-2",
        "placeId": "place-phae-mueang-phi-forest-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-phra-that-lampang-luang",
      "sources": [
        {
          "id": "tat-wat-phra-that-lampang-luang",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-lampang-luang",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phae-mueang-phi-forest-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phae-mueang-phi-forest-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-phra-that-lampang-luang",
          "tat-phae-mueang-phi-forest-park"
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
    "id": "route-phrae-nan-temple-road",
    "slug": "phrae-nan-temple-road",
    "sortOrder": 13,
    "title": "แพร่ - น่าน",
    "subtitle": "เส้นทางเชื่อม วนอุทยานแพะเมืองผี - วัดภูมินทร์",
    "provinceIds": [
      "province-phrae",
      "province-nan"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "cultural",
      "scenic-route"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม วนอุทยานแพะเมืองผี - วัดภูมินทร์ ใน แพร่ - น่าน.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "แพร่ - น่าน",
        "stopIds": [
          "stop-phrae-nan-temple-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phrae-nan-temple-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phrae-nan-temple-road-1",
        "placeId": "place-phae-mueang-phi-forest-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phrae-nan-temple-road-2",
        "placeId": "place-wat-phumin",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phae-mueang-phi-forest-park",
      "sources": [
        {
          "id": "tat-phae-mueang-phi-forest-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phae-mueang-phi-forest-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phae-mueang-phi-forest-park"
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
    "id": "route-phayao-chiang-rai-lake-temple",
    "slug": "phayao-chiang-rai-lake-temple",
    "sortOrder": 14,
    "title": "พะเยา - เชียงราย",
    "subtitle": "เส้นทางเชื่อม กว๊านพะเยา - วัดร่องขุ่น - ดอยตุง",
    "provinceIds": [
      "province-phayao",
      "province-chiang-rai"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "scenic-route",
      "weekend-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม กว๊านพะเยา - วัดร่องขุ่น - ดอยตุง ใน พะเยา - เชียงราย.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "พะเยา - เชียงราย",
        "stopIds": [
          "stop-phayao-chiang-rai-lake-temple-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phayao-chiang-rai-lake-temple-2",
          "stop-phayao-chiang-rai-lake-temple-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phayao-chiang-rai-lake-temple-1",
        "placeId": "place-kwan-phayao",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phayao-chiang-rai-lake-temple-2",
        "placeId": "place-white-temple",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-phayao-chiang-rai-lake-temple-3",
        "placeId": "place-doi-tung",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/kwan-phayao",
      "sources": [
        {
          "id": "tat-kwan-phayao",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/kwan-phayao",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-kwan-phayao"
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
    "id": "route-uttaradit-phu-soi-dao-nan",
    "slug": "uttaradit-phu-soi-dao-nan",
    "sortOrder": 15,
    "title": "อุตรดิตถ์ - น่าน",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติภูสอยดาว - วัดภูมินทร์",
    "provinceIds": [
      "province-uttaradit",
      "province-nan"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "mountain",
      "national-park"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม อุทยานแห่งชาติภูสอยดาว - วัดภูมินทร์ ใน อุตรดิตถ์ - น่าน.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "อุตรดิตถ์ - น่าน",
        "stopIds": [
          "stop-uttaradit-phu-soi-dao-nan-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-uttaradit-phu-soi-dao-nan-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-uttaradit-phu-soi-dao-nan-1",
        "placeId": "place-phu-soi-dao-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-uttaradit-phu-soi-dao-nan-2",
        "placeId": "place-wat-phumin",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phu-soi-dao-national-park",
      "sources": [
        {
          "id": "tat-phu-soi-dao-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phu-soi-dao-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phu-soi-dao-national-park"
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
    "id": "route-tak-sukhothai-kamphaeng-phet-history",
    "slug": "tak-sukhothai-kamphaeng-phet-history",
    "sortOrder": 16,
    "title": "ตาก - สุโขทัย - กำแพงเพชร",
    "subtitle": "เส้นทางเชื่อม น้ำตกทีลอซู - อุทยานประวัติศาสตร์สุโขทัย - อุทยานประวัติศาสตร์กำแพงเพชร",
    "provinceIds": [
      "province-tak",
      "province-sukhothai",
      "province-kamphaeng-phet"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "waterfall",
      "historical-trip"
    ],
    "summary": "เชื่อม น้ำตกทีลอซู - อุทยานประวัติศาสตร์สุโขทัย - อุทยานประวัติศาสตร์กำแพงเพชร ใน ตาก - สุโขทัย - กำแพงเพชร.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ตาก - สุโขทัย - กำแพงเพชร",
        "stopIds": [
          "stop-tak-sukhothai-kamphaeng-phet-history-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-tak-sukhothai-kamphaeng-phet-history-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-tak-sukhothai-kamphaeng-phet-history-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-tak-sukhothai-kamphaeng-phet-history-1",
        "placeId": "place-thi-lo-su-waterfall",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-tak-sukhothai-kamphaeng-phet-history-2",
        "placeId": "place-sukhothai-historical-park",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-tak-sukhothai-kamphaeng-phet-history-3",
        "placeId": "place-kamphaeng-phet-historical-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/thi-lo-su-waterfall",
      "sources": [
        {
          "id": "tat-thi-lo-su-waterfall",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/thi-lo-su-waterfall",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-sukhothai-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/sukhothai-historical-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-kamphaeng-phet-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/kamphaeng-phet-historical-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-thi-lo-su-waterfall",
          "tat-sukhothai-historical-park",
          "tat-kamphaeng-phet-historical-park"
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
    "id": "route-sukhothai-phitsanulok-phichit-river-plain",
    "slug": "sukhothai-phitsanulok-phichit-river-plain",
    "sortOrder": 17,
    "title": "สุโขทัย - พิษณุโลก - พิจิตร",
    "subtitle": "เส้นทางเชื่อม อุทยานประวัติศาสตร์สุโขทัย - วัดพระศรีรัตนมหาธาตุวรมหาวิหาร - บึงสีไฟ",
    "provinceIds": [
      "province-sukhothai",
      "province-phitsanulok",
      "province-phichit"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "historical-trip",
      "weekend-trip"
    ],
    "summary": "เชื่อม อุทยานประวัติศาสตร์สุโขทัย - วัดพระศรีรัตนมหาธาตุวรมหาวิหาร - บึงสีไฟ ใน สุโขทัย - พิษณุโลก - พิจิตร.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สุโขทัย - พิษณุโลก - พิจิตร",
        "stopIds": [
          "stop-sukhothai-phitsanulok-phichit-river-plain-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-sukhothai-phitsanulok-phichit-river-plain-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-sukhothai-phitsanulok-phichit-river-plain-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-sukhothai-phitsanulok-phichit-river-plain-1",
        "placeId": "place-sukhothai-historical-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-sukhothai-phitsanulok-phichit-river-plain-2",
        "placeId": "place-wat-phra-si-rattana-mahathat-phitsanulok",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-sukhothai-phitsanulok-phichit-river-plain-3",
        "placeId": "place-bueng-si-fai",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/sukhothai-historical-park",
      "sources": [
        {
          "id": "tat-sukhothai-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/sukhothai-historical-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-wat-phra-si-rattana-mahathat-phitsanulok",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-si-rattana-mahathat-phitsanulok",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-bueng-si-fai",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/bueng-si-fai",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-sukhothai-historical-park",
          "tat-wat-phra-si-rattana-mahathat-phitsanulok",
          "tat-bueng-si-fai"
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
    "id": "route-phitsanulok-phetchabun-khao-kho",
    "slug": "phitsanulok-phetchabun-khao-kho",
    "sortOrder": 18,
    "title": "พิษณุโลก - เพชรบูรณ์",
    "subtitle": "เส้นทางเชื่อม วัดพระศรีรัตนมหาธาตุวรมหาวิหาร - วัดพระธาตุผาซ่อนแก้ว - จุดชมวิวเขาค้อ",
    "provinceIds": [
      "province-phitsanulok",
      "province-phetchabun"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "mountain",
      "scenic-route"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม วัดพระศรีรัตนมหาธาตุวรมหาวิหาร - วัดพระธาตุผาซ่อนแก้ว - จุดชมวิวเขาค้อ ใน พิษณุโลก - เพชรบูรณ์.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "พิษณุโลก - เพชรบูรณ์",
        "stopIds": [
          "stop-phitsanulok-phetchabun-khao-kho-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phitsanulok-phetchabun-khao-kho-2",
          "stop-phitsanulok-phetchabun-khao-kho-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phitsanulok-phetchabun-khao-kho-1",
        "placeId": "place-wat-phra-si-rattana-mahathat-phitsanulok",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phitsanulok-phetchabun-khao-kho-2",
        "placeId": "place-wat-pha-sorn-kaew",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-phitsanulok-phetchabun-khao-kho-3",
        "placeId": "place-khao-kho-viewpoint",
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
    "id": "route-nakhon-sawan-uthai-thani-nature",
    "slug": "nakhon-sawan-uthai-thani-nature",
    "sortOrder": 19,
    "title": "นครสวรรค์ - อุทัยธานี",
    "subtitle": "เส้นทางเชื่อม บึงบอระเพ็ด - เขตรักษาพันธุ์สัตว์ป่าห้วยขาแข้ง",
    "provinceIds": [
      "province-nakhon-sawan",
      "province-uthai-thani"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "nature",
      "weekend-trip"
    ],
    "summary": "เชื่อม บึงบอระเพ็ด - เขตรักษาพันธุ์สัตว์ป่าห้วยขาแข้ง ใน นครสวรรค์ - อุทัยธานี.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "นครสวรรค์ - อุทัยธานี",
        "stopIds": [
          "stop-nakhon-sawan-uthai-thani-nature-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-nakhon-sawan-uthai-thani-nature-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-nakhon-sawan-uthai-thani-nature-1",
        "placeId": "place-bueng-boraphet",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-nakhon-sawan-uthai-thani-nature-2",
        "placeId": "place-huai-kha-khaeng-wildlife-sanctuary",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/bueng-boraphet",
      "sources": [
        {
          "id": "tat-bueng-boraphet",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/bueng-boraphet",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-huai-kha-khaeng-wildlife-sanctuary",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/huai-kha-khaeng-wildlife-sanctuary",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-bueng-boraphet",
          "tat-huai-kha-khaeng-wildlife-sanctuary"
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
    "id": "route-chiang-mai-lamphun-lampang-temple-run",
    "slug": "chiang-mai-lamphun-lampang-temple-run",
    "sortOrder": 20,
    "title": "เชียงใหม่ - ลำพูน - ลำปาง",
    "subtitle": "เส้นทางเชื่อม ประตูท่าแพ - วัดพระธาตุหริภุญชัยวรมหาวิหาร - วัดพระธาตุลำปางหลวง",
    "provinceIds": [
      "province-chiang-mai",
      "province-lamphun",
      "province-lampang"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "cultural",
      "weekend-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม ประตูท่าแพ - วัดพระธาตุหริภุญชัยวรมหาวิหาร - วัดพระธาตุลำปางหลวง ใน เชียงใหม่ - ลำพูน - ลำปาง.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เชียงใหม่ - ลำพูน - ลำปาง",
        "stopIds": [
          "stop-chiang-mai-lamphun-lampang-temple-run-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chiang-mai-lamphun-lampang-temple-run-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-chiang-mai-lamphun-lampang-temple-run-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chiang-mai-lamphun-lampang-temple-run-1",
        "placeId": "place-tha-phae-gate",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chiang-mai-lamphun-lampang-temple-run-2",
        "placeId": "place-wat-phra-that-hariphunchai",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-chiang-mai-lamphun-lampang-temple-run-3",
        "placeId": "place-wat-phra-that-lampang-luang",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-phra-that-hariphunchai",
      "sources": [
        {
          "id": "tat-wat-phra-that-hariphunchai",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-hariphunchai",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-wat-phra-that-lampang-luang",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-lampang-luang",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-phra-that-hariphunchai",
          "tat-wat-phra-that-lampang-luang"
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
    "id": "route-chiang-mai-lamphun-mae-hong-son-mountain",
    "slug": "chiang-mai-lamphun-mae-hong-son-mountain",
    "sortOrder": 21,
    "title": "ลำพูน - เชียงใหม่ - แม่ฮ่องสอน",
    "subtitle": "เส้นทางเชื่อม วัดพระธาตุหริภุญชัยวรมหาวิหาร - ห้วยน้ำดัง - ปายแคนยอน",
    "provinceIds": [
      "province-lamphun",
      "province-chiang-mai",
      "province-mae-hong-son"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "mountain",
      "motorcycle"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม วัดพระธาตุหริภุญชัยวรมหาวิหาร - ห้วยน้ำดัง - ปายแคนยอน ใน ลำพูน - เชียงใหม่ - แม่ฮ่องสอน.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ลำพูน - เชียงใหม่ - แม่ฮ่องสอน",
        "stopIds": [
          "stop-chiang-mai-lamphun-mae-hong-son-mountain-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chiang-mai-lamphun-mae-hong-son-mountain-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-chiang-mai-lamphun-mae-hong-son-mountain-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chiang-mai-lamphun-mae-hong-son-mountain-1",
        "placeId": "place-wat-phra-that-hariphunchai",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chiang-mai-lamphun-mae-hong-son-mountain-2",
        "placeId": "place-huai-nam-dang",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-chiang-mai-lamphun-mae-hong-son-mountain-3",
        "placeId": "place-pai-canyon",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-phra-that-hariphunchai",
      "sources": [
        {
          "id": "tat-wat-phra-that-hariphunchai",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-hariphunchai",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-phra-that-hariphunchai"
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
    "id": "route-phayao-nan-scenic-loop",
    "slug": "phayao-nan-scenic-loop",
    "sortOrder": 22,
    "title": "พะเยา - น่าน",
    "subtitle": "เส้นทางเชื่อม กว๊านพะเยา - ถนนลอยฟ้า 1256 - วัดภูมินทร์",
    "provinceIds": [
      "province-phayao",
      "province-nan"
    ],
    "region": "ภาคเหนือ",
    "tags": [
      "foundation-route",
      "scenic-route",
      "mountain"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม กว๊านพะเยา - ถนนลอยฟ้า 1256 - วัดภูมินทร์ ใน พะเยา - น่าน.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "พะเยา - น่าน",
        "stopIds": [
          "stop-phayao-nan-scenic-loop-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phayao-nan-scenic-loop-2",
          "stop-phayao-nan-scenic-loop-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phayao-nan-scenic-loop-1",
        "placeId": "place-kwan-phayao",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phayao-nan-scenic-loop-2",
        "placeId": "place-road-1256",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-phayao-nan-scenic-loop-3",
        "placeId": "place-wat-phumin",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/kwan-phayao",
      "sources": [
        {
          "id": "tat-kwan-phayao",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/kwan-phayao",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-kwan-phayao"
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
