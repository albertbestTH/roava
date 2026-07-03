import { PlannerNavLink } from "@/components/planner/planner-nav-link";
import { BackToTopButton } from "./back-to-top-button";
import { RoavaLogo } from "./roava-logo";

export function DesktopNavigation() {
  return (
    <nav className="public-nav" aria-label="Main navigation">
      <a href="/">หน้าแรก</a>
      <a href="/explore">สำรวจ</a>
      <PlannerNavLink />
      <a href="/search">ค้นหา</a>
      <details className="more-nav-menu">
        <summary>เพิ่มเติม</summary>
        <div className="more-nav-panel">
          <a href="/routes">เส้นทาง</a>
          <a href="/places">สถานที่</a>
          <a href="/provinces">จังหวัด</a>
          <a href="/#map">แผนที่</a>
          <a className="mobile-preview-link" href="/mobile-preview">ดู Mobile Preview</a>
        </div>
      </details>
    </nav>
  );
}

export function SiteHeader() {
  return (
    <>
      <header className="public-header">
        <div className="roava-shell public-header-inner">
          <a href="/" aria-label="Roava home"><RoavaLogo /></a>
          <DesktopNavigation />
          <div className="header-actions">
            <button className="primary-button">เข้าสู่ระบบ</button>
            <button className="secondary-button">สมัครใช้งาน</button>
          </div>
        </div>
      </header>
      <BackToTopButton />
    </>
  );
}
