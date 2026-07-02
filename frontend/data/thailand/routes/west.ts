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
  },
  {
    "id": "route-kanchanaburi-ratchaburi-nature-road",
    "slug": "kanchanaburi-ratchaburi-nature-road",
    "sortOrder": 57,
    "title": "กาญจนบุรี - ราชบุรี",
    "subtitle": "เส้นทางเชื่อม น้ำตกเอราวัณ - อุทยานหินเขางู",
    "provinceIds": [
      "province-kanchanaburi",
      "province-ratchaburi"
    ],
    "region": "ภาคตะวันตก",
    "tags": [
      "foundation-route",
      "scenic-route",
      "weekend-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม น้ำตกเอราวัณ - อุทยานหินเขางู ใน กาญจนบุรี - ราชบุรี.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "กาญจนบุรี - ราชบุรี",
        "stopIds": [
          "stop-kanchanaburi-ratchaburi-nature-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-kanchanaburi-ratchaburi-nature-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-kanchanaburi-ratchaburi-nature-road-1",
        "placeId": "place-erawan-waterfall",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-kanchanaburi-ratchaburi-nature-road-2",
        "placeId": "place-khao-ngu-stone-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/khao-ngu-stone-park",
      "sources": [
        {
          "id": "tat-khao-ngu-stone-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-ngu-stone-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-khao-ngu-stone-park"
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
    "id": "route-phetchaburi-prachuap-coastal-heritage",
    "slug": "phetchaburi-prachuap-coastal-heritage",
    "sortOrder": 58,
    "title": "เพชรบุรี - ประจวบคีรีขันธ์",
    "subtitle": "เส้นทางเชื่อม อุทยานประวัติศาสตร์พระนครคีรี - อ่าวมะนาว",
    "provinceIds": [
      "province-phetchaburi",
      "province-prachuap-khiri-khan"
    ],
    "region": "ภาคตะวันตก",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "historical-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม อุทยานประวัติศาสตร์พระนครคีรี - อ่าวมะนาว ใน เพชรบุรี - ประจวบคีรีขันธ์.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เพชรบุรี - ประจวบคีรีขันธ์",
        "stopIds": [
          "stop-phetchaburi-prachuap-coastal-heritage-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phetchaburi-prachuap-coastal-heritage-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phetchaburi-prachuap-coastal-heritage-1",
        "placeId": "place-phra-nakhon-khiri-historical-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phetchaburi-prachuap-coastal-heritage-2",
        "placeId": "place-ao-manao",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phra-nakhon-khiri-historical-park",
      "sources": [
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
    "id": "route-ratchaburi-samut-songkhram-community-drive",
    "slug": "ratchaburi-samut-songkhram-community-drive",
    "sortOrder": 59,
    "title": "ราชบุรี - สมุทรสงคราม",
    "subtitle": "เส้นทางเชื่อม อุทยานหินเขางู - ตลาดน้ำอัมพวา",
    "provinceIds": [
      "province-ratchaburi",
      "province-samut-songkhram"
    ],
    "region": "ภาคตะวันตก",
    "tags": [
      "foundation-route",
      "community",
      "weekend-trip"
    ],
    "summary": "เชื่อม อุทยานหินเขางู - ตลาดน้ำอัมพวา ใน ราชบุรี - สมุทรสงคราม.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ราชบุรี - สมุทรสงคราม",
        "stopIds": [
          "stop-ratchaburi-samut-songkhram-community-drive-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-ratchaburi-samut-songkhram-community-drive-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-ratchaburi-samut-songkhram-community-drive-1",
        "placeId": "place-khao-ngu-stone-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-ratchaburi-samut-songkhram-community-drive-2",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/khao-ngu-stone-park",
      "sources": [
        {
          "id": "tat-khao-ngu-stone-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-ngu-stone-park",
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
          "tat-khao-ngu-stone-park",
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
    "id": "route-kanchanaburi-phetchaburi-prachuap-western-drive",
    "slug": "kanchanaburi-phetchaburi-prachuap-western-drive",
    "sortOrder": 60,
    "title": "กาญจนบุรี - เพชรบุรี - ประจวบคีรีขันธ์",
    "subtitle": "เส้นทางเชื่อม น้ำตกเอราวัณ - อุทยานประวัติศาสตร์พระนครคีรี - อ่าวมะนาว",
    "provinceIds": [
      "province-kanchanaburi",
      "province-phetchaburi",
      "province-prachuap-khiri-khan"
    ],
    "region": "ภาคตะวันตก",
    "tags": [
      "foundation-route",
      "scenic-route",
      "coastal-drive"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม น้ำตกเอราวัณ - อุทยานประวัติศาสตร์พระนครคีรี - อ่าวมะนาว ใน กาญจนบุรี - เพชรบุรี - ประจวบคีรีขันธ์.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "กาญจนบุรี - เพชรบุรี - ประจวบคีรีขันธ์",
        "stopIds": [
          "stop-kanchanaburi-phetchaburi-prachuap-western-drive-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-kanchanaburi-phetchaburi-prachuap-western-drive-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-kanchanaburi-phetchaburi-prachuap-western-drive-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-kanchanaburi-phetchaburi-prachuap-western-drive-1",
        "placeId": "place-erawan-waterfall",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-kanchanaburi-phetchaburi-prachuap-western-drive-2",
        "placeId": "place-phra-nakhon-khiri-historical-park",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-kanchanaburi-phetchaburi-prachuap-western-drive-3",
        "placeId": "place-ao-manao",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phra-nakhon-khiri-historical-park",
      "sources": [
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
    "id": "route-prachuap-chumphon-surat-thani-southbound",
    "slug": "prachuap-chumphon-surat-thani-southbound",
    "sortOrder": 61,
    "title": "ประจวบคีรีขันธ์ - ชุมพร - สุราษฎร์ธานี",
    "subtitle": "เส้นทางเชื่อม เขาช่องกระจก - จุดชมวิวชายฝั่งชุมพร - อุทยานแห่งชาติเขาสก",
    "provinceIds": [
      "province-prachuap-khiri-khan",
      "province-chumphon",
      "province-surat-thani"
    ],
    "region": "ภาคตะวันตก",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "national-park"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม เขาช่องกระจก - จุดชมวิวชายฝั่งชุมพร - อุทยานแห่งชาติเขาสก ใน ประจวบคีรีขันธ์ - ชุมพร - สุราษฎร์ธานี.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ประจวบคีรีขันธ์ - ชุมพร - สุราษฎร์ธานี",
        "stopIds": [
          "stop-prachuap-chumphon-surat-thani-southbound-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-prachuap-chumphon-surat-thani-southbound-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-prachuap-chumphon-surat-thani-southbound-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-prachuap-chumphon-surat-thani-southbound-1",
        "placeId": "place-khao-chong-krachok",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-prachuap-chumphon-surat-thani-southbound-2",
        "placeId": "place-chumphon-cabana-viewpoint",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-prachuap-chumphon-surat-thani-southbound-3",
        "placeId": "place-khao-sok-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/khao-sok-national-park",
      "sources": [
        {
          "id": "tat-khao-sok-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-sok-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-khao-sok-national-park"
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
