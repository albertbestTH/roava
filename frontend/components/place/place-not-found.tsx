export function PlaceNotFound() {
  return (
    <section className="roava-shell route-not-found panel">
      <p>Place not found</p>
      <h1>ไม่พบสถานที่นี้</h1>
      <span>สถานที่นี้อาจยังไม่มีใน mock data หรือ slug ไม่ถูกต้อง</span>
      <a className="primary-button" href="/places">กลับไปดูสถานที่ทั้งหมด</a>
    </section>
  );
}
