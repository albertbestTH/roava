"use client";

import { useEffect, useState } from "react";
import { addPlannerItem, hasPlannerItem, readPlannerDraft, savePlannerDraft } from "@/lib/planner-storage";
import type { PlannerItemInput } from "@/types/planner";

export interface AddToTripButtonProps {
  item: PlannerItemInput;
  label?: string;
  addedLabel?: string;
}

export function AddToTripButton({ item, label = "เพิ่มในทริป", addedLabel = "เพิ่มแล้ว" }: AddToTripButtonProps) {
  const [isReady, setIsReady] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    const draft = readPlannerDraft();
    const itemIsAdded = hasPlannerItem(draft, item);
    setIsAdded(itemIsAdded);
    setStatusMessage(itemIsAdded ? "รายการนี้อยู่ในทริปแล้ว" : "");
    setIsReady(true);
  }, [item.entityId, item.entityType]);

  function handleAddToTrip() {
    const draft = readPlannerDraft();
    const result = addPlannerItem(draft, item);
    savePlannerDraft(result.draft);
    setIsAdded(true);
    setStatusMessage(result.status === "duplicate" ? "รายการนี้อยู่ในทริปแล้ว" : "เพิ่มลงทริปแล้ว");
  }

  return (
    <span className="add-to-trip-control">
      <button className="primary-button" type="button" onClick={handleAddToTrip} disabled={!isReady}>
        {!isReady ? "กำลังโหลด..." : isAdded ? addedLabel : label}
      </button>
      {isAdded ? <a className="secondary-button" href="/planner">ดูทริป</a> : null}
      {statusMessage ? <small aria-live="polite">{statusMessage}</small> : null}
    </span>
  );
}
