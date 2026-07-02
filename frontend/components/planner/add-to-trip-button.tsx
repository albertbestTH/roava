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

  useEffect(() => {
    const draft = readPlannerDraft();
    setIsAdded(hasPlannerItem(draft, item));
    setIsReady(true);
  }, [item.entityId, item.entityType]);

  function handleAddToTrip() {
    const draft = readPlannerDraft();
    const result = addPlannerItem(draft, item);
    savePlannerDraft(result.draft);
    setIsAdded(true);
  }

  return (
    <>
      <button className="primary-button" type="button" onClick={handleAddToTrip} disabled={!isReady}>
        {!isReady ? "กำลังโหลด..." : isAdded ? addedLabel : label}
      </button>
      {isAdded ? <a className="secondary-button" href="/planner">ดูทริป</a> : null}
    </>
  );
}
