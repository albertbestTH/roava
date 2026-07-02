import type { Place } from "@/types/place";

export const angThongPlaces: Place[] = [
  {
    "id": "place-wat-muang",
    "slug": "wat-muang",
    "nameTh": "วัดม่วง",
    "nameEn": "Wat Muang",
    "provinceId": "province-ang-thong",
    "category": "temple",
    "tags": [
      "anchor-destination"
    ],
    "galleryImageUrls": [],
    "contactUrl": "https://www.tourismthailand.org/Attraction/wat-muang",
    "verification": {
      "status": "verified",
      "lastVerifiedAt": "2026-07-02",
      "verifiedBy": "Codex",
      "sourceLabel": "Tourism Authority of Thailand",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/wat-muang",
      "sources": [
        {
          "id": "tat-wat-muang",
          "label": "Tourism Authority of Thailand attraction page",
          "type": "official",
          "url": "https://www.tourismthailand.org/Attraction/wat-muang",
          "retrievedAt": "2026-07-02"
        }
      ],
      "provenance": {
        "sourceIds": [
          "tat-wat-muang"
        ],
        "confidence": "medium",
        "reviewedAt": "2026-07-02",
        "reviewedBy": "Codex",
        "note": "Anchor destination name and province relationship are sourced from the linked official attraction source. Optional details are intentionally left blank unless verified."
      }
    },
    "isPublished": true
  }
];
