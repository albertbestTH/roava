import { Menu, Mountain, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/40 bg-cream/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-forest text-white">
            <Mountain size={22} />
          </div>
          <div>
            <div className="text-2xl font-black tracking-tight text-forest">Roava</div>
            <div className="-mt-1 text-xs text-slate/60">Road Trip Community</div>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate/80 md:flex">
          <a href="#routes">เส้นทาง</a>
          <a href="#places">สถานที่</a>
          <a href="#map">แผนที่</a>
          <a href="#community">คอมมูนิตี้</a>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" className="gap-2"><Search size={18} /> ค้นหา</Button>
          <Button>เริ่มวางแผน</Button>
        </div>
        <button className="md:hidden"><Menu /></button>
      </div>
    </header>
  );
}
