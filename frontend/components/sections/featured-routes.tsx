import { Star } from "lucide-react";
import { featuredRoutes } from "@/lib/routes";

export function FeaturedRoutes() {
  return (
    <section id="routes" className="mx-auto max-w-7xl px-5 py-20">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="font-bold text-forest">Route Inspiration</p>
          <h2 className="mt-2 text-4xl font-black text-slate">เส้นทางแนะนำสำหรับคุณ</h2>
        </div>
        <a className="hidden font-semibold text-forest md:block" href="#">ดูทั้งหมด</a>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {featuredRoutes.map((route) => (
          <article key={route.title} className="overflow-hidden rounded-3xl bg-white shadow-soft">
            <div className="relative h-56">
              <img src={route.image} alt={route.title} className="h-full w-full object-cover" />
              <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-forest">
                {route.region}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-black">{route.title}</h3>
              <div className="mt-3 flex items-center justify-between text-sm text-slate/60">
                <span>{route.duration} · {route.distance}</span>
                <span className="flex items-center gap-1 font-bold text-sunrise">
                  <Star size={16} fill="currentColor" /> {route.rating}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
