import { Camera, Coffee, Fuel, Map, Mountain, Route, Tent, MoreHorizontal, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

const categories = [
  { icon: Route, label: "เส้นทางแนะนำ", sub: "Route" },
  { icon: Coffee, label: "คาเฟ่", sub: "Cafe" },
  { icon: Tent, label: "ลานกางเต็นท์", sub: "Camping" },
  { icon: Camera, label: "จุดถ่ายรูป", sub: "Photo Spot" },
  { icon: Mountain, label: "จุดชมวิว", sub: "View Point" },
  { icon: Fuel, label: "ปั๊มน้ำมัน", sub: "Gas Station" },
  { icon: MoreHorizontal, label: "เพิ่มเติม", sub: "More" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-14 pt-28 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="relative min-h-[720px] overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-soft">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=2400&q=90"
              alt="Mountain road trip"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate/20 via-transparent to-white/20" />
          </div>

          <div className="relative z-10 grid min-h-[720px] items-center px-7 pb-28 pt-10 md:px-16 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <div className="mb-6 inline-flex rounded-full bg-white/85 px-4 py-2 text-sm font-bold text-forest shadow-soft backdrop-blur">
                🌿 Roava Prototype v0.2
              </div>
              <h1 className="max-w-2xl text-5xl font-black leading-tight tracking-tight text-slate md:text-7xl">
                ออกเดินทาง...
                <span className="block text-forest">ง่ายกว่าที่เคย</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg font-medium leading-8 text-slate/75">
                วางแผน Road Trip ค้นหาสถานที่ และสร้างเส้นทางในที่เดียว เหลือแค่แพ็กกระเป๋าแล้วออกเดินทาง
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button className="text-base">เริ่มวางแผนทริป</Button>
                <Button variant="secondary" className="gap-2 text-base">
                  <Play size={18} /> ดูเส้นทางแนะนำ
                </Button>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="ml-auto max-w-sm rounded-[2rem] border border-white/80 bg-white/75 p-5 shadow-soft backdrop-blur-xl">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-black text-forest">Ready to Go</div>
                    <div className="text-xs text-slate/55">เช็กทริปก่อนออกเดินทาง</div>
                  </div>
                  <span className="rounded-full bg-forest px-3 py-1 text-xs font-black text-white">92%</span>
                </div>
                <div className="grid gap-3">
                  {[
                    ["ร้านเปิด", "ตรวจล่าสุด 2 ชม. ก่อน", "✅"],
                    ["น้ำมัน", "มีปั๊มก่อนขึ้นเขา", "⛽"],
                    ["ฝน", "โอกาส 20%", "🌦️"],
                    ["ระยะทาง", "420 กม. / 3 วัน", "🏍️"],
                  ].map(([title, value, icon]) => (
                    <div key={title} className="flex items-center justify-between rounded-2xl bg-white p-4">
                      <div className="flex items-center gap-3"><span>{icon}</span><div className="font-bold">{title}</div></div>
                      <div className="text-sm text-slate/60">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-8 left-1/2 z-20 w-[92%] -translate-x-1/2 rounded-[1.7rem] bg-white/92 p-3 shadow-soft backdrop-blur-xl">
            <div className="grid grid-cols-3 gap-2 md:grid-cols-7">
              {categories.map((item) => (
                <div key={item.label} className="rounded-2xl p-4 text-center transition hover:bg-cream">
                  <item.icon className="mx-auto mb-2 text-forest" />
                  <div className="text-xs font-black md:text-sm">{item.label}</div>
                  <div className="text-[10px] text-slate/45 md:text-xs">{item.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
