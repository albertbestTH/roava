import { Compass, MapPinned, ShieldCheck, Users, Backpack, Fuel } from "lucide-react";

const features = [
  { icon: Compass, title: "Inspiration First", text: "หน้าแรกเน้นแรงบันดาลใจ ไม่ใช่แค่ช่องค้นหา" },
  { icon: MapPinned, title: "Route Planner", text: "เลือกจุดแวะ เรียงลำดับ และเปิดต่อใน Google Maps" },
  { icon: ShieldCheck, title: "Trusted Data", text: "สถานะเปิด-ปิดและวันที่ตรวจสอบล่าสุด" },
  { icon: Users, title: "Community", text: "นักเดินทางจริงช่วยกันแบ่งปันข้อมูลและประสบการณ์" },
  { icon: Backpack, title: "Ready to Go", text: "เช็กลิสต์ก่อนออกทริป เหลือแค่แพ็กกระเป๋า" },
  { icon: Fuel, title: "Road Friendly", text: "ข้อมูลจุดพัก ปั๊มน้ำมัน ถนนสวย และจุดแวะ" },
];

export function Features() {
  return (
    <section id="community" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <p className="font-bold text-forest">Why Roava</p>
        <h2 className="mt-2 max-w-3xl text-4xl font-black text-slate">แพ็กกระเป๋า... ที่เหลือให้ Roava ช่วย</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-[2rem] border border-slate/10 bg-cream p-6 transition hover:-translate-y-1 hover:shadow-soft">
              <div className="mb-5 flex h-13 w-13 items-center justify-center rounded-2xl bg-forest/10 text-forest"><feature.icon /></div>
              <h3 className="text-lg font-black">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate/65">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
