"use client";

import { CheckCircle, ChevronDown, ChevronUp, Clock, Compass, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  addPlannerItemToDay,
  clearPlannerDraft,
  createPlannerDraft,
  createPlannerDraftFromRouteImport,
  hasPlannerItem,
  importRouteTimeline,
  movePlannerItemToDay,
  movePlannerItemWithinDay,
  readPlannerDraftWithMeta,
  removePlannerItem,
  savePlannerDraft,
  calculatePlannerDurationDays,
  setPlannerStartingProvince,
  setPlannerTravelDates,
} from "@/lib/planner-storage";
import type {
  PlannerCatalogItem,
  PlannerDay,
  PlannerDraft,
  PlannerDraftItem,
  PlannerMigrationStatus,
  PlannerProvinceOption,
  PlannerRouteImportPlan,
  PlannerRouteImportDay,
  PlannerTravelStyle,
} from "@/types/planner";

export interface TripPlannerProps {
  routeCatalog: PlannerCatalogItem[];
  placeCatalog: PlannerCatalogItem[];
  provinceOptions: PlannerProvinceOption[];
  initialDestinationSlug?: string;
  initialJourneyImportPlan?: PlannerRouteImportPlan;
}

type SaveState = "idle" | "saving" | "saved";

const travelStyles: Array<{ id: PlannerTravelStyle; label: string; description: string; keywords: string[] }> = [
  { id: "scenic", label: "วิวสวย ขับเพลิน", description: "เส้นทางชมวิว จุดถ่ายรูป และถนนที่เหมาะกับโรดทริป", keywords: ["วิว", "scenic", "view", "lake", "river"] },
  { id: "weekend", label: "ทริปสั้นสุดสัปดาห์", description: "ระยะสั้น วางแผนง่าย เหมาะกับ 1-3 วัน", keywords: ["weekend", "short", "classic", "day"] },
  { id: "nature", label: "ธรรมชาติ น้ำตก อุทยาน", description: "อุทยาน น้ำตก ป่า เขื่อน และพื้นที่ธรรมชาติ", keywords: ["ธรรมชาติ", "อุทยาน", "น้ำตก", "nature", "park", "forest"] },
  { id: "culture", label: "วัฒนธรรม ประวัติศาสตร์", description: "วัด เมืองเก่า ชุมชน และแหล่งประวัติศาสตร์", keywords: ["วัด", "temple", "history", "heritage", "culture", "community"] },
  { id: "coastal", label: "ทะเลและถนนเลียบชายฝั่ง", description: "ชายฝั่ง อ่าว หาด และเมืองทะเล", keywords: ["ทะเล", "ชายฝั่ง", "coast", "beach", "island", "andaman"] },
  { id: "mountain", label: "ภูเขา ทางโค้ง", description: "ภูเขา จุดชมวิวสูง และเส้นทางที่เหมาะกับสายขับขี่", keywords: ["ดอย", "ภู", "เขา", "mountain", "doi", "hill"] },
];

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
      <p>เริ่มจากตัวช่วยแนะนำเส้นทาง เลือกเองจากรายการด้านบน หรือกด “เพิ่มในทริป” จากหน้ารายละเอียดได้เลย</p>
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

function getRouteScore(route: PlannerCatalogItem, destinationProvinceId: string, durationDays: number, travelStyle: PlannerTravelStyle) {
  const style = travelStyles.find((candidate) => candidate.id === travelStyle) ?? travelStyles[0];
  const searchableText = [route.title, route.subtitle, route.description, route.meta, route.region, ...(route.tags ?? [])]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  let score = 0;

  if (route.provinceIds?.includes(destinationProvinceId)) score += 60;

  const routeDuration = route.durationDays ?? durationDays;
  const durationDiff = Math.abs(routeDuration - durationDays);
  if (durationDiff === 0) score += 24;
  else if (routeDuration <= durationDays) score += 14;
  else if (durationDiff === 1) score += 8;

  style.keywords.forEach((keyword) => {
    if (searchableText.includes(keyword.toLowerCase())) score += 7;
  });

  return score;
}

function getSuggestedRoutes(
  routes: PlannerCatalogItem[],
  destinationProvinceId: string,
  durationDays: number,
  travelStyle: PlannerTravelStyle,
) {
  if (!destinationProvinceId) return [];

  return routes
    .map((route) => ({
      route,
      score: getRouteScore(route, destinationProvinceId, durationDays, travelStyle),
      durationDiff: Math.abs((route.durationDays ?? durationDays) - durationDays),
    }))
    .filter((candidate) => candidate.score > 0)
    .sort((a, b) => b.score - a.score || a.durationDiff - b.durationDiff || a.route.title.localeCompare(b.route.title, "th"))
    .slice(0, 6)
    .map((candidate) => candidate.route);
}

function formatRoutePreviewDuration(minutes?: number) {
  if (!minutes) return "";
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (!hours) return remainingMinutes + " นาที";
  return remainingMinutes ? hours + " ชม. " + remainingMinutes + " นาที" : hours + " ชม.";
}

function getImportStats(route: PlannerCatalogItem) {
  const seen = new Set<string>();
  let duplicateCount = 0;
  let stopCount = 0;

  if (route.importPlan) {
    seen.add(route.importPlan.routeItem.entityType + ":" + route.importPlan.routeItem.entityId);
    route.importPlan.days.forEach((day) => {
      day.stops.forEach((stop) => {
        const key = stop.entityType + ":" + stop.entityId;
        stopCount += 1;
        if (seen.has(key)) duplicateCount += 1;
        else seen.add(key);
      });
    });
  }

  return { stopCount, duplicateCount, importedCount: seen.size };
}

function RouteImportPreview({
  route,
  tripHasItems,
  isPendingReplacement,
  onImport,
}: {
  route: PlannerCatalogItem | undefined;
  tripHasItems: boolean;
  isPendingReplacement: boolean;
  onImport: (route: PlannerCatalogItem) => void;
}) {
  if (!route) {
    return (
      <div className="planner-route-preview planner-assisted-empty">
        <p>เลือกเส้นทางเพื่อดูตัวอย่างไทม์ไลน์</p>
        <span>กดดูตัวอย่างจากการ์ดเส้นทาง แล้วตรวจวันและจุดแวะก่อนนำเข้า</span>
      </div>
    );
  }

  if (!route.importPlan || route.importPlan.days.length === 0) {
    return (
      <div className="planner-route-preview planner-assisted-empty">
        <p>ยังไม่มีข้อมูลไทม์ไลน์สำหรับเส้นทางนี้</p>
        <span>ยังเพิ่มเส้นทางนี้แบบรายการเดียวจากส่วนเพิ่มรายการเองได้</span>
      </div>
    );
  }

  const stats = getImportStats(route);
  const importDays = route.importPlan.days.filter((day) => day.dayNumber <= (route.importPlan?.durationDays ?? 0));

  return (
    <article className="planner-route-preview">
      <div className="planner-route-preview-header">
        <div>
          <p>Route Preview</p>
          <h3>{route.title}</h3>
          <span>{[route.subtitle, route.region].filter(Boolean).join(" / ")}</span>
        </div>
        <button className="primary-button" type="button" onClick={() => onImport(route)}>
          {tripHasItems && isPendingReplacement ? "ยืนยันแทนที่ไทม์ไลน์" : "นำเข้าไทม์ไลน์"}
        </button>
      </div>
      <div className="planner-route-preview-meta">
        <span>{route.importPlan.durationDays} วัน</span>
        <span>{stats.importedCount} รายการที่จะนำเข้า</span>
        {stats.duplicateCount > 0 ? <span>ข้าม {stats.duplicateCount} จุดแวะซ้ำ</span> : null}
      </div>
      {tripHasItems ? (
        <p className="planner-route-preview-warning" aria-live="polite">
          การนำเข้าเส้นทางนี้จะแทนที่ไทม์ไลน์ปัจจุบัน กดนำเข้าอีกครั้งเพื่อยืนยัน
        </p>
      ) : null}
      <div className="planner-route-preview-days">
        {importDays.map((day: PlannerRouteImportDay) => (
          <section className="planner-route-preview-day" key={day.dayNumber}>
            <div>
              <h4>วันที่ {day.dayNumber}{day.title ? ": " + day.title : ""}</h4>
              <span>
                {[day.estimatedDistanceKm ? day.estimatedDistanceKm + " กม." : "", formatRoutePreviewDuration(day.estimatedDurationMinutes)]
                  .filter(Boolean)
                  .join(" / ")}
              </span>
            </div>
            {day.stops.length > 0 ? (
              <ol className="planner-route-preview-stops">
                {day.stops.map((stop) => (
                  <li key={stop.stopId}>
                    <b>{stop.title}</b>
                    <span>{[stop.estimatedArrivalTime, stop.subtitle].filter(Boolean).join(" / ")}</span>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="planner-route-preview-empty">ยังไม่มีจุดแวะที่เชื่อมกับสถานที่ใน Roava</p>
            )}
          </section>
        ))}
      </div>
    </article>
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

export function TripPlanner({
  routeCatalog,
  placeCatalog,
  provinceOptions,
  initialDestinationSlug,
  initialJourneyImportPlan,
}: TripPlannerProps) {
  const [draft, setDraft] = useState<PlannerDraft | null>(null);
  const [migrationStatus, setMigrationStatus] = useState<PlannerMigrationStatus>("fresh");
  const [selectedRouteId, setSelectedRouteId] = useState("");
  const [selectedPlaceId, setSelectedPlaceId] = useState("");
  const [selectedRouteDay, setSelectedRouteDay] = useState(1);
  const [selectedPlaceDay, setSelectedPlaceDay] = useState(1);
  const [guideProvinceId, setGuideProvinceId] = useState("");
  const [guideTravelStyle, setGuideTravelStyle] = useState<PlannerTravelStyle>("scenic");
  const [previewRouteId, setPreviewRouteId] = useState("");
  const [pendingReplacementRouteId, setPendingReplacementRouteId] = useState("");
  const [notice, setNotice] = useState("ฉบับร่างจะถูกบันทึกในเครื่องนี้โดยอัตโนมัติ");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const hasLoadedDraft = useRef(false);

  useEffect(() => {
    const result = readPlannerDraftWithMeta();
    const hasUsableStoredDraft = result.hasStoredDraft && result.migrationStatus !== "fresh";
    const journeyImport = !hasUsableStoredDraft && initialJourneyImportPlan
      ? createPlannerDraftFromRouteImport(initialJourneyImportPlan)
      : undefined;
    const initialDraft = journeyImport?.draft ?? result.draft;
    const destinationProvince = initialDestinationSlug
      ? provinceOptions.find((province) => province.slug === initialDestinationSlug)
      : undefined;
    const savedProvinceId = !hasUsableStoredDraft && destinationProvince
      ? destinationProvince.id
      : (provinceOptions[0]?.id ?? "");
    const savedTravelStyle: PlannerTravelStyle = "scenic";
    setDraft(initialDraft);
    setMigrationStatus(result.migrationStatus);
    setGuideProvinceId(savedProvinceId);
    setGuideTravelStyle(savedTravelStyle);
    setNotice(
      journeyImport
        ? `นำเข้าเส้นทางเป็นแผน ${journeyImport.durationDays} วันแล้ว คุณแก้ไขและย้ายแต่ละจุดแวะได้ตามต้องการ`
        : result.migrationStatus === "migrated_flat_v1"
        ? "ย้ายฉบับร่างเดิมเข้าสู่ Day 1 แล้ว คุณสามารถกระจายรายการไปยังวันอื่นได้เอง"
        : result.migrationStatus === "migrated_travel_dates"
          ? "เพิ่มวันเดินทางให้ฉบับร่างเดิมแล้ว รายการเดิมยังอยู่ครบ"
        : "ฉบับร่างจะถูกบันทึกในเครื่องนี้โดยอัตโนมัติ",
    );
    hasLoadedDraft.current = true;
  }, [initialDestinationSlug, initialJourneyImportPlan, provinceOptions]);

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
  const suggestedRoutes = useMemo(
    () => getSuggestedRoutes(routeCatalog, guideProvinceId, draft?.durationDays ?? 3, guideTravelStyle),
    [routeCatalog, guideProvinceId, draft?.durationDays, guideTravelStyle],
  );
  const selectedProvince = useMemo(
    () => provinceOptions.find((province) => province.id === guideProvinceId),
    [provinceOptions, guideProvinceId],
  );
  const selectedStartingProvince = useMemo(
    () => provinceOptions.find((province) => province.id === draft?.startingProvinceId),
    [provinceOptions, draft?.startingProvinceId],
  );
  const previewRoute = useMemo(
    () => suggestedRoutes.find((route) => route.entityId === previewRouteId),
    [suggestedRoutes, previewRouteId],
  );

  useEffect(() => {
    if (previewRouteId && !suggestedRoutes.some((route) => route.entityId === previewRouteId)) {
      setPreviewRouteId("");
      setPendingReplacementRouteId("");
    }
  }, [previewRouteId, suggestedRoutes]);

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

  function syncSelectedDays(durationDays: number) {
    setSelectedRouteDay((current) => Math.min(current, durationDays));
    setSelectedPlaceDay((current) => Math.min(current, durationDays));
  }

  function updateStartingProvince(startingProvinceId: string) {
    updateDraft((current) => setPlannerStartingProvince(current, startingProvinceId));
    setNotice("บันทึกจังหวัดเริ่มต้นแล้ว");
  }

  function updateDepartureDate(departureDate: string) {
    if (!draft) return;
    const returnDate = draft.returnDate && draft.returnDate >= departureDate ? draft.returnDate : departureDate;
    const durationDays = calculatePlannerDurationDays(departureDate, returnDate);
    updateDraft((current) => setPlannerTravelDates(current, departureDate, returnDate));
    syncSelectedDays(durationDays);
    setNotice(`ปรับวันเดินทางเป็น ${durationDays} วันแล้ว`);
  }

  function updateReturnDate(returnDate: string) {
    if (!draft) return;
    const normalizedReturnDate = returnDate >= draft.departureDate ? returnDate : draft.departureDate;
    const durationDays = calculatePlannerDurationDays(draft.departureDate, normalizedReturnDate);
    updateDraft((current) => setPlannerTravelDates(current, draft.departureDate, normalizedReturnDate));
    syncSelectedDays(durationDays);
    setNotice(`ปรับวันเดินทางเป็น ${durationDays} วันแล้ว`);
  }

  function applyAssistedPreferences(current: PlannerDraft) {
    return current;
  }

  function addCatalogItem(item: PlannerCatalogItem | undefined, dayNumber: number) {
    if (!item) return;

    updateDraft((current) => {
      const result = addPlannerItemToDay(current, item, dayNumber);
      setNotice(result.status === "duplicate" ? "รายการนี้อยู่ในทริปแล้ว" : `เพิ่ม “${item.title}” ในวันที่ ${dayNumber} แล้ว`);
      return result.draft;
    });
  }

  function previewSuggestedRoute(route: PlannerCatalogItem) {
    setPreviewRouteId(route.entityId);
    setPendingReplacementRouteId("");
    setNotice(`ดูตัวอย่าง “${route.title}” แล้ว ตรวจวันและจุดแวะก่อนนำเข้าได้เลย`);
  }

  function importSuggestedRoute(route: PlannerCatalogItem) {
    if (!draft) return;

    if (!route.importPlan) {
      setNotice("เส้นทางนี้ยังไม่มีข้อมูลไทม์ไลน์สำหรับนำเข้า");
      return;
    }

    if (draft.items.length > 0 && pendingReplacementRouteId !== route.entityId) {
      setPendingReplacementRouteId(route.entityId);
      setNotice("การนำเข้าเส้นทางนี้จะแทนที่ไทม์ไลน์ปัจจุบัน กดนำเข้าอีกครั้งเพื่อยืนยัน");
      return;
    }

    updateDraft((current) => {
      const preparedDraft = applyAssistedPreferences(current);
      const result = importRouteTimeline(preparedDraft, route.importPlan!);
      const extendedText = result.durationExtended ? ` และขยายทริปเป็น ${result.durationDays} วัน` : "";
      const duplicateText = result.skippedDuplicateCount > 0 ? ` ข้าม ${result.skippedDuplicateCount} รายการซ้ำ` : "";
      setNotice(`นำเข้า “${route.title}” เป็นไทม์ไลน์แล้ว${extendedText}${duplicateText}`);
      return result.draft;
    });
    setPendingReplacementRouteId("");
  }

  function continueWithBlankTrip() {
    updateDraft((current) => applyAssistedPreferences(current));
    setNotice("ตั้งค่าทริปเปล่าแล้ว คุณเลือกเส้นทางและสถานที่เองได้ทั้งหมด");
  }

  function clearDraft() {
    clearPlannerDraft();
    const nextDraft = createPlannerDraft();
    setDraft(nextDraft);
    setMigrationStatus("fresh");
    setSelectedRouteId("");
    setSelectedPlaceId("");
    setSelectedRouteDay(1);
    setSelectedPlaceDay(1);
    setGuideProvinceId(provinceOptions[0]?.id ?? "");
    setGuideTravelStyle("scenic");
    setNotice("ล้างฉบับร่างแล้ว เริ่มวางแผนใหม่ได้เลย");
  }

  return (
    <>
      <section className="roava-shell routes-page-hero planner-hero">
        <p>Trip Planner</p>
        <h1>วางแผนทริปแบบมีตัวช่วย</h1>
        <span>เริ่มจากจังหวัดปลายทาง ระยะเวลา และสไตล์การเดินทาง แล้วเลือกเส้นทางที่ใช่ หรือสร้างทริปเปล่าเองได้ทั้งหมด</span>
      </section>

      <section className="roava-shell planner-layout">
        <div className="planner-main">
          <section className="panel planner-assisted-panel">
            <div className="planner-panel-header">
              <div>
                <p>Assisted Start</p>
                <h2>เริ่มจากคำแนะนำหลายตัวเลือก</h2>
              </div>
              <Compass size={22} aria-hidden="true" />
            </div>
            <div className="planner-assisted-grid">
              <label>
                <span className="planner-label">จังหวัดเริ่มต้น</span>
                <select value={draft.startingProvinceId} onChange={(event) => updateStartingProvince(event.target.value)}>
                  <option value="">เลือกจังหวัดเริ่มต้น</option>
                  {provinceOptions.map((province) => (
                    <option value={province.id} key={province.id}>{province.name}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="planner-label">จังหวัดปลายทาง</span>
                <select value={guideProvinceId} onChange={(event) => setGuideProvinceId(event.target.value)}>
                  <option value="">เลือกจังหวัด</option>
                  {provinceOptions.map((province) => (
                    <option value={province.id} key={province.id}>{province.name}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="planner-label">วันออกเดินทาง</span>
                <input type="date" value={draft.departureDate} onInput={(event) => updateDepartureDate(event.currentTarget.value)} />
              </label>
              <label>
                <span className="planner-label">วันเดินทางกลับ</span>
                <input type="date" value={draft.returnDate} min={draft.departureDate} onInput={(event) => updateReturnDate(event.currentTarget.value)} />
              </label>
            </div>
            <div className="planner-style-grid" role="radiogroup" aria-label="เลือกสไตล์การเดินทาง">
              {travelStyles.map((style) => (
                <button
                  className={"planner-style-option" + (guideTravelStyle === style.id ? " active" : "")}
                  type="button"
                  role="radio"
                  aria-checked={guideTravelStyle === style.id}
                  onClick={() => setGuideTravelStyle(style.id)}
                  key={style.id}
                >
                  <b>{style.label}</b>
                  <span>{style.description}</span>
                </button>
              ))}
            </div>
            <div className="planner-assisted-results">
              <div className="planner-assisted-heading">
                <div>
                  <p>ตัวเลือกเส้นทาง</p>
                  <h3>{selectedProvince ? `เส้นทางที่เกี่ยวกับ${selectedProvince.name}` : "เลือกจังหวัดเพื่อดูเส้นทาง"}</h3>
                </div>
                <button className="secondary-button" type="button" onClick={continueWithBlankTrip} disabled={!guideProvinceId}>
                  เริ่มทริปเปล่า
                </button>
              </div>
              {suggestedRoutes.length > 0 ? (
                <div className="planner-suggestion-grid">
                  {suggestedRoutes.map((route) => (
                    <article className="planner-suggestion-card" key={route.entityId}>
                      {route.image ? <img src={route.image} alt={route.title} /> : <div className="planner-item-fallback" />}
                      <div>
                        <span>{[route.subtitle, route.region].filter(Boolean).join(" / ")}</span>
                        <h4>{route.title}</h4>
                        {route.description ? <p>{route.description}</p> : null}
                        <small>{route.provinceNames?.slice(0, 3).join(" · ")}</small>
                      </div>
                      <button
                        className="secondary-button"
                        type="button"
                        onClick={() => previewSuggestedRoute(route)}
                        aria-pressed={previewRouteId === route.entityId}
                      >
                        {previewRouteId === route.entityId ? "กำลังดูตัวอย่าง" : "ดูตัวอย่าง"}
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="planner-assisted-empty">
                  <p>ยังไม่มีเส้นทางที่ตรงเงื่อนไขนี้</p>
                  <span>ลองเปลี่ยนจังหวัด ระยะเวลา หรือเริ่มทริปเปล่าแล้วเลือกเส้นทางเองได้</span>
                </div>
              )}
              <RouteImportPreview
                route={previewRoute}
                tripHasItems={draft.items.length > 0}
                isPendingReplacement={pendingReplacementRouteId === previewRoute?.entityId}
                onImport={importSuggestedRoute}
              />
            </div>
          </section>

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
                <span className="planner-label">จังหวัดเริ่มต้น</span>
                <select value={draft.startingProvinceId} onChange={(event) => updateStartingProvince(event.target.value)}>
                  <option value="">เลือกจังหวัดเริ่มต้น</option>
                  {provinceOptions.map((province) => (
                    <option value={province.id} key={province.id}>{province.name}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="planner-label">วันออกเดินทาง</span>
                <input type="date" value={draft.departureDate} onInput={(event) => updateDepartureDate(event.currentTarget.value)} />
              </label>
              <label>
                <span className="planner-label">วันเดินทางกลับ</span>
                <input type="date" value={draft.returnDate} min={draft.departureDate} onInput={(event) => updateReturnDate(event.currentTarget.value)} />
              </label>
            </div>
            {migrationStatus === "migrated_flat_v1" || migrationStatus === "migrated_travel_dates" ? (
              <p className="planner-migration-state">
                {migrationStatus === "migrated_flat_v1"
                  ? "ย้ายฉบับร่างเดิมเป็นไทม์ไลน์รายวันแล้ว รายการเดิมถูกวางไว้ใน Day 1"
                  : "เพิ่มวันออกเดินทางและวันเดินทางกลับให้ฉบับร่างเดิมแล้ว รายการเดิมยังอยู่ครบ"}
              </p>
            ) : null}
            <p className="planner-notice" aria-live="polite">{notice}</p>
          </section>

          <section className="panel planner-catalog-panel">
            <div className="planner-panel-header">
              <div>
                <p>เพิ่มรายการเอง</p>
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

        <aside className="planner-sidebar">
          <section className="panel planner-summary-panel">
            <p>Trip Summary</p>
            <h2>{draft.name || "ทริปใหม่ของฉัน"}</h2>
            {selectedStartingProvince ? <span className="planner-starting-point">เริ่มจากจังหวัด{selectedStartingProvince.name}</span> : null}
            <span className="planner-starting-point">เดินทาง {draft.departureDate} ถึง {draft.returnDate}</span>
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
          </section>

          <section className="panel planner-ready-panel">
            <p>Ready to Go</p>
            <h2>พร้อมวางแผนทริปต่อ</h2>
            <a className="primary-button" href="/routes">หาเส้นทางเพิ่ม</a>
          </section>
        </aside>
      </section>
    </>
  );
}
