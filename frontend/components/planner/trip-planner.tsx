"use client";

import { CheckCircle, ChevronDown, ChevronUp, Clock, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  addPlannerItemToDay,
  clearPlannerDraft,
  createPlannerDraft,
  hasPlannerItem,
  movePlannerItemToDay,
  movePlannerItemWithinDay,
  readPlannerDraftWithMeta,
  removePlannerItem,
  savePlannerDraft,
  setPlannerDuration,
  setPlannerStartingPoint,
} from "@/lib/planner-storage";
import type { PlannerCatalogItem, PlannerDay, PlannerDraft, PlannerDraftItem, PlannerMigrationStatus } from "@/types/planner";

export interface TripPlannerProps {
  routeCatalog: PlannerCatalogItem[];
  placeCatalog: PlannerCatalogItem[];
}

type SaveState = "idle" | "saving" | "saved";

function formatUpdatedAt(value: string) {
  try {
    return new Intl.DateTimeFormat("th-TH", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return "กำลังบันทึก";
  }
}

function TripLoadingState() {
  return (
    <section className="roava-shell planner-loading">
      <div className="panel planner-loading-panel">
        <Clock size={22} aria-hidden="true" />
        <div>
          <h2>กำลังโหลดทริปของคุณ</h2>
          <p>Roava กำลังอ่านฉบับร่างจากเครื่องนี้</p>
        </div>
      </div>
    </section>
  );
}

function TripEmptyState() {
  return (
    <div className="planner-empty-state panel">
      <h2>ยังไม่มีรายการในทริป</h2>
      <p>เพิ่มเส้นทางหรือสถานที่จากรายการด้านบน หรือกด “เพิ่มในทริป” จากหน้ารายละเอียดได้เลย</p>
      <div>
        <a className="secondary-button" href="/routes">ดูเส้นทาง</a>
        <a className="secondary-button" href="/places">ดูสถานที่</a>
      </div>
    </div>
  );
}

function DayOptions({ durationDays }: { durationDays: number }) {
  return (
    <>
      {Array.from({ length: durationDays }, (_, index) => {
        const dayNumber = index + 1;
        return <option value={dayNumber} key={dayNumber}>วันที่ {dayNumber}</option>;
      })}
    </>
  );
}

function CatalogPicker({
  title,
  description,
  items,
  selectedId,
  selectedDayNumber,
  durationDays,
  onSelect,
  onDaySelect,
  onAdd,
  isDuplicate,
}: {
  title: string;
  description: string;
  items: PlannerCatalogItem[];
  selectedId: string;
  selectedDayNumber: number;
  durationDays: number;
  onSelect: (id: string) => void;
  onDaySelect: (dayNumber: number) => void;
  onAdd: () => void;
  isDuplicate: boolean;
}) {
  return (
    <article className="planner-picker-card">
      <div>
        <p>{title}</p>
        <span>{description}</span>
      </div>
      <label>
        <span className="planner-label">เลือกจากข้อมูล Roava</span>
        <select value={selectedId} onChange={(event) => onSelect(event.target.value)}>
          <option value="">เลือกรายการ</option>
          {items.map((item) => (
            <option value={item.entityId} key={item.entityId}>{item.title}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="planner-label">ใส่ในวัน</span>
        <select value={selectedDayNumber} onChange={(event) => onDaySelect(Number(event.target.value))}>
          <DayOptions durationDays={durationDays} />
        </select>
      </label>
      <button className="secondary-button" type="button" onClick={onAdd} disabled={!selectedId || isDuplicate}>
        <Plus size={15} aria-hidden="true" />
        {isDuplicate ? "มีในทริปแล้ว" : "เพิ่ม"}
      </button>
    </article>
  );
}

function PlannerDayItemCard({
  item,
  day,
  index,
  durationDays,
  onMoveWithinDay,
  onMoveToDay,
  onRemove,
}: {
  item: PlannerDraftItem;
  day: PlannerDay;
  index: number;
  durationDays: number;
  onMoveWithinDay: (direction: -1 | 1) => void;
  onMoveToDay: (dayNumber: number) => void;
  onRemove: () => void;
}) {
  return (
    <article className="planner-day-item-card">
      {item.image ? <img src={item.image} alt={item.title} /> : <div className="planner-item-fallback" />}
      <div className="planner-item-body">
        <span>{item.entityType === "route" ? "เส้นทาง" : "สถานที่"} #{item.order}</span>
        <h3>{item.title}</h3>
        {item.subtitle ? <p>{item.subtitle}</p> : null}
        <a href={item.sourcePath}>ดูรายละเอียด</a>
      </div>
      <div className="planner-item-actions">
        <button type="button" aria-label={`เลื่อน ${item.title} ขึ้นในวันที่ ${day.dayNumber}`} onClick={() => onMoveWithinDay(-1)} disabled={index === 0}>
          <ChevronUp size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label={`เลื่อน ${item.title} ลงในวันที่ ${day.dayNumber}`} onClick={() => onMoveWithinDay(1)} disabled={index === day.items.length - 1}>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label={`ลบ ${item.title} ออกจากทริป`} onClick={onRemove}>
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
      <label className="planner-day-transfer">
        <span className="planner-label">ย้ายไปวัน</span>
        <select value={day.dayNumber} onChange={(event) => onMoveToDay(Number(event.target.value))} aria-label={`ย้าย ${item.title} ไปวันอื่น`}>
          <DayOptions durationDays={durationDays} />
        </select>
      </label>
    </article>
  );
}

function PlannerDayCard({
  day,
  durationDays,
  onMoveWithinDay,
  onMoveToDay,
  onRemove,
}: {
  day: PlannerDay;
  durationDays: number;
  onMoveWithinDay: (itemId: string, direction: -1 | 1) => void;
  onMoveToDay: (itemId: string, dayNumber: number) => void;
  onRemove: (itemId: string) => void;
}) {
  return (
    <article className="planner-day-card">
      <div className="planner-day-header">
        <div>
          <p>Day {day.dayNumber}</p>
          <h3>วันที่ {day.dayNumber}</h3>
        </div>
        <span>{day.items.length} รายการ</span>
      </div>
      {day.items.length > 0 ? (
        <div className="planner-day-items">
          {day.items.map((item, index) => (
            <PlannerDayItemCard
              item={item}
              day={day}
              index={index}
              durationDays={durationDays}
              onMoveWithinDay={(direction) => onMoveWithinDay(item.id, direction)}
              onMoveToDay={(dayNumber) => onMoveToDay(item.id, dayNumber)}
              onRemove={() => onRemove(item.id)}
              key={item.id}
            />
          ))}
        </div>
      ) : (
        <div className="planner-day-empty">
          <p>ยังไม่มีรายการสำหรับวันนี้</p>
          <span>เลือกเส้นทางหรือสถานที่ แล้วกำหนดให้เข้ามาอยู่ในวันที่ {day.dayNumber}</span>
        </div>
      )}
    </article>
  );
}

export function TripPlanner({ routeCatalog, placeCatalog }: TripPlannerProps) {
  const [draft, setDraft] = useState<PlannerDraft | null>(null);
  const [migrationStatus, setMigrationStatus] = useState<PlannerMigrationStatus>("fresh");
  const [selectedRouteId, setSelectedRouteId] = useState("");
  const [selectedPlaceId, setSelectedPlaceId] = useState("");
  const [selectedRouteDay, setSelectedRouteDay] = useState(1);
  const [selectedPlaceDay, setSelectedPlaceDay] = useState(1);
  const [notice, setNotice] = useState("ฉบับร่างจะถูกบันทึกในเครื่องนี้โดยอัตโนมัติ");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const hasLoadedDraft = useRef(false);

  useEffect(() => {
    const result = readPlannerDraftWithMeta();
    setDraft(result.draft);
    setMigrationStatus(result.migrationStatus);
    setNotice(
      result.migrationStatus === "migrated_flat_v1"
        ? "ย้ายฉบับร่างเดิมเข้าสู่ Day 1 แล้ว คุณสามารถกระจายรายการไปยังวันอื่นได้เอง"
        : "ฉบับร่างจะถูกบันทึกในเครื่องนี้โดยอัตโนมัติ",
    );
    hasLoadedDraft.current = true;
  }, []);

  useEffect(() => {
    if (!draft || !hasLoadedDraft.current) return;
    setSaveState("saving");
    savePlannerDraft(draft);
    const timer = window.setTimeout(() => setSaveState("saved"), 220);
    return () => window.clearTimeout(timer);
  }, [draft]);

  const selectedRoute = useMemo(
    () => routeCatalog.find((item) => item.entityId === selectedRouteId),
    [routeCatalog, selectedRouteId],
  );
  const selectedPlace = useMemo(
    () => placeCatalog.find((item) => item.entityId === selectedPlaceId),
    [placeCatalog, selectedPlaceId],
  );

  if (!draft) return <TripLoadingState />;

  const routeDay = Math.min(selectedRouteDay, draft.durationDays);
  const placeDay = Math.min(selectedPlaceDay, draft.durationDays);
  const routeIsDuplicate = Boolean(selectedRoute && hasPlannerItem(draft, selectedRoute));
  const placeIsDuplicate = Boolean(selectedPlace && hasPlannerItem(draft, selectedPlace));
  const routeCount = draft.items.filter((item) => item.entityType === "route").length;
  const placeCount = draft.items.filter((item) => item.entityType === "place").length;

  function updateDraft(updater: (current: PlannerDraft) => PlannerDraft) {
    setDraft((current) => current ? updater(current) : current);
  }

  function updateTripName(name: string) {
    updateDraft((current) => ({ ...current, name, updatedAt: new Date().toISOString() }));
  }

  function updateDuration(durationDays: number) {
    updateDraft((current) => setPlannerDuration(current, durationDays));
    setSelectedRouteDay((current) => Math.min(current, durationDays));
    setSelectedPlaceDay((current) => Math.min(current, durationDays));
    setNotice("ปรับจำนวนวันแล้ว รายการจากวันที่เกินจะถูกย้ายมาอยู่วันสุดท้ายเพื่อไม่ให้ข้อมูลหาย");
  }

  function updateStartingPoint(startingPoint: string) {
    updateDraft((current) => setPlannerStartingPoint(current, startingPoint));
  }

  function addCatalogItem(item: PlannerCatalogItem | undefined, dayNumber: number) {
    if (!item) return;

    updateDraft((current) => {
      const result = addPlannerItemToDay(current, item, dayNumber);
      setNotice(result.status === "duplicate" ? "รายการนี้อยู่ในทริปแล้ว" : `เพิ่ม “${item.title}” ในวันที่ ${dayNumber} แล้ว`);
      return result.draft;
    });
  }

  function clearDraft() {
    clearPlannerDraft();
    setDraft(createPlannerDraft());
    setMigrationStatus("fresh");
    setSelectedRouteId("");
    setSelectedPlaceId("");
    setSelectedRouteDay(1);
    setSelectedPlaceDay(1);
    setNotice("ล้างฉบับร่างแล้ว เริ่มวางแผนใหม่ได้เลย");
  }

  return (
    <>
      <section className="roava-shell routes-page-hero planner-hero">
        <p>Trip Planner</p>
        <h1>วางแผนทริปแบบรายวัน</h1>
        <span>จัดเส้นทางและสถานที่จากข้อมูล Roava ลงใน Day 1 ถึง Day N ด้วยตัวเอง ก่อนออกเดินทางจริง</span>
      </section>

      <section className="roava-shell planner-layout">
        <div className="planner-main">
          <section className="panel planner-control-panel">
            <div className="planner-panel-header">
              <div>
                <p>ตั้งค่าทริป</p>
                <h2>รายละเอียดฉบับร่าง</h2>
              </div>
              <div className={"planner-save-state " + saveState} aria-live="polite">
                <CheckCircle size={15} aria-hidden="true" />
                {saveState === "saving" ? "กำลังบันทึก" : "บันทึกแล้ว"}
              </div>
            </div>
            <div className="planner-form-grid">
              <label>
                <span className="planner-label">ชื่อทริป</span>
                <input value={draft.name} onChange={(event) => updateTripName(event.target.value)} />
              </label>
              <label>
                <span className="planner-label">จุดเริ่มต้น</span>
                <input value={draft.startingPoint} onChange={(event) => updateStartingPoint(event.target.value)} placeholder="เช่น กรุงเทพฯ, เชียงใหม่" />
              </label>
              <label>
                <span className="planner-label">ระยะเวลาทริป</span>
                <select value={draft.durationDays} onChange={(event) => updateDuration(Number(event.target.value))}>
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <option value={day} key={day}>{day} วัน</option>
                  ))}
                </select>
              </label>
            </div>
            {migrationStatus === "migrated_flat_v1" ? (
              <p className="planner-migration-state">ย้ายฉบับร่างเดิมเป็นไทม์ไลน์รายวันแล้ว รายการเดิมถูกวางไว้ใน Day 1</p>
            ) : null}
            <p className="planner-notice" aria-live="polite">{notice}</p>
          </section>

          <section className="panel planner-catalog-panel">
            <div className="planner-panel-header">
              <div>
                <p>เพิ่มรายการ</p>
                <h2>เลือกเส้นทางและสถานที่</h2>
              </div>
            </div>
            <div className="planner-picker-grid">
              <CatalogPicker
                title="เส้นทาง"
                description="เพิ่ม Road Trip ที่มีอยู่เป็นแกนหลักของวันเดินทาง"
                items={routeCatalog}
                selectedId={selectedRouteId}
                selectedDayNumber={routeDay}
                durationDays={draft.durationDays}
                onSelect={setSelectedRouteId}
                onDaySelect={setSelectedRouteDay}
                onAdd={() => addCatalogItem(selectedRoute, routeDay)}
                isDuplicate={routeIsDuplicate}
              />
              <CatalogPicker
                title="สถานที่"
                description="เพิ่มจุดแวะที่อยากเก็บไว้ในแผนเดินทาง"
                items={placeCatalog}
                selectedId={selectedPlaceId}
                selectedDayNumber={placeDay}
                durationDays={draft.durationDays}
                onSelect={setSelectedPlaceId}
                onDaySelect={setSelectedPlaceDay}
                onAdd={() => addCatalogItem(selectedPlace, placeDay)}
                isDuplicate={placeIsDuplicate}
              />
            </div>
          </section>

          <section className="planner-selected-section">
            <div className="section-heading">
              <div>
                <p>Draft Itinerary</p>
                <h2>ไทม์ไลน์ทริป ({draft.items.length})</h2>
              </div>
              <button className="secondary-button" type="button" onClick={clearDraft}>
                <RotateCcw size={15} aria-hidden="true" />
                ล้างฉบับร่าง
              </button>
            </div>
            {draft.items.length === 0 ? <TripEmptyState /> : null}
            <div className="planner-day-list">
              {draft.days.map((day) => (
                <PlannerDayCard
                  day={day}
                  durationDays={draft.durationDays}
                  onMoveWithinDay={(itemId, direction) => updateDraft((current) => movePlannerItemWithinDay(current, itemId, direction))}
                  onMoveToDay={(itemId, dayNumber) => updateDraft((current) => movePlannerItemToDay(current, itemId, dayNumber))}
                  onRemove={(itemId) => updateDraft((current) => removePlannerItem(current, itemId))}
                  key={day.dayNumber}
                />
              ))}
            </div>
          </section>
        </div>

        <aside className="panel planner-summary-panel">
          <p>Trip Summary</p>
          <h2>{draft.name || "ทริปใหม่ของฉัน"}</h2>
          {draft.startingPoint ? <span className="planner-starting-point">เริ่มจาก {draft.startingPoint}</span> : null}
          <div className="planner-summary-grid">
            <article>
              <span>ระยะเวลา</span>
              <b>{draft.durationDays} วัน</b>
            </article>
            <article>
              <span>เส้นทาง</span>
              <b>{routeCount}</b>
            </article>
            <article>
              <span>สถานที่</span>
              <b>{placeCount}</b>
            </article>
            <article>
              <span>ทั้งหมด</span>
              <b>{draft.items.length}</b>
            </article>
          </div>
          <span className="planner-summary-note">บันทึกล่าสุด: {formatUpdatedAt(draft.updatedAt)}</span>
          <a className="primary-button" href="/routes">หาเส้นทางเพิ่ม</a>
        </aside>
      </section>
    </>
  );
}
