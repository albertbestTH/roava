import { Menu, Mountain, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/50 bg-cream/85 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-white shadow-soft">
            <Mountain size={24} />
          </div>
          <div>
            <div className="text-2xl font-black tracking-tight text-forest">Roava</div>
            <div className="-mt-1 text-xs font-medium text-slate/55">Road Trip Community</div>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate/75 lg:flex">
          <a className="hover:text-forest" href="#">หน้าแรก</a>
          <a className="hover:text-forest" href="#routes">เส้นทาง</a>
          <a className="hover:text-forest" href="#places">สถานที่</a>
          <a className="hover:text-forest" href="#map">แผนที่</a>
          <a className="hover:text-forest" href="#community">คอมมูนิตี้</a>
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" className="gap-2"><Search size={18} /> ค้นหา</Button>
          <Button variant="secondary">สมัครใช้งาน</Button>
          <Button>เข้าสู่ระบบ</Button>
        </div>
        <button className="rounded-xl bg-white/80 p-2 shadow-sm lg:hidden"><Menu /></button>
      </div>
    </header>
  );
}
