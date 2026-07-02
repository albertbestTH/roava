export function ProvinceNotFound() {
  return (
    <section className="roava-shell route-not-found panel">
      <p>Province Not Found</p>
      <h1>ไม่พบจังหวัดนี้ใน Roava</h1>
      <span>จังหวัดนี้ยังไม่มีใน mock data ลองกลับไปดูจังหวัดทั้งหมดที่พร้อมสำหรับการค้นพบเส้นทาง Road Trip</span>
      <a className="primary-button" href="/provinces">ดูจังหวัดทั้งหมด</a>
    </section>
  );
}
