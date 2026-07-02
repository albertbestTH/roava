import { RoavaLogo } from "./roava-logo";

export function SiteFooter() {
  return (
    <footer className="public-footer">
      <div className="roava-shell public-footer-inner">
        <div><RoavaLogo /><p>แพลตฟอร์มวางแผน Road Trip สำหรับค้นหาเส้นทาง สถานที่ และจุดแวะสำคัญในประเทศไทย</p></div>
        <nav className="footer-links" aria-label="Footer links"><a href="/#map">แผนที่</a><a href="/explore">สำรวจ</a><a href="/planner">วางแผน</a><a href="/routes">เส้นทาง</a><a href="/places">สถานที่</a><a href="/provinces">จังหวัด</a><a href="/mobile-preview">ดู Mobile Preview</a></nav>
      </div>
    </footer>
  );
}
