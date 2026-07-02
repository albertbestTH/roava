import type { Place } from "@/types/place";

export const bangkokPlaces: Place[] = [
  {
    "id": "place-the-grand-palace",
    "slug": "the-grand-palace",
    "nameTh": "พระบรมมหาราชวัง",
    "nameEn": "The Grand Palace",
    "provinceId": "province-bangkok",
    "category": "photo_spot",
    "tags": [
      "anchor-destination"
    ],
    "galleryImageUrls": [],
    "contactUrl": "https://www.tourismthailand.org/Attraction/the-grand-palace",
    "verification": {
      "status": "verified",
      "lastVerifiedAt": "2026-07-02",
      "verifiedBy": "Codex",
      "sourceLabel": "Tourism Authority of Thailand",
      "sourceUrl": "https://www.tourismthailand.org/Attraction/the-grand-palace",
      "sources": [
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
          "tat-the-grand-palace"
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
