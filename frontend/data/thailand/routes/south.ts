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
  },
  {
    "id": "route-chumphon-ranong-surat-thani-crossing",
    "slug": "chumphon-ranong-surat-thani-crossing",
    "sortOrder": 62,
    "title": "ชุมพร - ระนอง - สุราษฎร์ธานี",
    "subtitle": "เส้นทางเชื่อม จุดชมวิวชายฝั่งชุมพร - บ่อน้ำร้อนรักษะวาริน - อุทยานแห่งชาติเขาสก",
    "provinceIds": [
      "province-chumphon",
      "province-ranong",
      "province-surat-thani"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "national-park"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม จุดชมวิวชายฝั่งชุมพร - บ่อน้ำร้อนรักษะวาริน - อุทยานแห่งชาติเขาสก ใน ชุมพร - ระนอง - สุราษฎร์ธานี.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ชุมพร - ระนอง - สุราษฎร์ธานี",
        "stopIds": [
          "stop-chumphon-ranong-surat-thani-crossing-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-chumphon-ranong-surat-thani-crossing-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-chumphon-ranong-surat-thani-crossing-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-chumphon-ranong-surat-thani-crossing-1",
        "placeId": "place-chumphon-cabana-viewpoint",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-chumphon-ranong-surat-thani-crossing-2",
        "placeId": "place-ranong-hot-spring",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-chumphon-ranong-surat-thani-crossing-3",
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
  },
  {
    "id": "route-krabi-phang-nga-phuket-andaman-icons",
    "slug": "krabi-phang-nga-phuket-andaman-icons",
    "sortOrder": 63,
    "title": "กระบี่ - พังงา - ภูเก็ต",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี - เสม็ดนางชี - เมืองเก่าภูเก็ต",
    "provinceIds": [
      "province-krabi",
      "province-phang-nga",
      "province-phuket"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "andaman"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี - เสม็ดนางชี - เมืองเก่าภูเก็ต ใน กระบี่ - พังงา - ภูเก็ต.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "กระบี่ - พังงา - ภูเก็ต",
        "stopIds": [
          "stop-krabi-phang-nga-phuket-andaman-icons-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-krabi-phang-nga-phuket-andaman-icons-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-krabi-phang-nga-phuket-andaman-icons-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-krabi-phang-nga-phuket-andaman-icons-1",
        "placeId": "place-hat-noppharat-thara-mu-ko-phi-phi-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-krabi-phang-nga-phuket-andaman-icons-2",
        "placeId": "place-samet-nangshe-viewpoint",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-krabi-phang-nga-phuket-andaman-icons-3",
        "placeId": "place-phuket-old-town",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/hat-noppharat-thara-mu-ko-phi-phi-national-park",
      "sources": [
        {
          "id": "tat-hat-noppharat-thara-mu-ko-phi-phi-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/hat-noppharat-thara-mu-ko-phi-phi-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-hat-noppharat-thara-mu-ko-phi-phi-national-park"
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
    "id": "route-surat-thani-nakhon-si-thammarat-nature-temple",
    "slug": "surat-thani-nakhon-si-thammarat-nature-temple",
    "sortOrder": 64,
    "title": "สุราษฎร์ธานี - นครศรีธรรมราช",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติเขาสก - วัดพระมหาธาตุวรมหาวิหาร",
    "provinceIds": [
      "province-surat-thani",
      "province-nakhon-si-thammarat"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "national-park",
      "cultural"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติเขาสก - วัดพระมหาธาตุวรมหาวิหาร ใน สุราษฎร์ธานี - นครศรีธรรมราช.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สุราษฎร์ธานี - นครศรีธรรมราช",
        "stopIds": [
          "stop-surat-thani-nakhon-si-thammarat-nature-temple-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-surat-thani-nakhon-si-thammarat-nature-temple-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-surat-thani-nakhon-si-thammarat-nature-temple-1",
        "placeId": "place-khao-sok-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-surat-thani-nakhon-si-thammarat-nature-temple-2",
        "placeId": "place-wat-phra-mahathat-woramahawihan",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/khao-sok-national-park",
      "sources": [
        {
          "id": "tat-khao-sok-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/khao-sok-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-wat-phra-mahathat-woramahawihan",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-phra-mahathat-woramahawihan",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-khao-sok-national-park",
          "tat-wat-phra-mahathat-woramahawihan"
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
    "id": "route-trang-satun-national-park-coast",
    "slug": "trang-satun-national-park-coast",
    "sortOrder": 65,
    "title": "ตรัง - สตูล",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติหาดเจ้าไหม - อุทยานแห่งชาติตะรุเตา",
    "provinceIds": [
      "province-trang",
      "province-satun"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "national-park"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติหาดเจ้าไหม - อุทยานแห่งชาติตะรุเตา ใน ตรัง - สตูล.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ตรัง - สตูล",
        "stopIds": [
          "stop-trang-satun-national-park-coast-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-trang-satun-national-park-coast-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-trang-satun-national-park-coast-1",
        "placeId": "place-hat-chao-mai-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-trang-satun-national-park-coast-2",
        "placeId": "place-tarutao-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/hat-chao-mai-national-park",
      "sources": [
        {
          "id": "tat-hat-chao-mai-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/hat-chao-mai-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-tarutao-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/tarutao-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-hat-chao-mai-national-park",
          "tat-tarutao-national-park"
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
    "id": "route-songkhla-pattani-narathiwat-cultural-coast",
    "slug": "songkhla-pattani-narathiwat-cultural-coast",
    "sortOrder": 66,
    "title": "สงขลา - ปัตตานี - นราธิวาส",
    "subtitle": "เส้นทางเชื่อม หาดสมิหลา - มัสยิดกรือเซะ - อุทยานแห่งชาติอ่าวมะนาว-เขาตันหยง",
    "provinceIds": [
      "province-songkhla",
      "province-pattani",
      "province-narathiwat"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "cultural"
    ],
    "summary": "เชื่อม หาดสมิหลา - มัสยิดกรือเซะ - อุทยานแห่งชาติอ่าวมะนาว-เขาตันหยง ใน สงขลา - ปัตตานี - นราธิวาส.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "สงขลา - ปัตตานี - นราธิวาส",
        "stopIds": [
          "stop-songkhla-pattani-narathiwat-cultural-coast-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-songkhla-pattani-narathiwat-cultural-coast-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-songkhla-pattani-narathiwat-cultural-coast-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-songkhla-pattani-narathiwat-cultural-coast-1",
        "placeId": "place-samila-beach",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-songkhla-pattani-narathiwat-cultural-coast-2",
        "placeId": "place-krue-se-mosque",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-songkhla-pattani-narathiwat-cultural-coast-3",
        "placeId": "place-ao-manao-khao-tanyong-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/samila-beach",
      "sources": [
        {
          "id": "tat-samila-beach",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/samila-beach",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-krue-se-mosque",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/krue-se-mosque",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-ao-manao-khao-tanyong-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ao-manao-khao-tanyong-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-samila-beach",
          "tat-krue-se-mosque",
          "tat-ao-manao-khao-tanyong-national-park"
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
    "id": "route-phatthalung-songkhla-lake-coast",
    "slug": "phatthalung-songkhla-lake-coast",
    "sortOrder": 67,
    "title": "พัทลุง - สงขลา",
    "subtitle": "เส้นทางเชื่อม ทะเลน้อย - หาดสมิหลา",
    "provinceIds": [
      "province-phatthalung",
      "province-songkhla"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "scenic-route",
      "coastal-drive"
    ],
    "summary": "เชื่อม ทะเลน้อย - หาดสมิหลา ใน พัทลุง - สงขลา.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "พัทลุง - สงขลา",
        "stopIds": [
          "stop-phatthalung-songkhla-lake-coast-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phatthalung-songkhla-lake-coast-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phatthalung-songkhla-lake-coast-1",
        "placeId": "place-thale-noi",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phatthalung-songkhla-lake-coast-2",
        "placeId": "place-samila-beach",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/thale-noi",
      "sources": [
        {
          "id": "tat-thale-noi",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/thale-noi",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-samila-beach",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/samila-beach",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-thale-noi",
          "tat-samila-beach"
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
    "id": "route-yala-narathiwat-southern-parks",
    "slug": "yala-narathiwat-southern-parks",
    "sortOrder": 68,
    "title": "ยะลา - นราธิวาส",
    "subtitle": "เส้นทางเชื่อม อุทยานแห่งชาติบางลาง - อุทยานแห่งชาติอ่าวมะนาว-เขาตันหยง",
    "provinceIds": [
      "province-yala",
      "province-narathiwat"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "national-park",
      "scenic-route"
    ],
    "summary": "เชื่อม อุทยานแห่งชาติบางลาง - อุทยานแห่งชาติอ่าวมะนาว-เขาตันหยง ใน ยะลา - นราธิวาส.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ยะลา - นราธิวาส",
        "stopIds": [
          "stop-yala-narathiwat-southern-parks-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-yala-narathiwat-southern-parks-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-yala-narathiwat-southern-parks-1",
        "placeId": "place-bang-lang-national-park",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-yala-narathiwat-southern-parks-2",
        "placeId": "place-ao-manao-khao-tanyong-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/bang-lang-national-park",
      "sources": [
        {
          "id": "tat-bang-lang-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/bang-lang-national-park",
          "retrievedAt": "2026-07-02"
        },
        {
          "id": "tat-ao-manao-khao-tanyong-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/ao-manao-khao-tanyong-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-bang-lang-national-park",
          "tat-ao-manao-khao-tanyong-national-park"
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
    "id": "route-ranong-phang-nga-krabi-andaman-road",
    "slug": "ranong-phang-nga-krabi-andaman-road",
    "sortOrder": 69,
    "title": "ระนอง - พังงา - กระบี่",
    "subtitle": "เส้นทางเชื่อม บ่อน้ำร้อนรักษะวาริน - เสม็ดนางชี - อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี",
    "provinceIds": [
      "province-ranong",
      "province-phang-nga",
      "province-krabi"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "andaman"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม บ่อน้ำร้อนรักษะวาริน - เสม็ดนางชี - อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี ใน ระนอง - พังงา - กระบี่.",
    "durationDays": 3,
    "durationNights": 2,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ระนอง - พังงา - กระบี่",
        "stopIds": [
          "stop-ranong-phang-nga-krabi-andaman-road-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-ranong-phang-nga-krabi-andaman-road-2"
        ]
      },
      {
        "dayNumber": 3,
        "title": "ต่อเส้นทางวันที่ 3",
        "stopIds": [
          "stop-ranong-phang-nga-krabi-andaman-road-3"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-ranong-phang-nga-krabi-andaman-road-1",
        "placeId": "place-ranong-hot-spring",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-ranong-phang-nga-krabi-andaman-road-2",
        "placeId": "place-samet-nangshe-viewpoint",
        "order": 2,
        "dayNumber": 2
      },
      {
        "id": "stop-ranong-phang-nga-krabi-andaman-road-3",
        "placeId": "place-hat-noppharat-thara-mu-ko-phi-phi-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/hat-noppharat-thara-mu-ko-phi-phi-national-park",
      "sources": [
        {
          "id": "tat-hat-noppharat-thara-mu-ko-phi-phi-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/hat-noppharat-thara-mu-ko-phi-phi-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-hat-noppharat-thara-mu-ko-phi-phi-national-park"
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
    "id": "route-phuket-krabi-andaman-weekend",
    "slug": "phuket-krabi-andaman-weekend",
    "sortOrder": 70,
    "title": "ภูเก็ต - กระบี่",
    "subtitle": "เส้นทางเชื่อม เมืองเก่าภูเก็ต - อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี",
    "provinceIds": [
      "province-phuket",
      "province-krabi"
    ],
    "region": "ภาคใต้",
    "tags": [
      "foundation-route",
      "coastal-drive",
      "weekend-trip"
    ],
    "coverImageUrl": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=85",
    "summary": "เชื่อม เมืองเก่าภูเก็ต - อุทยานแห่งชาติหาดนพรัตน์ธารา-หมู่เกาะพีพี ใน ภูเก็ต - กระบี่.",
    "durationDays": 2,
    "durationNights": 1,
    "recommendedVehicleTypes": [
      "motorcycle",
      "car"
    ],
    "days": [
      {
        "dayNumber": 1,
        "title": "ภูเก็ต - กระบี่",
        "stopIds": [
          "stop-phuket-krabi-andaman-weekend-1"
        ]
      },
      {
        "dayNumber": 2,
        "title": "ต่อเส้นทางวันที่ 2",
        "stopIds": [
          "stop-phuket-krabi-andaman-weekend-2"
        ]
      }
    ],
    "stops": [
      {
        "id": "stop-phuket-krabi-andaman-weekend-1",
        "placeId": "place-phuket-old-town",
        "order": 1,
        "dayNumber": 1
      },
      {
        "id": "stop-phuket-krabi-andaman-weekend-2",
        "placeId": "place-hat-noppharat-thara-mu-ko-phi-phi-national-park",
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
      "sourceUrl": "https://www.tourismthailand.org/Attraction/hat-noppharat-thara-mu-ko-phi-phi-national-park",
      "sources": [
        {
          "id": "tat-hat-noppharat-thara-mu-ko-phi-phi-national-park",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/hat-noppharat-thara-mu-ko-phi-phi-national-park",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-hat-noppharat-thara-mu-ko-phi-phi-national-park"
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
