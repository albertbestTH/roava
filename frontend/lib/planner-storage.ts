import type {
  PlannerAddStatus,
  PlannerDay,
  PlannerDraft,
  PlannerDraftItem,
  PlannerDraftReadResult,
  PlannerItemInput,
  PlannerRouteImportPlan,
  PlannerRouteImportResult,
} from "@/types/planner";

export const PLANNER_STORAGE_KEY = "roava.tripDraft.v1";
export const PLANNER_DRAFT_CHANGED_EVENT = "roava:planner-draft-change";
export const PLANNER_DRAFT_VERSION = 3;

const DEFAULT_DURATION_DAYS = 3;
const MAX_DURATION_DAYS = 30;
const DEFAULT_TRIP_NAME = "ทริปใหม่ของฉัน";
const MOJIBAKE_NAME_MARKERS = [
  "\u0E40\u0E18\u2014",
  "\u0E40\u0E18\u0E03",
  "\u0E40\u0E18\u0083",
  "\u0E40\u0E18\u0089",
  "\u0E40\u0E19\u0083",
  "\u0E40\u0E19\u0088",
  "\u0E40\u0E19\u20AC",
  "\u0E40\u0E19\u2014",
  "\u0E40\u0E19\u2122",
  "\u00E0",
  "\u00C2",
  "\uFFFD",
];

function nowIso() {
  return new Date().toISOString();
}

function createId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return prefix + "-" + crypto.randomUUID();
  }

  return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

function clampDuration(value: unknown) {
  const duration = typeof value === "number" && Number.isFinite(value) ? Math.round(value) : DEFAULT_DURATION_DAYS;
  return Math.max(1, Math.min(MAX_DURATION_DAYS, duration));
}

function formatDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateInputValue(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;

  const [year, month, day] = value.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);

  if (parsed.getFullYear() !== year || parsed.getMonth() !== month - 1 || parsed.getDate() !== day) {
    return null;
  }

  return parsed;
}

function addDays(dateValue: string, daysToAdd: number) {
  const parsed = parseDateInputValue(dateValue) ?? new Date();
  const nextDate = new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
  nextDate.setDate(nextDate.getDate() + daysToAdd);
  return formatDateInputValue(nextDate);
}

function getInclusiveDurationDays(departureDate: string, returnDate: string) {
  const departure = parseDateInputValue(departureDate);
  const tripReturn = parseDateInputValue(returnDate);
  if (!departure || !tripReturn) return DEFAULT_DURATION_DAYS;

  const departureUtc = Date.UTC(departure.getFullYear(), departure.getMonth(), departure.getDate());
  const returnUtc = Date.UTC(tripReturn.getFullYear(), tripReturn.getMonth(), tripReturn.getDate());
  return Math.floor((returnUtc - departureUtc) / 86400000) + 1;
}

export function calculatePlannerDurationDays(departureDate: string, returnDate: string) {
  return clampDuration(getInclusiveDurationDays(departureDate, returnDate));
}

function normalizeTravelDates(departureDate: unknown, returnDate: unknown, fallbackDuration: unknown) {
  const fallbackDurationDays = clampDuration(fallbackDuration);
  const normalizedDeparture = parseDateInputValue(departureDate) ? String(departureDate) : formatDateInputValue(new Date());
  const fallbackReturn = addDays(normalizedDeparture, fallbackDurationDays - 1);
  let normalizedReturn = parseDateInputValue(returnDate) ? String(returnDate) : fallbackReturn;

  if (getInclusiveDurationDays(normalizedDeparture, normalizedReturn) < 1) {
    normalizedReturn = normalizedDeparture;
  }

  const rawDuration = getInclusiveDurationDays(normalizedDeparture, normalizedReturn);
  if (rawDuration > MAX_DURATION_DAYS) {
    normalizedReturn = addDays(normalizedDeparture, MAX_DURATION_DAYS - 1);
  }

  return {
    departureDate: normalizedDeparture,
    returnDate: normalizedReturn,
    durationDays: calculatePlannerDurationDays(normalizedDeparture, normalizedReturn),
  };
}

function clampDayNumber(dayNumber: number, durationDays: number) {
  return Math.max(1, Math.min(durationDays, Math.round(dayNumber) || 1));
}

function hasMojibakeName(value: string) {
  return /[\u0080-\u009F]/.test(value) || MOJIBAKE_NAME_MARKERS.some((marker) => value.includes(marker));
}

function normalizePlannerName(value: unknown) {
  if (typeof value !== "string") return DEFAULT_TRIP_NAME;
  return hasMojibakeName(value) ? DEFAULT_TRIP_NAME : value;
}

function getPlannerItemKey(item: Pick<PlannerItemInput, "entityType" | "entityId">) {
  return item.entityType + ":" + item.entityId;
}

function createDraftItem(item: PlannerItemInput, order: number, addedAt: string): PlannerDraftItem {
  return {
    ...item,
    id: item.entityType + "-" + item.entityId,
    order,
    addedAt,
  };
}

function normalizeItems(items: PlannerDraftItem[]) {
  return [...items]
    .filter((item) => item && typeof item.id === "string")
    .sort((a, b) => a.order - b.order)
    .map((item, index) => ({ ...item, order: index + 1 }));
}

function resequenceItems(items: PlannerDraftItem[]) {
  return items.map((item, index) => ({ ...item, order: index + 1 }));
}

function flattenDays(days: PlannerDay[]) {
  return days.flatMap((day) => normalizeItems(day.items));
}

function normalizeDays(durationDays: number, days: PlannerDay[], fallbackItems: PlannerDraftItem[] = []) {
  const buckets = new Map<number, PlannerDraftItem[]>();
  const incomingDays = days.length > 0 ? days : [{ dayNumber: 1, items: fallbackItems }];

  incomingDays.forEach((day) => {
    const dayNumber = clampDayNumber(day.dayNumber, durationDays);
    const currentItems = buckets.get(dayNumber) ?? [];
    buckets.set(dayNumber, [...currentItems, ...normalizeItems(day.items ?? [])]);
  });

  return Array.from({ length: durationDays }, (_, index) => {
    const dayNumber = index + 1;
    return {
      dayNumber,
      items: normalizeItems(buckets.get(dayNumber) ?? []),
    };
  });
}

function syncDraft(draft: PlannerDraft): PlannerDraft {
  const travelDates = normalizeTravelDates(draft.departureDate, draft.returnDate, draft.durationDays);
  const durationDays = travelDates.durationDays;
  const days = normalizeDays(durationDays, draft.days, draft.items);

  return {
    ...draft,
    version: PLANNER_DRAFT_VERSION,
    name: normalizePlannerName(draft.name),
    startingProvinceId: draft.startingProvinceId ?? "",
    startingPoint: draft.startingPoint ?? "",
    departureDate: travelDates.departureDate,
    returnDate: travelDates.returnDate,
    durationDays,
    days,
    items: flattenDays(days),
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object";
}

function migratePlannerDraft(value: unknown): PlannerDraftReadResult {
  const timestamp = nowIso();

  if (!isRecord(value)) {
    return { draft: createPlannerDraft(), migrationStatus: "fresh", hasStoredDraft: true };
  }

  const id = typeof value.id === "string" ? value.id : createId("trip");
  const name = normalizePlannerName(value.name);
  const startingProvinceId = typeof value.startingProvinceId === "string" ? value.startingProvinceId : "";
  const startingPoint = typeof value.startingPoint === "string" ? value.startingPoint : "";
  const durationDays = clampDuration(value.durationDays);
  const departureDate = typeof value.departureDate === "string" ? value.departureDate : "";
  const returnDate = typeof value.returnDate === "string" ? value.returnDate : "";
  const createdAt = typeof value.createdAt === "string" ? value.createdAt : timestamp;
  const updatedAt = typeof value.updatedAt === "string" ? value.updatedAt : timestamp;
  const legacyItems = Array.isArray(value.items) ? (value.items as PlannerDraftItem[]) : [];
  const incomingDays = Array.isArray(value.days) ? (value.days as PlannerDay[]) : [];
  const hasCurrentTravelFields = Boolean(startingProvinceId || departureDate || returnDate);
  const migrationStatus =
    value.version === PLANNER_DRAFT_VERSION && incomingDays.length > 0 && hasCurrentTravelFields
      ? "current"
      : incomingDays.length > 0
        ? "migrated_travel_dates"
        : "migrated_flat_v1";

  const draft = syncDraft({
    version: PLANNER_DRAFT_VERSION,
    id,
    name,
    startingProvinceId,
    startingPoint,
    departureDate,
    returnDate,
    durationDays,
    days: incomingDays,
    items: legacyItems,
    createdAt,
    updatedAt,
  });

  return { draft, migrationStatus, hasStoredDraft: true };
}

export function createPlannerDraft(): PlannerDraft {
  const timestamp = nowIso();
  const departureDate = formatDateInputValue(new Date());
  const returnDate = addDays(departureDate, DEFAULT_DURATION_DAYS - 1);
  const draft: PlannerDraft = {
    version: PLANNER_DRAFT_VERSION,
    id: createId("trip"),
    name: DEFAULT_TRIP_NAME,
    startingProvinceId: "",
    startingPoint: "",
    departureDate,
    returnDate,
    durationDays: DEFAULT_DURATION_DAYS,
    days: Array.from({ length: DEFAULT_DURATION_DAYS }, (_, index) => ({ dayNumber: index + 1, items: [] })),
    items: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  return syncDraft(draft);
}

export function readPlannerDraftWithMeta(): PlannerDraftReadResult {
  if (typeof window === "undefined") {
    return { draft: createPlannerDraft(), migrationStatus: "fresh", hasStoredDraft: false };
  }

  try {
    const rawDraft = window.localStorage.getItem(PLANNER_STORAGE_KEY);
    if (!rawDraft) return { draft: createPlannerDraft(), migrationStatus: "fresh", hasStoredDraft: false };

    return migratePlannerDraft(JSON.parse(rawDraft));
  } catch {
    return { draft: createPlannerDraft(), migrationStatus: "fresh", hasStoredDraft: true };
  }
}

export function readPlannerDraft(): PlannerDraft {
  return readPlannerDraftWithMeta().draft;
}

export function savePlannerDraft(draft: PlannerDraft) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify(syncDraft(draft)));
  window.dispatchEvent(new Event(PLANNER_DRAFT_CHANGED_EVENT));
}

export function clearPlannerDraft() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PLANNER_STORAGE_KEY);
  window.dispatchEvent(new Event(PLANNER_DRAFT_CHANGED_EVENT));
}

export function getPlannerItems(draft: PlannerDraft) {
  return flattenDays(draft.days);
}

export function hasPlannerItem(draft: PlannerDraft, item: PlannerItemInput) {
  const itemKey = getPlannerItemKey(item);
  return getPlannerItems(draft).some((draftItem) => getPlannerItemKey(draftItem) === itemKey);
}

export function setPlannerDuration(draft: PlannerDraft, durationDays: number): PlannerDraft {
  const normalizedDuration = clampDuration(durationDays);
  return syncDraft({
    ...draft,
    durationDays: normalizedDuration,
    returnDate: addDays(draft.departureDate, normalizedDuration - 1),
    updatedAt: nowIso(),
  });
}

export function setPlannerStartingPoint(draft: PlannerDraft, startingPoint: string): PlannerDraft {
  return syncDraft({
    ...draft,
    startingPoint,
    updatedAt: nowIso(),
  });
}

export function setPlannerStartingProvince(draft: PlannerDraft, startingProvinceId: string): PlannerDraft {
  return syncDraft({
    ...draft,
    startingProvinceId,
    updatedAt: nowIso(),
  });
}

export function setPlannerTravelDates(draft: PlannerDraft, departureDate: string, returnDate: string): PlannerDraft {
  const travelDates = normalizeTravelDates(departureDate, returnDate, draft.durationDays);

  return syncDraft({
    ...draft,
    departureDate: travelDates.departureDate,
    returnDate: travelDates.returnDate,
    durationDays: travelDates.durationDays,
    updatedAt: nowIso(),
  });
}

export function addPlannerItemToDay(
  draft: PlannerDraft,
  item: PlannerItemInput,
  dayNumber = 1,
): { draft: PlannerDraft; status: PlannerAddStatus } {
  if (hasPlannerItem(draft, item)) {
    return { draft, status: "duplicate" };
  }

  const timestamp = nowIso();
  const targetDayNumber = clampDayNumber(dayNumber, draft.durationDays);
  const days = draft.days.map((day) => {
    if (day.dayNumber !== targetDayNumber) return day;

    const nextItem = createDraftItem(item, day.items.length + 1, timestamp);

    return { ...day, items: [...day.items, nextItem] };
  });

  return {
    draft: syncDraft({ ...draft, days, updatedAt: timestamp }),
    status: "added",
  };
}

export function importRouteTimeline(draft: PlannerDraft, routeImport: PlannerRouteImportPlan): PlannerRouteImportResult {
  const timestamp = nowIso();
  const importDayNumbers = routeImport.days.map((day) => day.dayNumber).filter((dayNumber) => dayNumber > 0);
  const requiredDuration = Math.max(routeImport.durationDays, ...importDayNumbers, 1);
  const durationDays = clampDuration(Math.max(draft.durationDays, requiredDuration));
  const seenItems = new Set<string>();
  let skippedDuplicateCount = 0;

  function addUniqueItem(items: PlannerDraftItem[], item: PlannerItemInput) {
    const itemKey = getPlannerItemKey(item);
    if (seenItems.has(itemKey)) {
      skippedDuplicateCount += 1;
      return;
    }

    seenItems.add(itemKey);
    items.push(createDraftItem(item, items.length + 1, timestamp));
  }

  const days = Array.from({ length: durationDays }, (_, index) => {
    const dayNumber = index + 1;
    const importedItems: PlannerDraftItem[] = [];
    const routeDays = routeImport.days.filter((day) => day.dayNumber === dayNumber);

    if (dayNumber === 1) {
      addUniqueItem(importedItems, routeImport.routeItem);
    }

    routeDays.forEach((routeDay) => {
      [...routeDay.stops]
        .sort((a, b) => a.order - b.order)
        .forEach((stop) => addUniqueItem(importedItems, stop));
    });

    return { dayNumber, items: importedItems };
  });
  const importedCount = days.reduce((total, day) => total + day.items.length, 0);

  return {
    draft: syncDraft({
      ...draft,
      durationDays,
      returnDate: addDays(draft.departureDate, durationDays - 1),
      days,
      items: [],
      updatedAt: timestamp,
    }),
    importedCount,
    skippedDuplicateCount,
    durationExtended: durationDays > draft.durationDays,
    durationDays,
  };
}

export function createPlannerDraftFromRouteImport(routeImport: PlannerRouteImportPlan): PlannerRouteImportResult {
  const freshDraft = createPlannerDraft();
  const durationDays = clampDuration(routeImport.durationDays);
  const exactDurationDraft = syncDraft({
    ...freshDraft,
    durationDays,
    returnDate: addDays(freshDraft.departureDate, durationDays - 1),
    days: Array.from({ length: durationDays }, (_, index) => ({ dayNumber: index + 1, items: [] })),
    items: [],
  });

  return importRouteTimeline(exactDurationDraft, {
    ...routeImport,
    durationDays,
  });
}

export function addPlannerItem(draft: PlannerDraft, item: PlannerItemInput): { draft: PlannerDraft; status: PlannerAddStatus } {
  return addPlannerItemToDay(draft, item, 1);
}

export function removePlannerItem(draft: PlannerDraft, itemId: string): PlannerDraft {
  const days = draft.days.map((day) => ({
    ...day,
    items: normalizeItems(day.items.filter((item) => item.id !== itemId)),
  }));

  return syncDraft({ ...draft, days, updatedAt: nowIso() });
}

export function movePlannerItemWithinDay(draft: PlannerDraft, itemId: string, direction: -1 | 1): PlannerDraft {
  const days = draft.days.map((day) => {
    const items = normalizeItems(day.items);
    const currentIndex = items.findIndex((item) => item.id === itemId);
    const nextIndex = currentIndex + direction;

    if (currentIndex < 0 || nextIndex < 0 || nextIndex >= items.length) {
      return day;
    }

    const nextItems = [...items];
    const [movedItem] = nextItems.splice(currentIndex, 1);
    nextItems.splice(nextIndex, 0, movedItem);

    return { ...day, items: resequenceItems(nextItems) };
  });

  return syncDraft({ ...draft, days, updatedAt: nowIso() });
}

export function movePlannerItemToDay(draft: PlannerDraft, itemId: string, targetDayNumber: number): PlannerDraft {
  const targetDay = clampDayNumber(targetDayNumber, draft.durationDays);
  const currentDay = draft.days.find((day) => day.items.some((item) => item.id === itemId))?.dayNumber;
  if (!currentDay || currentDay === targetDay) return draft;

  let movedItem: PlannerDraftItem | undefined;

  const daysWithoutItem = draft.days.map((day) => {
    const item = day.items.find((candidate) => candidate.id === itemId);
    if (item) movedItem = item;

    return {
      ...day,
      items: normalizeItems(day.items.filter((candidate) => candidate.id !== itemId)),
    };
  });

  if (!movedItem) return draft;

  const itemToMove = movedItem;
  const days = daysWithoutItem.map((day) => {
    if (day.dayNumber !== targetDay) return day;
    return {
      ...day,
      items: normalizeItems([...day.items, { ...itemToMove, order: day.items.length + 1 }]),
    };
  });

  return syncDraft({ ...draft, days, updatedAt: nowIso() });
}

export function movePlannerItem(draft: PlannerDraft, itemId: string, direction: -1 | 1): PlannerDraft {
  return movePlannerItemWithinDay(draft, itemId, direction);
}
