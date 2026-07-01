export type FeaturedRoute = {
  title: string;
  region: string;
  distance: string;
  duration: string;
  rating: string;
  image: string;
};

export const featuredRoutes: FeaturedRoute[] = [
  {
    title: "เชียงใหม่ - ปาย - แม่ฮ่องสอน",
    region: "ภาคเหนือ",
    distance: "420 กม.",
    duration: "3 วัน 2 คืน",
    rating: "4.9",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "น่าน - บ่อเกลือ - สะปัน",
    region: "น่าน",
    distance: "260 กม.",
    duration: "2 วัน 1 คืน",
    rating: "4.8",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "เขาค้อ - ภูทับเบิก",
    region: "เพชรบูรณ์",
    distance: "180 กม.",
    duration: "2 วัน 1 คืน",
    rating: "4.7",
    image: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
  },
];
