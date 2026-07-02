import type { Place } from "@/types/place";

export function OpeningStatus({ place }: { place: Pick<Place, "verification"> }) {
  const label = place.verification.status === "verified" ? "ข้อมูลเปิดให้ใช้วางแผนได้" : "ควรตรวจสอบก่อนออกเดินทาง";
  return <span className="opening-status">{label}</span>;
}
