"use client";

import { CheckCircle, ChevronDown, ChevronUp, Clock, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  addPlannerItem,
  clearPlannerDraft,
  createPlannerDraft,
  hasPlannerItem,
  movePlannerItem,
  readPlannerDraft,
  removePlannerItem,
  savePlannerDraft,
} from "@/lib/planner-storage";
import type { PlannerCatalogItem, PlannerDraft } from "@/types/planner";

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
      <p>เพิ่มเส้นทางหรือสถานที่จากรายการด้านซ้าย หรือกด “เพิ่มในทริป” จากหน้ารายละเอียดได้เลย</p>
      <div>
        <a className="secondary-button" href="/routes">ดูเส้นทาง</a>
        <a className="secondary-button" href="/places">ดูสถานที่</a>
      </div>
    </div>
  );
}

function CatalogPicker({
  title,
  description,
  items,
  selectedId,
  onSelect,
  onAdd,
  isDuplicate,
}: {
  title: string;
  description: string;
  items: PlannerCatalogItem[];
  selectedId: string;
  onSelect: (id: string) => void;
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
      <button className="secondary-button" type="button" onClick={onAdd} disabled={!selectedId || isDuplicate}>
        <Plus size={15} aria-hidden="true" />
        {isDuplicate ? "มีในทริปแล้ว" : "เพิ่ม"}
      </button>
    </article>
  );
}

export function TripPlanner({ routeCatalog, placeCatalog }: TripPlannerProps) {
  const [draft, setDraft] = useState<PlannerDraft | null>(null);
  const [selectedRouteId, setSelectedRouteId] = useState("");
  const [selectedPlaceId, setSelectedPlaceId] = useState("");
  const [notice, setNotice] = useState("ฉบับร่างจะถูกบันทึกในเครื่องนี้โดยอัตโนมัติ");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const hasLoadedDraft = useRef(false);

  useEffect(() => {
    setDraft(readPlannerDraft());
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
    updateDraft((current) => ({ ...current, durationDays, updatedAt: new Date().toISOString() }));
  }

  function addCatalogItem(item: PlannerCatalogItem | undefined) {
    if (!item) return;

    updateDraft((current) => {
      const result = addPlannerItem(current, item);
      setNotice(result.status === "duplicate" ? "รายการนี้อยู่ในทริปแล้ว" : "เพิ่ม “" + item.title + "” แล้ว");
      return result.draft;
    });
  }

  function clearDraft() {
    clearPlannerDraft();
    setDraft(createPlannerDraft());
    setSelectedRouteId("");
    setSelectedPlaceId("");
    setNotice("ล้างฉบับร่างแล้ว เริ่มวางแผนใหม่ได้เลย");
  }

  return (
    <>
      <section className="roava-shell routes-page-hero planner-hero">
        <p>Trip Planner</p>
        <h1>วางแผนทริปจากข้อมูล Roava</h1>
        <span>สร้างฉบับร่างแบบง่ายจากเส้นทางและสถานที่ที่มีอยู่ แล้วจัดลำดับก่อนออกเดินทางจริง</span>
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
                <span className="planner-label">ระยะเวลาทริป</span>
                <select value={draft.durationDays} onChange={(event) => updateDuration(Number(event.target.value))}>
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <option value={day} key={day}>{day} วัน</option>
                  ))}
                </select>
              </label>
            </div>
            <p className="planner-notice">{notice}</p>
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
                description="เพิ่ม Road Trip ที่มีอยู่เป็นแกนหลักของทริป"
                items={routeCatalog}
                selectedId={selectedRouteId}
                onSelect={setSelectedRouteId}
                onAdd={() => addCatalogItem(selectedRoute)}
                isDuplicate={routeIsDuplicate}
              />
              <CatalogPicker
                title="สถานที่"
                description="เพิ่มจุดแวะที่อยากเก็บไว้ในแผนเดินทาง"
                items={placeCatalog}
                selectedId={selectedPlaceId}
                onSelect={setSelectedPlaceId}
                onAdd={() => addCatalogItem(selectedPlace)}
                isDuplicate={placeIsDuplicate}
              />
            </div>
          </section>

          <section className="planner-selected-section">
            <div className="section-heading">
              <div>
                <p>Draft Itinerary</p>
                <h2>รายการในทริป ({draft.items.length})</h2>
              </div>
              <button className="secondary-button" type="button" onClick={clearDraft}>
                <RotateCcw size={15} aria-hidden="true" />
                ล้างฉบับร่าง
              </button>
            </div>
            {draft.items.length > 0 ? (
              <div className="planner-item-list">
                {draft.items.map((item, index) => (
                  <article className="planner-item-card" key={item.id}>
                    {item.image ? <img src={item.image} alt={item.title} /> : <div className="planner-item-fallback" />}
                    <div className="planner-item-body">
                      <span>{item.entityType === "route" ? "เส้นทาง" : "สถานที่"} #{item.order}</span>
                      <h3>{item.title}</h3>
                      {item.subtitle ? <p>{item.subtitle}</p> : null}
                      <a href={item.sourcePath}>ดูรายละเอียด</a>
                    </div>
                    <div className="planner-item-actions">
                      <button type="button" aria-label="เลื่อนขึ้น" onClick={() => updateDraft((current) => movePlannerItem(current, item.id, -1))} disabled={index === 0}>
                        <ChevronUp size={16} aria-hidden="true" />
                      </button>
                      <button type="button" aria-label="เลื่อนลง" onClick={() => updateDraft((current) => movePlannerItem(current, item.id, 1))} disabled={index === draft.items.length - 1}>
                        <ChevronDown size={16} aria-hidden="true" />
                      </button>
                      <button type="button" aria-label="ลบออกจากทริป" onClick={() => updateDraft((current) => removePlannerItem(current, item.id))}>
                        <Trash2 size={16} aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <TripEmptyState />
            )}
          </section>
        </div>

        <aside className="panel planner-summary-panel">
          <p>Trip Summary</p>
          <h2>{draft.name || "ทริปใหม่ของฉัน"}</h2>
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
