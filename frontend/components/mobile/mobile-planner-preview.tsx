import { MoreHorizontal, Plus } from "lucide-react";
import type { PlannerStopItem } from "./mobile-types";

export function MobilePlannerPreview({ stops }: { stops: PlannerStopItem[] }) {
  return (
    <section className="phone plan-phone">
      <header><span>‹</span><b>วางแผนเส้นทาง</b><MoreHorizontal /></header>
      {stops.map((stop) => <div className="stop" key={stop.id}><i /><div><small>{stop.roleLabel}</small><b>{stop.name}</b></div><span>›</span></div>)}
      <button className="add-stop"><Plus size={16} />เพิ่มจุดแวะ</button>
      <footer><div><small>ระยะทางรวม</small><b>420 กม.</b></div><div><small>เวลาโดยประมาณ</small><b>10 ชม. 30 นาที</b></div></footer>
      <button className="map-button">ดูเส้นทางบนแผนที่</button>
    </section>
  );
}
