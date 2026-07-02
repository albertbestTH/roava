import { Star, Clock, Route } from "lucide-react";
import { featuredRoutes } from "@/lib/routes";

export function FeaturedRoutes() {
  return (
    <section id="routes" className="mx-auto max-w-7xl px-5 py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="font-bold text-forest">Route Inspiration</p>
          <h2 className="mt-2 text-4xl font-black text-slate">เส้นทางแนะนำสำหรับคุณ</h2>
        </div>
        <a className="hidden font-semibold text-forest md:block" href="#">ดูทั้งหมด</a>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {featuredRoutes.map((route) => (
          <article key={route.title} className="group overflow-hidden rounded-[2rem] bg-white shadow-soft transition hover:-translate-y-1">
            <div className="relative h-64">
              <img src={route.image} alt={route.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate/70 to-transparent" />
              <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-forest">{route.region}</div>
              <div className="absolute bottom-4 left-4 right-4 text-white"><h3 className="text-xl font-black">{route.title}</h3></div>
            </div>
            <div className="flex items-center justify-between p-5 text-sm text-slate/60">
              <span className="flex items-center gap-2"><Clock size={16} /> {route.duration}</span>
              <span className="flex items-center gap-2"><Route size={16} /> {route.distance}</span>
              <span className="flex items-center gap-1 font-black text-sunrise"><Star size={16} fill="currentColor" /> {route.rating}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
