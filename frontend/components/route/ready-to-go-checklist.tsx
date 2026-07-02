import type { ReadyToGoItem } from "@/types/route";

const statusLabels: Record<ReadyToGoItem["status"], string> = {
  ready: "พร้อม",
  check: "ควรเช็ก",
  warning: "ระวัง",
  unknown: "ไม่ทราบ",
};

const priorityLabels: Record<ReadyToGoItem["priority"], string> = {
  low: "ทั่วไป",
  medium: "สำคัญ",
  high: "สำคัญมาก",
};

export function ReadyToGoChecklist({ items }: { items: ReadyToGoItem[] }) {
  return (
    <aside className="panel ready-to-go-panel">
      <p>Ready to Go</p>
      <h2>เช็กก่อนออกเดินทาง</h2>
      <div className="ready-to-go-list">
        {items.map((item) => (
          <article className={"ready-item " + item.status} key={item.id}>
            <i />
            <div><b>{item.label}</b>{item.description ? <span>{item.description}</span> : null}</div>
            <small>{statusLabels[item.status]} · {priorityLabels[item.priority]}</small>
          </article>
        ))}
      </div>
    </aside>
  );
}
