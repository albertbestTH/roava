export function RouteNotFound() {
  return (
    <section className="roava-shell route-not-found panel">
      <p>Route not found</p>
      <h1>ไม่พบเส้นทางนี้</h1>
      <span>เส้นทางนี้อาจยังไม่มีใน mock data หรือ slug ไม่ถูกต้อง</span>
      <a className="primary-button" href="/routes">กลับไปดูเส้นทางทั้งหมด</a>
    </section>
  );
}
