import type { Place } from "@/types/place";
import { OpeningStatus } from "./opening-status";

export interface PlaceOpeningHoursProps {
  place: Pick<Place, "verification">;
  hours?: string[];
}

export function PlaceOpeningHours({ place, hours = [] }: PlaceOpeningHoursProps) {
  return (
    <section className="route-detail-section place-detail-panel panel">
      <div className="route-section-heading"><p>Opening Status</p><h2>สถานะเวลาเปิดปิด</h2></div>
      <OpeningStatus place={place} />
      {hours.length > 0 ? (
        <ul className="place-hour-list">{hours.map((item) => <li key={item}>{item}</li>)}</ul>
      ) : (
        <p className="place-muted-text">ยังไม่มีข้อมูลเวลาเปิดปิดใน mock data ควรตรวจสอบอีกครั้งก่อนออกเดินทาง</p>
      )}
    </section>
  );
}
