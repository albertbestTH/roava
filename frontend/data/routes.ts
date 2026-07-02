import type { Route } from "@/types/route";

export const routes: Route[] = [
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
