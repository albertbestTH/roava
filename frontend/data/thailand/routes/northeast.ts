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
  },
  {
    "id": "route-khon-kaen-kalasin-dinosaur-road",
    "slug": "khon-kaen-kalasin-dinosaur-road",
    "sortOrder": 23,
    "title": "ขอนแก่น - กาฬสินธุ์",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติภูเวียง - พิพิธภัณฑ์สิรินธร",
    "provinceIds": [
      "province-khon-kaen",
      "province-kalasin"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "national-park",
      "museum"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติภูเวียง - พิพิธภัณฑ์สิรินธร ใน ขอนแก่น - กาฬสินธุ์.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ขอนแก่น - กาฬสินธุ์",
        "stopIds": [
          "stop-khon-kaen-kalasin-dinosaur-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-khon-kaen-kalasin-dinosaur-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-khon-kaen-kalasin-dinosaur-road-1",
        "placeId": "place-phu-wiang-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-khon-kaen-kalasin-dinosaur-road-2",
        "placeId": "place-sirindhorn-museum",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phu-wiang-national-park",
      "sources": [
        {
          "id": "tat-phu-wiang-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phu-wiang-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-sirindhorn-museum",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/sirindhorn-museum",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phu-wiang-national-park",
          "tat-sirindhorn-museum"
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
    "id": "route-loei-nong-khai-bueng-kan-mekong",
    "slug": "loei-nong-khai-bueng-kan-mekong",
    "sortOrder": 24,
    "title": "เลย - หนองคาย - บึงกาฬ",
    "subtitle": "เส้นทางเชื่อม ภูเรือ - สกายวอล์คเชียงคาน - ศาลาแก้วกู่ - หินสามวาฬ",
    "provinceIds": [
      "province-loei",
      "province-nong-khai",
      "province-bueng-kan"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "mekong",
      "scenic-route"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม ภูเรือ - สกายวอล์คเชียงคาน - ศาลาแก้วกู่ - หินสามวาฬ ใน เลย - หนองคาย - บึงกาฬ.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เลย - หนองคาย - บึงกาฬ",
        "stopIds": [
          "stop-loei-nong-khai-bueng-kan-mekong-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-loei-nong-khai-bueng-kan-mekong-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-loei-nong-khai-bueng-kan-mekong-3",
          "stop-loei-nong-khai-bueng-kan-mekong-4"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-loei-nong-khai-bueng-kan-mekong-1",
        "placeId": "place-phu-ruea",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-loei-nong-khai-bueng-kan-mekong-2",
        "placeId": "place-skywalk-chiang-khan",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-loei-nong-khai-bueng-kan-mekong-3",
        "placeId": "place-sala-keoku",
        "order": 3,
        "dayNumber": 3
      },
      {
        "id": "stop-loei-nong-khai-bueng-kan-mekong-4",
        "placeId": "place-hin-sam-wan",
        "order": 4,
        "dayNumber": 3
      }
    ],
    "readyToGoItems": [],
    "verification": {
      "status": "needs_check",
      "lastVerifiedAt": "2026-07-02T08:00:00+07:00",
      "verifiedBy": "Roava foundation data",
      "sourceLabel": "Existing place provenance records",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/sala-keoku",
      "sources": [
        {
          "id": "tat-sala-keoku",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/sala-keoku",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-hin-sam-wan",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/hin-sam-wan",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-sala-keoku",
          "tat-hin-sam-wan"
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
    "id": "route-udon-thani-nong-khai-culture",
    "slug": "udon-thani-nong-khai-culture",
    "sortOrder": 25,
    "title": "อุดรธานี - หนองคาย",
    "subtitle": "เส้นทางเชื่อม แหล่งโบราณคดีบ้านเชียง - ศาลาแก้วกู่",
    "provinceIds": [
      "province-udon-thani",
      "province-nong-khai"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "cultural",
      "weekend-trip"
    ],
    "summary": "เชื่อม แหล่งโบราณคดีบ้านเชียง - ศาลาแก้วกู่ ใน อุดรธานี - หนองคาย.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "อุดรธานี - หนองคาย",
        "stopIds": [
          "stop-udon-thani-nong-khai-culture-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-udon-thani-nong-khai-culture-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-udon-thani-nong-khai-culture-1",
        "placeId": "place-ban-chiang-archaeological-site",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-udon-thani-nong-khai-culture-2",
        "placeId": "place-sala-keoku",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/ban-chiang-archaeological-site",
      "sources": [
        {
          "id": "tat-ban-chiang-archaeological-site",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ban-chiang-archaeological-site",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-sala-keoku",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/sala-keoku",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-ban-chiang-archaeological-site",
          "tat-sala-keoku"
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
    "id": "route-nakhon-phanom-mukdahan-river-road",
    "slug": "nakhon-phanom-mukdahan-river-road",
    "sortOrder": 26,
    "title": "นครพนม - มุกดาหาร",
    "subtitle": "เส้นทางเชื่อม วัดพระธาตุพนมวรมหาวิหาร - อุทยานแห่งชาติภูผาเทิบ",
    "provinceIds": [
      "province-nakhon-phanom",
      "province-mukdahan"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "mekong",
      "national-park"
    ],
    "summary": "เชื่อม วัดพระธาตุพนมวรมหาวิหาร - อุทยานแห่งชาติภูผาเทิบ ใน นครพนม - มุกดาหาร.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "นครพนม - มุกดาหาร",
        "stopIds": [
          "stop-nakhon-phanom-mukdahan-river-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-nakhon-phanom-mukdahan-river-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-nakhon-phanom-mukdahan-river-road-1",
        "placeId": "place-wat-phra-that-phanom",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-nakhon-phanom-mukdahan-river-road-2",
        "placeId": "place-phu-pha-thoep-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-phra-that-phanom",
      "sources": [
        {
          "id": "tat-wat-phra-that-phanom",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-phanom",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phu-pha-thoep-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phu-pha-thoep-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-phra-that-phanom",
          "tat-phu-pha-thoep-national-park"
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
    "id": "route-sakon-nakhon-nakhon-phanom-phu-phan",
    "slug": "sakon-nakhon-nakhon-phanom-phu-phan",
    "sortOrder": 27,
    "title": "สกลนคร - นครพนม",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติภูพาน - วัดพระธาตุพนมวรมหาวิหาร",
    "provinceIds": [
      "province-sakon-nakhon",
      "province-nakhon-phanom"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "national-park",
      "cultural"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติภูพาน - วัดพระธาตุพนมวรมหาวิหาร ใน สกลนคร - นครพนม.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สกลนคร - นครพนม",
        "stopIds": [
          "stop-sakon-nakhon-nakhon-phanom-phu-phan-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-sakon-nakhon-nakhon-phanom-phu-phan-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-sakon-nakhon-nakhon-phanom-phu-phan-1",
        "placeId": "place-phu-phan-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-sakon-nakhon-nakhon-phanom-phu-phan-2",
        "placeId": "place-wat-phra-that-phanom",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phu-phan-national-park",
      "sources": [
        {
          "id": "tat-phu-phan-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phu-phan-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-wat-phra-that-phanom",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-that-phanom",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phu-phan-national-park",
          "tat-wat-phra-that-phanom"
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
    "id": "route-roi-et-maha-sarakham-kalasin-culture",
    "slug": "roi-et-maha-sarakham-kalasin-culture",
    "sortOrder": 28,
    "title": "ร้อยเอ็ด - มหาสารคาม - กาฬสินธุ์",
    "subtitle": "เส้นทางเชื่อม พระมหาเจดีย์ชัยมงคล - พระธาตุนาดูน - พิพิธภัณฑ์สิรินธร",
    "provinceIds": [
      "province-roi-et",
      "province-maha-sarakham",
      "province-kalasin"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "cultural",
      "museum"
    ],
    "summary": "เชื่อม พระมหาเจดีย์ชัยมงคล - พระธาตุนาดูน - พิพิธภัณฑ์สิรินธร ใน ร้อยเอ็ด - มหาสารคาม - กาฬสินธุ์.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ร้อยเอ็ด - มหาสารคาม - กาฬสินธุ์",
        "stopIds": [
          "stop-roi-et-maha-sarakham-kalasin-culture-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-roi-et-maha-sarakham-kalasin-culture-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-roi-et-maha-sarakham-kalasin-culture-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-roi-et-maha-sarakham-kalasin-culture-1",
        "placeId": "place-phra-maha-chedi-chai-mongkhon",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-roi-et-maha-sarakham-kalasin-culture-2",
        "placeId": "place-phra-that-na-dun",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-roi-et-maha-sarakham-kalasin-culture-3",
        "placeId": "place-sirindhorn-museum",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phra-maha-chedi-chai-mongkhon",
      "sources": [
        {
          "id": "tat-phra-maha-chedi-chai-mongkhon",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-maha-chedi-chai-mongkhon",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-that-na-dun",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-that-na-dun",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-sirindhorn-museum",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/sirindhorn-museum",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phra-maha-chedi-chai-mongkhon",
          "tat-phra-that-na-dun",
          "tat-sirindhorn-museum"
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
    "id": "route-buri-ram-surin-si-sa-ket-khmer-sites",
    "slug": "buri-ram-surin-si-sa-ket-khmer-sites",
    "sortOrder": 29,
    "title": "บุรีรัมย์ - สุรินทร์ - ศรีสะเกษ",
    "subtitle": "เส้นทางเชื่อม อุทยานประวัติศาสตร์พนมรุ้ง - ปราสาทศีขรภูมิ - อุทยานแห่งชาติเขาพระวิหาร",
    "provinceIds": [
      "province-buri-ram",
      "province-surin",
      "province-si-sa-ket"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "historical-trip",
      "cultural"
    ],
    "summary": "เชื่อม อุทยานประวัติศาสตร์พนมรุ้ง - ปราสาทศีขรภูมิ - อุทยานแห่งชาติเขาพระวิหาร ใน บุรีรัมย์ - สุรินทร์ - ศรีสะเกษ.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "บุรีรัมย์ - สุรินทร์ - ศรีสะเกษ",
        "stopIds": [
          "stop-buri-ram-surin-si-sa-ket-khmer-sites-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-buri-ram-surin-si-sa-ket-khmer-sites-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-buri-ram-surin-si-sa-ket-khmer-sites-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-buri-ram-surin-si-sa-ket-khmer-sites-1",
        "placeId": "place-phanom-rung-historical-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-buri-ram-surin-si-sa-ket-khmer-sites-2",
        "placeId": "place-prasat-sikhoraphum",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-buri-ram-surin-si-sa-ket-khmer-sites-3",
        "placeId": "place-khao-phra-wihan-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phanom-rung-historical-park",
      "sources": [
        {
          "id": "tat-phanom-rung-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phanom-rung-historical-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-prasat-sikhoraphum",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/prasat-sikhoraphum",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-khao-phra-wihan-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-phra-wihan-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phanom-rung-historical-park",
          "tat-prasat-sikhoraphum",
          "tat-khao-phra-wihan-national-park"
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
    "id": "route-nakhon-ratchasima-chaiyaphum-national-parks",
    "slug": "nakhon-ratchasima-chaiyaphum-national-parks",
    "sortOrder": 30,
    "title": "นครราชสีมา - ชัยภูมิ",
    "subtitle": "เส้นทางเชื่อม จุดชมวิวเขาใหญ่ - อุทยานแห่งชาติป่าหินงาม",
    "provinceIds": [
      "province-nakhon-ratchasima",
      "province-chaiyaphum"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "national-park",
      "weekend-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม จุดชมวิวเขาใหญ่ - อุทยานแห่งชาติป่าหินงาม ใน นครราชสีมา - ชัยภูมิ.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "นครราชสีมา - ชัยภูมิ",
        "stopIds": [
          "stop-nakhon-ratchasima-chaiyaphum-national-parks-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-nakhon-ratchasima-chaiyaphum-national-parks-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-nakhon-ratchasima-chaiyaphum-national-parks-1",
        "placeId": "place-khao-yai-viewpoint",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-nakhon-ratchasima-chaiyaphum-national-parks-2",
        "placeId": "place-pa-hin-ngam-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/pa-hin-ngam-national-park",
      "sources": [
        {
          "id": "tat-pa-hin-ngam-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/pa-hin-ngam-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-pa-hin-ngam-national-park"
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
    "id": "route-ubon-yasothon-amnat-charoen-temple-road",
    "slug": "ubon-yasothon-amnat-charoen-temple-road",
    "sortOrder": 31,
    "title": "อุบลราชธานี - ยโสธร - อำนาจเจริญ",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติผาแต้ม - พระธาตุก่องข้าวน้อย - พระมงคลมิ่งเมือง",
    "provinceIds": [
      "province-ubon-ratchathani",
      "province-yasothon",
      "province-amnat-charoen"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "national-park",
      "cultural"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติผาแต้ม - พระธาตุก่องข้าวน้อย - พระมงคลมิ่งเมือง ใน อุบลราชธานี - ยโสธร - อำนาจเจริญ.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "อุบลราชธานี - ยโสธร - อำนาจเจริญ",
        "stopIds": [
          "stop-ubon-yasothon-amnat-charoen-temple-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-ubon-yasothon-amnat-charoen-temple-road-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-ubon-yasothon-amnat-charoen-temple-road-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-ubon-yasothon-amnat-charoen-temple-road-1",
        "placeId": "place-pha-taem-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-ubon-yasothon-amnat-charoen-temple-road-2",
        "placeId": "place-phra-that-kong-khao-noi",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-ubon-yasothon-amnat-charoen-temple-road-3",
        "placeId": "place-phra-mongkhon-ming-mueang",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/pha-taem-national-park",
      "sources": [
        {
          "id": "tat-pha-taem-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/pha-taem-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-that-kong-khao-noi",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-that-kong-khao-noi",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-mongkhon-ming-mueang",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-mongkhon-ming-mueang",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-pha-taem-national-park",
          "tat-phra-that-kong-khao-noi",
          "tat-phra-mongkhon-ming-mueang"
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
    "id": "route-nong-bua-lam-phu-udon-thani-history",
    "slug": "nong-bua-lam-phu-udon-thani-history",
    "sortOrder": 32,
    "title": "หนองบัวลำภู - อุดรธานี",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติภูเก้า-ภูพานคำ - แหล่งโบราณคดีบ้านเชียง",
    "provinceIds": [
      "province-nong-bua-lam-phu",
      "province-udon-thani"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "national-park",
      "historical-trip"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติภูเก้า-ภูพานคำ - แหล่งโบราณคดีบ้านเชียง ใน หนองบัวลำภู - อุดรธานี.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "หนองบัวลำภู - อุดรธานี",
        "stopIds": [
          "stop-nong-bua-lam-phu-udon-thani-history-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-nong-bua-lam-phu-udon-thani-history-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-nong-bua-lam-phu-udon-thani-history-1",
        "placeId": "place-phu-kao-phu-phan-kham-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-nong-bua-lam-phu-udon-thani-history-2",
        "placeId": "place-ban-chiang-archaeological-site",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phu-kao-phu-phan-kham-national-park",
      "sources": [
        {
          "id": "tat-phu-kao-phu-phan-kham-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phu-kao-phu-phan-kham-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-ban-chiang-archaeological-site",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ban-chiang-archaeological-site",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phu-kao-phu-phan-kham-national-park",
          "tat-ban-chiang-archaeological-site"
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
    "id": "route-loei-chaiyaphum-mountain-road",
    "slug": "loei-chaiyaphum-mountain-road",
    "sortOrder": 33,
    "title": "เลย - ชัยภูมิ",
    "subtitle": "เส้นทางเชื่อม ภูเรือ - อุทยานแห่งชาติป่าหินงาม",
    "provinceIds": [
      "province-loei",
      "province-chaiyaphum"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "mountain",
      "scenic-route"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม ภูเรือ - อุทยานแห่งชาติป่าหินงาม ใน เลย - ชัยภูมิ.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "เลย - ชัยภูมิ",
        "stopIds": [
          "stop-loei-chaiyaphum-mountain-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-loei-chaiyaphum-mountain-road-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-loei-chaiyaphum-mountain-road-1",
        "placeId": "place-phu-ruea",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-loei-chaiyaphum-mountain-road-2",
        "placeId": "place-pa-hin-ngam-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/pa-hin-ngam-national-park",
      "sources": [
        {
          "id": "tat-pa-hin-ngam-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/pa-hin-ngam-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-pa-hin-ngam-national-park"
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
    "id": "route-khon-kaen-maha-sarakham-roi-et-culture",
    "slug": "khon-kaen-maha-sarakham-roi-et-culture",
    "sortOrder": 34,
    "title": "ขอนแก่น - มหาสารคาม - ร้อยเอ็ด",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติภูเวียง - พระธาตุนาดูน - พระมหาเจดีย์ชัยมงคล",
    "provinceIds": [
      "province-khon-kaen",
      "province-maha-sarakham",
      "province-roi-et"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "cultural",
      "weekend-trip"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติภูเวียง - พระธาตุนาดูน - พระมหาเจดีย์ชัยมงคล ใน ขอนแก่น - มหาสารคาม - ร้อยเอ็ด.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ขอนแก่น - มหาสารคาม - ร้อยเอ็ด",
        "stopIds": [
          "stop-khon-kaen-maha-sarakham-roi-et-culture-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-khon-kaen-maha-sarakham-roi-et-culture-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-khon-kaen-maha-sarakham-roi-et-culture-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-khon-kaen-maha-sarakham-roi-et-culture-1",
        "placeId": "place-phu-wiang-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-khon-kaen-maha-sarakham-roi-et-culture-2",
        "placeId": "place-phra-that-na-dun",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-khon-kaen-maha-sarakham-roi-et-culture-3",
        "placeId": "place-phra-maha-chedi-chai-mongkhon",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/phu-wiang-national-park",
      "sources": [
        {
          "id": "tat-phu-wiang-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phu-wiang-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-that-na-dun",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-that-na-dun",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phra-maha-chedi-chai-mongkhon",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phra-maha-chedi-chai-mongkhon",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-phu-wiang-national-park",
          "tat-phra-that-na-dun",
          "tat-phra-maha-chedi-chai-mongkhon"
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
    "id": "route-surin-buri-ram-historical-route",
    "slug": "surin-buri-ram-historical-route",
    "sortOrder": 35,
    "title": "สุรินทร์ - บุรีรัมย์",
    "subtitle": "เส้นทางเชื่อม ปราสาทศีขรภูมิ - อุทยานประวัติศาสตร์พนมรุ้ง",
    "provinceIds": [
      "province-surin",
      "province-buri-ram"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "historical-trip",
      "cultural"
    ],
    "summary": "เชื่อม ปราสาทศีขรภูมิ - อุทยานประวัติศาสตร์พนมรุ้ง ใน สุรินทร์ - บุรีรัมย์.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สุรินทร์ - บุรีรัมย์",
        "stopIds": [
          "stop-surin-buri-ram-historical-route-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-surin-buri-ram-historical-route-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-surin-buri-ram-historical-route-1",
        "placeId": "place-prasat-sikhoraphum",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-surin-buri-ram-historical-route-2",
        "placeId": "place-phanom-rung-historical-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/prasat-sikhoraphum",
      "sources": [
        {
          "id": "tat-prasat-sikhoraphum",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/prasat-sikhoraphum",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-phanom-rung-historical-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/phanom-rung-historical-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-prasat-sikhoraphum",
          "tat-phanom-rung-historical-park"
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
    "id": "route-ubon-si-sa-ket-border-park",
    "slug": "ubon-si-sa-ket-border-park",
    "sortOrder": 36,
    "title": "อุบลราชธานี - ศรีสะเกษ",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติผาแต้ม - อุทยานแห่งชาติเขาพระวิหาร",
    "provinceIds": [
      "province-ubon-ratchathani",
      "province-si-sa-ket"
    ],
    "region": "ภาคตะวันออกเฉียงเหนือ",
    "tags": [
      "foundation-route",
      "national-park",
      "scenic-route"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติผาแต้ม - อุทยานแห่งชาติเขาพระวิหาร ใน อุบลราชธานี - ศรีสะเกษ.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "อุบลราชธานี - ศรีสะเกษ",
        "stopIds": [
          "stop-ubon-si-sa-ket-border-park-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-ubon-si-sa-ket-border-park-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-ubon-si-sa-ket-border-park-1",
        "placeId": "place-pha-taem-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-ubon-si-sa-ket-border-park-2",
        "placeId": "place-khao-phra-wihan-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/pha-taem-national-park",
      "sources": [
        {
          "id": "tat-pha-taem-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/pha-taem-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-khao-phra-wihan-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-phra-wihan-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-pha-taem-national-park",
          "tat-khao-phra-wihan-national-park"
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
