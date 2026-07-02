import type { Category } from "@/types/category";

export const categories: Category[] = [
  { id: "route", slug: "routes", labelTh: "เส้นทางแนะนำ", shortLabelTh: "เส้นทาง", labelEn: "Route", iconKey: "route", description: "เส้นทาง Road Trip ที่คัดไว้สำหรับเริ่มวางแผน" },
  { id: "cafe", slug: "cafes", labelTh: "คาเฟ่", labelEn: "Cafe", iconKey: "coffee", description: "คาเฟ่และจุดพักที่เหมาะกับการแวะระหว่างทาง" },
  { id: "camping", slug: "camping", labelTh: "ลานกางเต็นท์", shortLabelTh: "แคมป์", labelEn: "Camping", iconKey: "tent", description: "ลานกางเต็นท์และที่พักสายธรรมชาติ" },
  { id: "photo_spot", slug: "photo-spots", labelTh: "จุดถ่ายรูป", labelEn: "Photo Spot", iconKey: "camera", description: "จุดแวะถ่ายรูปและเช็กอินระหว่างทริป" },
  { id: "viewpoint", slug: "viewpoints", labelTh: "จุดชมวิว", labelEn: "View Point", iconKey: "mountain", description: "จุดชมวิวและถนนสวยสำหรับ Road Trip" },
  { id: "fuel", slug: "fuel", labelTh: "ปั๊มน้ำมัน", labelEn: "Gas Station", iconKey: "fuel", description: "จุดเติมน้ำมันและพักรถที่สำคัญ" },
  { id: "temple", slug: "temples", labelTh: "วัด", labelEn: "Temple", iconKey: "temple", description: "วัดและสถานที่วัฒนธรรมที่ควรแวะ" },
  { id: "community", slug: "communities", labelTh: "ชุมชน", labelEn: "Community", iconKey: "users", description: "ชุมชน หมู่บ้าน และจุดหมายท้องถิ่น" },
];
