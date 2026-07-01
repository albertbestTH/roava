import { Compass, MapPinned, ShieldCheck, Users } from "lucide-react";

const features = [
  { icon: Compass, title: "Inspiration First", text: "เริ่มจากแรงบันดาลใจ ไม่ใช่ช่องค้นหาเปล่า ๆ" },
  { icon: MapPinned, title: "Road Trip Planner", text: "เลือกจุดแวะ เรียงลำดับ และส่งต่อไป Google Maps" },
  { icon: ShieldCheck, title: "ข้อมูลที่เชื่อถือได้", text: "แสดงสถานะและวันที่ตรวจสอบล่าสุดของสถานที่" },
  { icon: Users, title: "Community Driven", text: "ให้นักเดินทางจริงช่วยกันแบ่งปันข้อมูลและประสบการณ์" },
];

export function Features() {
  return (
    <section id="community" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <p className="font-bold text-forest">Why Roava</p>
        <h2 className="mt-2 max-w-3xl text-4xl font-black text-slate">
          แพ็กกระเป๋า... ที่เหลือให้ Roava ช่วย
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-3xl border border-slate/10 bg-cream p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-forest/10 text-forest">
                <feature.icon />
              </div>
              <h3 className="text-lg font-black">{feature.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate/65">{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
