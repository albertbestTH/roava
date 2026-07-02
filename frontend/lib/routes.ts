export type FeaturedRoute = {
  title: string;
  region: string;
  distance: string;
  duration: string;
  rating: string;
  image: string;
  stops: string[];
};

export const featuredRoutes: FeaturedRoute[] = [
  {
    title: "Chiang Mai - Pai - Mae Hong Son",
    region: "Northern Thailand",
    distance: "420 km",
    duration: "3 days, 2 nights",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    stops: ["Tha Phae Gate", "Pai Canyon", "Ban Rak Thai"],
  },
  {
    title: "Nan - Bo Kluea - Sapan",
    region: "Nan",
    distance: "260 km",
    duration: "2 days, 1 night",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
    stops: ["Wat Phumin", "Road 1256", "Sapan Village"],
  },
  {
    title: "Khao Kho - Phu Thap Boek",
    region: "Phetchabun",
    distance: "180 km",
    duration: "2 days, 1 night",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    stops: ["Wat Pha Sorn Kaew", "Cabbage Farms", "Phu Thap Boek Viewpoint"],
  },
];

export type Place = {
  name: string;
  province: string;
  category: "Cafe" | "Viewpoint" | "Camping" | "Temple" | "Community";
  status: "Open" | "Check first" | "Temporarily closed";
  verifiedAt: string;
  travelTime: string;
  image: string;
};

export const places: Place[] = [
  {
    name: "Ban Rak Thai",
    province: "Mae Hong Son",
    category: "Community",
    status: "Open",
    verifiedAt: "Verified 2 hours ago",
    travelTime: "45 min from town",
    image: "https://images.unsplash.com/photo-1544989164-31dc3c645987?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Pai Canyon",
    province: "Mae Hong Son",
    category: "Viewpoint",
    status: "Open",
    verifiedAt: "Verified today",
    travelTime: "12 min from Pai",
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Sapan",
    province: "Nan",
    category: "Camping",
    status: "Check first",
    verifiedAt: "Verified yesterday",
    travelTime: "2 hr from Nan city",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=900&q=80",
  },
  {
    name: "Wat Pha Sorn Kaew",
    province: "Phetchabun",
    category: "Temple",
    status: "Open",
    verifiedAt: "Verified today",
    travelTime: "35 min from Khao Kho",
    image: "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=900&q=80",
  },
];
