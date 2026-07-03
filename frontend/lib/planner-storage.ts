import type { PlannerAddStatus, PlannerDraft, PlannerDraftItem, PlannerItemInput } from "@/types/planner";

export const PLANNER_STORAGE_KEY = "roava.tripDraft.v1";
export const PLANNER_DRAFT_CHANGED_EVENT = "roava:planner-draft-change";

function nowIso() {
  return new Date().toISOString();
}

function createId(prefix: string) {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return prefix + "-" + crypto.randomUUID();
  }

  return prefix + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2);
}

function normalizeItems(items: PlannerDraftItem[]) {
  return [...items]
    .sort((a, b) => a.order - b.order)
    .map((item, index) => ({ ...item, order: index + 1 }));
}

function resequenceItems(items: PlannerDraftItem[]) {
  return items.map((item, index) => ({ ...item, order: index + 1 }));
}

function isPlannerDraft(value: unknown): value is PlannerDraft {
  if (!value || typeof value !== "object") return false;
  const draft = value as PlannerDraft;
  return (
    typeof draft.id === "string" &&
    typeof draft.name === "string" &&
    typeof draft.durationDays === "number" &&
    Array.isArray(draft.items) &&
    typeof draft.createdAt === "string" &&
    typeof draft.updatedAt === "string"
  );
}

export function createPlannerDraft(): PlannerDraft {
  const timestamp = nowIso();

  return {
    id: createId("trip"),
    name: "ทริปใหม่ของฉัน",
    durationDays: 3,
    items: [],
    createdAt: timestamp,
    updatedAt: timestamp,
  };
}

export function readPlannerDraft(): PlannerDraft {
  if (typeof window === "undefined") return createPlannerDraft();

  try {
    const rawDraft = window.localStorage.getItem(PLANNER_STORAGE_KEY);
    if (!rawDraft) return createPlannerDraft();

    const parsedDraft = JSON.parse(rawDraft);
    if (!isPlannerDraft(parsedDraft)) return createPlannerDraft();

    return {
      ...parsedDraft,
      durationDays: Math.max(1, Math.min(14, Math.round(parsedDraft.durationDays))),
      items: normalizeItems(parsedDraft.items),
    };
  } catch {
    return createPlannerDraft();
  }
}

export function savePlannerDraft(draft: PlannerDraft) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PLANNER_STORAGE_KEY, JSON.stringify({ ...draft, items: normalizeItems(draft.items) }));
  window.dispatchEvent(new Event(PLANNER_DRAFT_CHANGED_EVENT));
}

export function clearPlannerDraft() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(PLANNER_STORAGE_KEY);
  window.dispatchEvent(new Event(PLANNER_DRAFT_CHANGED_EVENT));
}

export function hasPlannerItem(draft: PlannerDraft, item: PlannerItemInput) {
  return draft.items.some((draftItem) => draftItem.entityType === item.entityType && draftItem.entityId === item.entityId);
}

export function addPlannerItem(draft: PlannerDraft, item: PlannerItemInput): { draft: PlannerDraft; status: PlannerAddStatus } {
  if (hasPlannerItem(draft, item)) {
    return { draft, status: "duplicate" };
  }

  const timestamp = nowIso();
  const nextItem: PlannerDraftItem = {
    ...item,
    id: item.entityType + "-" + item.entityId,
    order: draft.items.length + 1,
    addedAt: timestamp,
  };

  return {
    draft: {
      ...draft,
      items: [...draft.items, nextItem],
      updatedAt: timestamp,
    },
    status: "added",
  };
}

export function removePlannerItem(draft: PlannerDraft, itemId: string): PlannerDraft {
  return {
    ...draft,
    items: normalizeItems(draft.items.filter((item) => item.id !== itemId)),
    updatedAt: nowIso(),
  };
}

export function movePlannerItem(draft: PlannerDraft, itemId: string, direction: -1 | 1): PlannerDraft {
  const items = normalizeItems(draft.items);
  const currentIndex = items.findIndex((item) => item.id === itemId);
  const nextIndex = currentIndex + direction;

  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= items.length) {
    return draft;
  }

  const nextItems = [...items];
  const [movedItem] = nextItems.splice(currentIndex, 1);
  nextItems.splice(nextIndex, 0, movedItem);

  return {
    ...draft,
    items: resequenceItems(nextItems),
    updatedAt: nowIso(),
  };
}
