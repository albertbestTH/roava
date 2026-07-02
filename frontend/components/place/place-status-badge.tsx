import type { Place } from "@/types/place";

export function PlaceStatusBadge({ place }: { place: Pick<Place, "isPublished" | "verification"> }) {
  if (!place.isPublished) return <span className="place-status-badge hidden">ยังไม่เผยแพร่</span>;
  if (place.verification.status === "verified") return <span className="place-status-badge verified">พร้อมใช้</span>;
  return <span className="place-status-badge needs-check">ควรตรวจสอบ</span>;
}
