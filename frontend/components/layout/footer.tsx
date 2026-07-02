import { Mountain } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate/10 bg-cream px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row">
        <div>
          <div className="flex items-center gap-3 text-forest">
            <Mountain />
            <span className="text-2xl font-black">Roava</span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate/60">
            Road Trip Community Platform สำหรับนักเดินทางที่อยากวางแผนง่ายขึ้นและออกเดินทางมั่นใจขึ้น
          </p>
        </div>
        <div className="text-sm text-slate/50">© 2026 Roava. Prototype Match v0.2</div>
      </div>
    </footer>
  );
}
