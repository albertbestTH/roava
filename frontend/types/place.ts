import type { PlaceCategoryId } from "./category";
import type { DataVerification } from "./verification";

export interface Place {
  id: string;
  slug: string;
  nameTh: string;
  nameEn?: string;
  provinceId: string;
  category: PlaceCategoryId;
  tags: string[];
  latitude?: number;
  longitude?: number;
  address?: string;
  shortDescription?: string;
  roadTripNotes?: string;
  coverImageUrl?: string;
  galleryImageUrls: string[];
  contactUrl?: string;
  verification: DataVerification;
  isPublished: boolean;
}
