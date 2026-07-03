"use client";

import { useEffect, useState } from "react";
import { PLANNER_DRAFT_CHANGED_EVENT, readPlannerDraft } from "@/lib/planner-storage";

function getPlannerItemCount() {
  return readPlannerDraft().items.length;
}

export function PlannerNavLink() {
  const [itemCount, setItemCount] = useState(0);

  useEffect(() => {
    function refreshItemCount() {
      setItemCount(getPlannerItemCount());
    }

    refreshItemCount();
    window.addEventListener(PLANNER_DRAFT_CHANGED_EVENT, refreshItemCount);
    window.addEventListener("storage", refreshItemCount);

    return () => {
      window.removeEventListener(PLANNER_DRAFT_CHANGED_EVENT, refreshItemCount);
      window.removeEventListener("storage", refreshItemCount);
    };
  }, []);

  return (
    <a className="planner-nav-link" href="/planner" aria-label={itemCount > 0 ? "วางแผนทริป มี " + itemCount + " รายการ" : "วางแผนทริป"}>
      <span>วางแผน</span>
      {itemCount > 0 ? <b>{itemCount}</b> : null}
    </a>
  );
}
