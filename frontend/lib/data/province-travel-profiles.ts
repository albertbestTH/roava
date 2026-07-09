import type { Province, ProvinceTravelProfile } from "@/types/province";

export const featuredProvinceTravelProfiles: Record<string, ProvinceTravelProfile> = {
  bangkok: {
    slug: "bangkok",
    intro: "เมืองเริ่มต้นที่เหมาะกับทริปวัฒนธรรม อาหาร ย่านเก่า และเส้นทางต่อออกนอกกรุงเทพฯ",
    bestSeason: "พ.ย. - ก.พ.",
    travelStyles: ["เมือง", "วัฒนธรรม", "อาหาร"],
  },
  "chanthaburi": {
    slug: "chanthaburi",
    intro: "จังหวัดชายฝั่งสำหรับถนนเลียบทะเล จุดชมวิว ชุมชนเก่า และทริปขับรถระยะสั้น",
    bestSeason: "พ.ย. - เม.ย.",
    travelStyles: ["ทะเล", "จุดชมวิว", "ชุมชน"],
  },
  "chiang-mai": {
    slug: "chiang-mai",
    intro: "ฐานเริ่มต้นยอดนิยมสำหรับเส้นทางภูเขา วัด คาเฟ่ เมืองเก่า และโร้ดทริปขึ้นเหนือ",
    bestSeason: "พ.ย. - ก.พ.",
    travelStyles: ["ภูเขา", "วัฒนธรรม", "คาเฟ่"],
  },
  "nakhon-ratchasima": {
    slug: "nakhon-ratchasima",
    intro: "ประตูสู่อีสานที่เหมาะกับทริปเขาใหญ่ เมืองวัฒนธรรม และเส้นทางธรรมชาติใกล้กรุงเทพฯ",
    bestSeason: "พ.ย. - ก.พ.",
    travelStyles: ["อุทยาน", "ครอบครัว", "ธรรมชาติ"],
  },
  nan: {
    slug: "nan",
    intro: "เมืองช้า ๆ สำหรับถนนเขา วัดเก่า จุดชมวิว หมู่บ้านกลางหุบเขา และทริปขับรถแบบไม่เร่ง",
    bestSeason: "พ.ย. - ก.พ.",
    travelStyles: ["ภูเขา", "วัฒนธรรม", "สโลว์ทริป"],
  },
  phuket: {
    slug: "phuket",
    intro: "เกาะใหญ่สำหรับทริปทะเล จุดชมวิว เมืองเก่า และเส้นทางต่อไปยังอันดามัน",
    bestSeason: "พ.ย. - เม.ย.",
    travelStyles: ["ทะเล", "วิวสวย", "ครอบครัว"],
  },
};

export function getProvinceTravelProfile(province: Province): ProvinceTravelProfile {
  return featuredProvinceTravelProfiles[province.slug] ?? {
    slug: province.slug,
    intro: province.description ?? "จังหวัดนี้พร้อมเป็นจุดเริ่มต้นสำหรับสำรวจเส้นทางและสถานที่ใน Roava",
    bestSeason: "เลือกช่วงเดินทางตามสไตล์ทริป",
    travelStyles: [province.region, "Road Trip"],
  };
}
