export interface Province {
  id: string;
  slug: string;
  nameTh: string;
  nameEn: string;
  region: string;
  description?: string;
  coverImageUrl?: string;
  isActive: boolean;
}

export interface ProvinceTravelProfile {
  slug: string;
  intro: string;
  bestSeason: string;
  travelStyles: string[];
}
