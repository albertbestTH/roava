import type { Place } from "@/types/place";
import { VerificationBadge } from "./verification-badge";

export function PlaceVerificationPanel({ place }: { place: Place }) {
  return (
    <aside className="panel ready-to-go-panel place-verification-panel">
      <p>Verification</p>
      <h2>ความน่าเชื่อถือของข้อมูล</h2>
      <div className="place-verification-content">
        <VerificationBadge verification={place.verification} />
        <span>ข้อมูลนี้ใช้สำหรับช่วยวางแผน ควรตรวจสอบสถานะล่าสุดก่อนออกเดินทางจริง</span>
        {place.verification.sourceLabel ? <small>แหล่งข้อมูล: {place.verification.sourceLabel}</small> : null}
        {place.verification.note ? <small>{place.verification.note}</small> : null}
      </div>
    </aside>
  );
}
