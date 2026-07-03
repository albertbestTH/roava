"use client";

import { CheckCircle, ChevronDown, ChevronUp, Clock, Compass, Plus, RotateCcw, Trash2 } from "lucide-react";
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
import type {
  PlannerCatalogItem,
  PlannerDay,
  PlannerDraft,
  PlannerDraftItem,
  PlannerMigrationStatus,
  PlannerProvinceOption,
  PlannerTravelStyle,
} from "@/types/planner";

export interface TripPlannerProps {
  routeCatalog: PlannerCatalogItem[];
  placeCatalog: PlannerCatalogItem[];
  provinceOptions: PlannerProvinceOption[];
}

type SaveState = "idle" | "saving" | "saved";

const travelStyles: Array<{ id: PlannerTravelStyle; label: string; description: string; keywords: string[] }> = [
  { id: "scenic", label: "เน€เธเธเน€เธเธ”เน€เธเธเน€เธเธเน€เธเธเน€เธเธ เน€เธยเน€เธเธ‘เน€เธยเน€เธโฌเน€เธยเน€เธเธ…เน€เธเธ”เน€เธย", description: "เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธเธ”เน€เธเธ เน€เธยเน€เธเธเน€เธโ€เน€เธโ€“เน€เธยเน€เธเธ’เน€เธเธเน€เธเธเน€เธเธเน€เธย เน€เธยเน€เธเธ…เน€เธเธเน€เธโ€“เน€เธยเน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธโฌเน€เธเธเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธโ€เน€เธโ€”เน€เธเธเน€เธเธ”เน€เธย", keywords: ["เน€เธเธเน€เธเธ”เน€เธเธ", "scenic", "view", "lake", "river"] },
  { id: "weekend", label: "เน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธโ€เน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€เน€เธเธ’เน€เธเธเน€เธย", description: "เน€เธเธเน€เธเธเน€เธเธเน€เธเธเน€เธเธเน€เธเธ‘เน€เธยเน€เธย เน€เธเธเน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธ’เน€เธเธ เน€เธโฌเน€เธเธเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ‘เน€เธย 1-3 เน€เธเธเน€เธเธ‘เน€เธย", keywords: ["weekend", "short", "classic", "day"] },
  { id: "nature", label: "เน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธเธ’เน€เธโ€ขเน€เธเธ” เน€เธยเน€เธยเน€เธเธ“เน€เธโ€ขเน€เธย เน€เธเธเน€เธเธเน€เธโ€”เน€เธเธเน€เธเธ’เน€เธย", description: "เน€เธเธเน€เธเธเน€เธโ€”เน€เธเธเน€เธเธ’เน€เธย เน€เธยเน€เธยเน€เธเธ“เน€เธโ€ขเน€เธย เน€เธยเน€เธยเน€เธเธ’ เน€เธโฌเน€เธยเน€เธเธ—เน€เธยเน€เธเธเน€เธย เน€เธยเน€เธเธ…เน€เธเธเน€เธยเน€เธเธ—เน€เธยเน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธเธ’เน€เธโ€ขเน€เธเธ”", keywords: ["เน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธเธ’เน€เธโ€ขเน€เธเธ”", "เน€เธเธเน€เธเธเน€เธโ€”เน€เธเธเน€เธเธ’เน€เธย", "เน€เธยเน€เธยเน€เธเธ“เน€เธโ€ขเน€เธย", "nature", "park", "forest"] },
  { id: "culture", label: "เน€เธเธเน€เธเธ‘เน€เธโ€เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธเธ เน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€ขเน€เธเธ”เน€เธเธเน€เธเธ’เน€เธเธเน€เธโ€ขเน€เธเธเน€เธย", description: "เน€เธเธเน€เธเธ‘เน€เธโ€ เน€เธโฌเน€เธเธเน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธยเน€เธยเน€เธเธ’ เน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธย เน€เธยเน€เธเธ…เน€เธเธเน€เธยเน€เธเธเน€เธเธ…เน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€ขเน€เธเธ”เน€เธเธเน€เธเธ’เน€เธเธเน€เธโ€ขเน€เธเธเน€เธย", keywords: ["เน€เธเธเน€เธเธ‘เน€เธโ€", "temple", "history", "heritage", "culture", "community"] },
  { id: "coastal", label: "เน€เธโ€”เน€เธเธเน€เธโฌเน€เธเธ…เน€เธยเน€เธเธ…เน€เธเธเน€เธโ€“เน€เธยเน€เธยเน€เธโฌเน€เธเธ…เน€เธเธ•เน€เธเธเน€เธยเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ‘เน€เธยเน€เธย", description: "เน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ‘เน€เธยเน€เธย เน€เธเธเน€เธยเน€เธเธ’เน€เธเธ เน€เธเธเน€เธเธ’เน€เธโ€ เน€เธยเน€เธเธ…เน€เธเธเน€เธโฌเน€เธเธเน€เธเธ—เน€เธเธเน€เธยเน€เธโ€”เน€เธเธเน€เธโฌเน€เธเธ…", keywords: ["เน€เธโ€”เน€เธเธเน€เธโฌเน€เธเธ…", "เน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ‘เน€เธยเน€เธย", "coast", "beach", "island", "andaman"] },
  { id: "mountain", label: "เน€เธย เน€เธเธเน€เธโฌเน€เธยเน€เธเธ’ เน€เธโ€”เน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธยเน€เธย", description: "เน€เธย เน€เธเธเน€เธโฌเน€เธยเน€เธเธ’ เน€เธยเน€เธเธเน€เธโ€เน€เธยเน€เธเธเน€เธเธเน€เธเธ”เน€เธเธเน€เธเธเน€เธเธเน€เธย เน€เธยเน€เธเธ…เน€เธเธเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธโฌเน€เธเธเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ‘เน€เธยเน€เธยเน€เธเธ•เน€เธย", keywords: ["เน€เธโ€เน€เธเธเน€เธเธ", "เน€เธย เน€เธเธ", "เน€เธโฌเน€เธยเน€เธเธ’", "mountain", "doi", "hill"] },
];

function formatUpdatedAt(value: string) {
  try {
    return new Intl.DateTimeFormat("th-TH", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(value));
  } catch {
    return "เน€เธยเน€เธเธ“เน€เธเธ…เน€เธเธ‘เน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ–เน€เธย";
  }
}

function TripLoadingState() {
  return (
    <section className="roava-shell planner-loading">
      <div className="panel planner-loading-panel">
        <Clock size={22} aria-hidden="true" />
        <div>
          <h2>เน€เธยเน€เธเธ“เน€เธเธ…เน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธเธ…เน€เธโ€เน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธโ€</h2>
          <p>Roava เน€เธยเน€เธเธ“เน€เธเธ…เน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธเธ’เน€เธยเน€เธโฌเน€เธยเน€เธเธเน€เธเธ—เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธ•เน€เธย</p>
        </div>
      </div>
    </section>
  );
}

function TripEmptyState() {
  return (
    <div className="planner-empty-state panel">
      <h2>เน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธยเน€เธเธเน€เธเธ•เน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธย</h2>
      <p>เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธโ€ขเน€เธเธ‘เน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธยเน€เธเธ“เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธย เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธเธ’เน€เธยเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธโ€เน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธย เน€เธเธเน€เธเธเน€เธเธ—เน€เธเธเน€เธยเน€เธโ€ เนโฌยเน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเนโฌย เน€เธยเน€เธเธ’เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธ’เน€เธเธเน€เธเธ’เน€เธเธเน€เธเธ…เน€เธเธเน€เธโฌเน€เธเธเน€เธเธ•เน€เธเธเน€เธโ€เน€เธยเน€เธโ€เน€เธยเน€เธโฌเน€เธเธ…เน€เธเธ</p>
      <div>
        <a className="secondary-button" href="/routes">เน€เธโ€เน€เธเธเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธย</a>
        <a className="secondary-button" href="/places">เน€เธโ€เน€เธเธเน€เธเธเน€เธโ€“เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย</a>
      </div>
    </div>
  );
}

function DayOptions({ durationDays }: { durationDays: number }) {
  return (
    <>
      {Array.from({ length: durationDays }, (_, index) => {
        const dayNumber = index + 1;
        return <option value={dayNumber} key={dayNumber}>เน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย {dayNumber}</option>;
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
        <span className="planner-label">เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธเธ… Roava</span>
        <select value={selectedId} onChange={(event) => onSelect(event.target.value)}>
          <option value="">เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธ</option>
          {items.map((item) => (
            <option value={item.entityId} key={item.entityId}>{item.title}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="planner-label">เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธย</span>
        <select value={selectedDayNumber} onChange={(event) => onDaySelect(Number(event.target.value))}>
          <DayOptions durationDays={durationDays} />
        </select>
      </label>
      <button className="secondary-button" type="button" onClick={onAdd} disabled={!selectedId || isDuplicate}>
        <Plus size={15} aria-hidden="true" />
        {isDuplicate ? "เน€เธเธเน€เธเธ•เน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ" : "เน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธ"}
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
        <span>{item.entityType === "route" ? "เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธย" : "เน€เธเธเน€เธโ€“เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย"} #{item.order}</span>
        <h3>{item.title}</h3>
        {item.subtitle ? <p>{item.subtitle}</p> : null}
        <a href={item.sourcePath}>เน€เธโ€เน€เธเธเน€เธเธเน€เธเธ’เน€เธเธเน€เธเธ…เน€เธเธเน€เธโฌเน€เธเธเน€เธเธ•เน€เธเธเน€เธโ€</a>
      </div>
      <div className="planner-item-actions">
        <button type="button" aria-label={`เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธยเน€เธเธเน€เธย ${item.title} เน€เธยเน€เธเธ–เน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย ${day.dayNumber}`} onClick={() => onMoveWithinDay(-1)} disabled={index === 0}>
          <ChevronUp size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label={`เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธยเน€เธเธเน€เธย ${item.title} เน€เธเธ…เน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย ${day.dayNumber}`} onClick={() => onMoveWithinDay(1)} disabled={index === day.items.length - 1}>
          <ChevronDown size={16} aria-hidden="true" />
        </button>
        <button type="button" aria-label={`เน€เธเธ…เน€เธย ${item.title} เน€เธเธเน€เธเธเน€เธยเน€เธยเน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธย`} onClick={onRemove}>
          <Trash2 size={16} aria-hidden="true" />
        </button>
      </div>
      <label className="planner-day-transfer">
        <span className="planner-label">เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธย</span>
        <select value={day.dayNumber} onChange={(event) => onMoveToDay(Number(event.target.value))} aria-label={`เน€เธเธเน€เธยเน€เธเธ’เน€เธเธ ${item.title} เน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธ—เน€เธยเน€เธย`}>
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
          <h3>เน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย {day.dayNumber}</h3>
        </div>
        <span>{day.items.length} เน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธ</span>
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
          <p>เน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธยเน€เธเธเน€เธเธ•เน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธเธเน€เธเธ“เน€เธเธเน€เธเธเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธ•เน€เธย</p>
          <span>เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธเธเน€เธเธเน€เธเธ—เน€เธเธเน€เธเธเน€เธโ€“เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย เน€เธยเน€เธเธ…เน€เธยเน€เธเธเน€เธยเน€เธเธ“เน€เธเธเน€เธยเน€เธโ€เน€เธยเน€เธเธเน€เธยเน€เธโฌเน€เธยเน€เธยเน€เธเธ’เน€เธเธเน€เธเธ’เน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย {day.dayNumber}</span>
        </div>
      )}
    </article>
  );
}

export function TripPlanner({ routeCatalog, placeCatalog, provinceOptions }: TripPlannerProps) {
  const [draft, setDraft] = useState<PlannerDraft | null>(null);
  const [migrationStatus, setMigrationStatus] = useState<PlannerMigrationStatus>("fresh");
  const [selectedRouteId, setSelectedRouteId] = useState("");
  const [selectedPlaceId, setSelectedPlaceId] = useState("");
  const [selectedRouteDay, setSelectedRouteDay] = useState(1);
  const [selectedPlaceDay, setSelectedPlaceDay] = useState(1);
  const [guideStartingPoint, setGuideStartingPoint] = useState("");
  const [guideProvinceId, setGuideProvinceId] = useState("");
  const [guideDurationDays, setGuideDurationDays] = useState(3);
  const [guideTravelStyle, setGuideTravelStyle] = useState<PlannerTravelStyle>("scenic");
  const [notice, setNotice] = useState("เน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธเธเน€เธโ€“เน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ–เน€เธยเน€เธยเน€เธยเน€เธโฌเน€เธยเน€เธเธเน€เธเธ—เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธ•เน€เธยเน€เธยเน€เธโ€เน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€ขเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธโ€ขเน€เธเธ”");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const hasLoadedDraft = useRef(false);

  useEffect(() => {
    const result = readPlannerDraftWithMeta();
    const savedProvinceId = provinceOptions[0]?.id ?? "";
    const savedTravelStyle: PlannerTravelStyle = "scenic";
    setDraft(result.draft);
    setMigrationStatus(result.migrationStatus);
    setGuideStartingPoint(result.draft.startingPoint);
    setGuideDurationDays(result.draft.durationDays);
    setGuideProvinceId(savedProvinceId);
    setGuideTravelStyle(savedTravelStyle);
    setNotice(
      result.migrationStatus === "migrated_flat_v1"
        ? "เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธโฌเน€เธโ€เน€เธเธ”เน€เธเธเน€เธโฌเน€เธยเน€เธยเน€เธเธ’เน€เธเธเน€เธเธเน€เธย Day 1 เน€เธยเน€เธเธ…เน€เธยเน€เธเธ เน€เธยเน€เธเธเน€เธโ€เน€เธเธเน€เธเธ’เน€เธเธเน€เธเธ’เน€เธเธเน€เธโ€“เน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธ—เน€เธยเน€เธยเน€เธยเน€เธโ€เน€เธยเน€เธโฌเน€เธเธเน€เธย"
        : "เน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธเธเน€เธโ€“เน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ–เน€เธยเน€เธยเน€เธยเน€เธโฌเน€เธยเน€เธเธเน€เธเธ—เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธ•เน€เธยเน€เธยเน€เธโ€เน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€ขเน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธโ€ขเน€เธเธ”",
    );
    hasLoadedDraft.current = true;
  }, [provinceOptions]);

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
    () => getSuggestedRoutes(routeCatalog, guideProvinceId, guideDurationDays, guideTravelStyle),
    [routeCatalog, guideProvinceId, guideDurationDays, guideTravelStyle],
  );
  const selectedProvince = useMemo(
    () => provinceOptions.find((province) => province.id === guideProvinceId),
    [provinceOptions, guideProvinceId],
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
    setGuideDurationDays(durationDays);
    setNotice("เน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธ“เน€เธยเน€เธเธเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ เน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธยเน€เธเธเน€เธโ€“เน€เธเธเน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธเธเน€เธเธ’เน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธเน€เธโ€เน€เธโ€”เน€เธยเน€เธเธ’เน€เธเธเน€เธโฌเน€เธยเน€เธเธ—เน€เธยเน€เธเธเน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธเธ…เน€เธเธเน€เธเธ’เน€เธเธ");
  }

  function updateStartingPoint(startingPoint: string) {
    setGuideStartingPoint(startingPoint);
    updateDraft((current) => setPlannerStartingPoint(current, startingPoint));
  }

  function applyAssistedPreferences(current: PlannerDraft) {
    const withStartingPoint = setPlannerStartingPoint(current, guideStartingPoint.trim());
    return setPlannerDuration(withStartingPoint, guideDurationDays);
  }

  function addCatalogItem(item: PlannerCatalogItem | undefined, dayNumber: number) {
    if (!item) return;

    updateDraft((current) => {
      const result = addPlannerItemToDay(current, item, dayNumber);
      setNotice(result.status === "duplicate" ? "เน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ•เน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ" : `เน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธ เนโฌย${item.title}เนโฌย เน€เธยเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย ${dayNumber} เน€เธยเน€เธเธ…เน€เธยเน€เธเธ`);
      return result.draft;
    });
  }

  function addSuggestedRoute(route: PlannerCatalogItem) {
    updateDraft((current) => {
      const preparedDraft = applyAssistedPreferences(current);
      const result = addPlannerItemToDay(preparedDraft, route, 1);
      setNotice(
        result.status === "duplicate"
          ? "เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธยเน€เธเธ•เน€เธยเน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ เน€เธยเน€เธเธเน€เธโ€เน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธ‘เน€เธโ€เน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธ…เน€เธเธเน€เธเธ…เน€เธเธ“เน€เธโ€เน€เธเธ‘เน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€เน€เธย"
          : `เน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธ เนโฌย${route.title}เนโฌย เน€เธโฌเน€เธยเน€เธยเน€เธยเน€เธโ€ขเน€เธเธ‘เน€เธเธเน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโ€ขเน€เธเธ‘เน€เธยเน€เธยเน€เธโ€ขเน€เธยเน€เธยเน€เธยเน€เธย Day 1 เน€เธยเน€เธเธ…เน€เธยเน€เธเธ`,
      );
      return result.draft;
    });
  }

  function continueWithBlankTrip() {
    updateDraft((current) => applyAssistedPreferences(current));
    setNotice("เน€เธโ€ขเน€เธเธ‘เน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธ’เน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธโฌเน€เธยเน€เธเธ…เน€เธยเน€เธเธ’เน€เธยเน€เธเธ…เน€เธยเน€เธเธ เน€เธยเน€เธเธเน€เธโ€เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธยเน€เธเธ…เน€เธเธเน€เธเธเน€เธโ€“เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€เน€เธยเน€เธโ€”เน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธโ€");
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
    setGuideStartingPoint("");
    setGuideProvinceId(provinceOptions[0]?.id ?? "");
    setGuideDurationDays(nextDraft.durationDays);
    setGuideTravelStyle("scenic");
    setNotice("เน€เธเธ…เน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธเธเน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธยเน€เธโ€เน€เธยเน€เธโฌเน€เธเธ…เน€เธเธ");
  }

  return (
    <>
      <section className="roava-shell routes-page-hero planner-hero">
        <p>Trip Planner</p>
        <h1>เน€เธเธเน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธ•เน€เธโ€ขเน€เธเธ‘เน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธเธ</h1>
        <span>เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€เน€เธยเน€เธเธ…เน€เธเธ’เน€เธเธเน€เธโ€”เน€เธเธ’เน€เธย เน€เธเธเน€เธเธเน€เธเธเน€เธเธเน€เธโฌเน€เธเธเน€เธเธ…เน€เธเธ’ เน€เธยเน€เธเธ…เน€เธเธเน€เธเธเน€เธยเน€เธโ€ขเน€เธเธ…เน€เธยเน€เธยเน€เธเธ’เน€เธเธเน€เธโฌเน€เธโ€เน€เธเธ”เน€เธยเน€เธโ€”เน€เธเธ’เน€เธย เน€เธยเน€เธเธ…เน€เธยเน€เธเธเน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธยเน€เธยเน€เธย เน€เธเธเน€เธเธเน€เธเธ—เน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธโฌเน€เธยเน€เธเธ…เน€เธยเน€เธเธ’เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€เน€เธยเน€เธโ€”เน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธโ€</span>
      </section>

      <section className="roava-shell planner-layout">
        <div className="planner-main">
          <section className="panel planner-assisted-panel">
            <div className="planner-panel-header">
              <div>
                <p>Assisted Start</p>
                <h2>เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธเธ“เน€เธยเน€เธยเน€เธเธเน€เธยเน€เธเธ“เน€เธเธเน€เธเธ…เน€เธเธ’เน€เธเธเน€เธโ€ขเน€เธเธ‘เน€เธเธเน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธย</h2>
              </div>
              <Compass size={22} aria-hidden="true" />
            </div>
            <div className="planner-assisted-grid">
              <label>
                <span className="planner-label">เน€เธยเน€เธเธเน€เธโ€เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธโ€ขเน€เธยเน€เธย</span>
                <input value={guideStartingPoint} onChange={(event) => updateStartingPoint(event.target.value)} placeholder="เน€เธโฌเน€เธยเน€เธยเน€เธย เน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธโฌเน€เธโ€”เน€เธยเน€เธเธ, เน€เธโฌเน€เธยเน€เธเธ•เน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธย" />
              </label>
              <label>
                <span className="planner-label">เน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€เน€เธยเน€เธเธ…เน€เธเธ’เน€เธเธเน€เธโ€”เน€เธเธ’เน€เธย</span>
                <select value={guideProvinceId} onChange={(event) => setGuideProvinceId(event.target.value)}>
                  <option value="">เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€</option>
                  {provinceOptions.map((province) => (
                    <option value={province.id} key={province.id}>{province.name}</option>
                  ))}
                </select>
              </label>
              <label>
                <span className="planner-label">เน€เธเธเน€เธเธเน€เธเธเน€เธเธเน€เธโฌเน€เธเธเน€เธเธ…เน€เธเธ’</span>
                <select value={guideDurationDays} onChange={(event) => setGuideDurationDays(Number(event.target.value))}>
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <option value={day} key={day}>{day} เน€เธเธเน€เธเธ‘เน€เธย</option>
                  ))}
                </select>
              </label>
            </div>
            <div className="planner-style-grid" role="radiogroup" aria-label="เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธเธเน€เธยเน€เธโ€ขเน€เธเธ…เน€เธยเน€เธยเน€เธเธ’เน€เธเธเน€เธโฌเน€เธโ€เน€เธเธ”เน€เธยเน€เธโ€”เน€เธเธ’เน€เธย">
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
                  <p>เน€เธโ€ขเน€เธเธ‘เน€เธเธเน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธย</p>
                  <h3>{selectedProvince ? `เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธโฌเน€เธยเน€เธเธ•เน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธเธ‘เน€เธย${selectedProvince.name}` : "เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€เน€เธโฌเน€เธยเน€เธเธ—เน€เธยเน€เธเธเน€เธโ€เน€เธเธเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธย"}</h3>
                </div>
                <button className="secondary-button" type="button" onClick={continueWithBlankTrip} disabled={!guideProvinceId}>
                  เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธโฌเน€เธยเน€เธเธ…เน€เธยเน€เธเธ’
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
                        <small>{route.provinceNames?.slice(0, 3).join(" เธขเธ— ")}</small>
                      </div>
                      <button className="secondary-button" type="button" onClick={() => addSuggestedRoute(route)} disabled={hasPlannerItem(draft, route)}>
                        {hasPlannerItem(draft, route) ? "เน€เธเธเน€เธเธ•เน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ" : "เน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธยเน€เธเธ•เน€เธย"}
                      </button>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="planner-assisted-empty">
                  <p>เน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธยเน€เธเธเน€เธเธ•เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธยเน€เธโ€ขเน€เธเธเน€เธยเน€เธโฌเน€เธยเน€เธเธ—เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธ•เน€เธย</p>
                  <span>เน€เธเธ…เน€เธเธเน€เธยเน€เธโฌเน€เธยเน€เธเธ…เน€เธเธ•เน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธเธเน€เธเธ‘เน€เธโ€ เน€เธเธเน€เธเธเน€เธเธเน€เธเธเน€เธโฌเน€เธเธเน€เธเธ…เน€เธเธ’ เน€เธเธเน€เธเธเน€เธเธ—เน€เธเธเน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธโฌเน€เธยเน€เธเธ…เน€เธยเน€เธเธ’เน€เธยเน€เธเธ…เน€เธยเน€เธเธเน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€เน€เธย</span>
                </div>
              )}
            </div>
          </section>

          <section className="panel planner-control-panel">
            <div className="planner-panel-header">
              <div>
                <p>เน€เธโ€ขเน€เธเธ‘เน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธ’เน€เธโ€”เน€เธเธเน€เธเธ”เน€เธย</p>
                <h2>เน€เธเธเน€เธเธ’เน€เธเธเน€เธเธ…เน€เธเธเน€เธโฌเน€เธเธเน€เธเธ•เน€เธเธเน€เธโ€เน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธย</h2>
              </div>
              <div className={"planner-save-state " + saveState} aria-live="polite">
                <CheckCircle size={15} aria-hidden="true" />
                {saveState === "saving" ? "เน€เธยเน€เธเธ“เน€เธเธ…เน€เธเธ‘เน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ–เน€เธย" : "เน€เธยเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ–เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ"}
              </div>
            </div>
            <div className="planner-form-grid">
              <label>
                <span className="planner-label">เน€เธยเน€เธเธ—เน€เธยเน€เธเธเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธย</span>
                <input value={draft.name} onChange={(event) => updateTripName(event.target.value)} />
              </label>
              <label>
                <span className="planner-label">เน€เธยเน€เธเธเน€เธโ€เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธโ€ขเน€เธยเน€เธย</span>
                <input value={draft.startingPoint} onChange={(event) => updateStartingPoint(event.target.value)} placeholder="เน€เธโฌเน€เธยเน€เธยเน€เธย เน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธโฌเน€เธโ€”เน€เธยเน€เธเธ, เน€เธโฌเน€เธยเน€เธเธ•เน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธย" />
              </label>
              <label>
                <span className="planner-label">เน€เธเธเน€เธเธเน€เธเธเน€เธเธเน€เธโฌเน€เธเธเน€เธเธ…เน€เธเธ’เน€เธโ€”เน€เธเธเน€เธเธ”เน€เธย</span>
                <select value={draft.durationDays} onChange={(event) => updateDuration(Number(event.target.value))}>
                  {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                    <option value={day} key={day}>{day} เน€เธเธเน€เธเธ‘เน€เธย</option>
                  ))}
                </select>
              </label>
            </div>
            {migrationStatus === "migrated_flat_v1" ? (
              <p className="planner-migration-state">เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธยเน€เธโฌเน€เธโ€เน€เธเธ”เน€เธเธเน€เธโฌเน€เธยเน€เธยเน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธยเน€เธเธเน€เธเธ’เน€เธเธเน€เธเธเน€เธเธ‘เน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธเธ เน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธโฌเน€เธโ€เน€เธเธ”เน€เธเธเน€เธโ€“เน€เธเธเน€เธยเน€เธเธเน€เธเธ’เน€เธยเน€เธยเน€เธเธเน€เธยเน€เธยเน€เธย Day 1</p>
            ) : null}
            <p className="planner-notice" aria-live="polite">{notice}</p>
          </section>

          <section className="panel planner-catalog-panel">
            <div className="planner-panel-header">
              <div>
                <p>เน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธเน€เธเธเน€เธเธ’เน€เธเธเน€เธยเน€เธเธ’เน€เธเธเน€เธโฌเน€เธเธเน€เธย</p>
                <h2>เน€เธโฌเน€เธเธ…เน€เธเธ—เน€เธเธเน€เธยเน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธยเน€เธเธ…เน€เธเธเน€เธเธเน€เธโ€“เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย</h2>
              </div>
            </div>
            <div className="planner-picker-grid">
              <CatalogPicker
                title="เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธย"
                description="เน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธ Road Trip เน€เธโ€”เน€เธเธ•เน€เธยเน€เธเธเน€เธเธ•เน€เธเธเน€เธเธเน€เธเธเน€เธยเน€เธโฌเน€เธยเน€เธยเน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธเธ…เน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธยเน€เธเธเน€เธเธ‘เน€เธยเน€เธโฌเน€เธโ€เน€เธเธ”เน€เธยเน€เธโ€”เน€เธเธ’เน€เธย"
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
                title="เน€เธเธเน€เธโ€“เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย"
                description="เน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธเน€เธยเน€เธเธเน€เธโ€เน€เธยเน€เธเธเน€เธเธเน€เธโ€”เน€เธเธ•เน€เธยเน€เธเธเน€เธเธเน€เธเธ’เน€เธยเน€เธโฌเน€เธยเน€เธยเน€เธยเน€เธยเน€เธเธเน€เธยเน€เธยเน€เธยเน€เธยเน€เธยเน€เธยเน€เธโฌเน€เธโ€เน€เธเธ”เน€เธยเน€เธโ€”เน€เธเธ’เน€เธย"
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
                <h2>เน€เธยเน€เธโ€”เน€เธเธเน€เธยเน€เธยเน€เธเธ…เน€เธยเน€เธยเน€เธโ€”เน€เธเธเน€เธเธ”เน€เธย ({draft.items.length})</h2>
              </div>
              <button className="secondary-button" type="button" onClick={clearDraft}>
                <RotateCcw size={15} aria-hidden="true" />
                เน€เธเธ…เน€เธยเน€เธเธ’เน€เธยเน€เธยเน€เธยเน€เธเธ‘เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธย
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
          <h2>{draft.name || "เน€เธโ€”เน€เธเธเน€เธเธ”เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธยเน€เธยเน€เธเธเน€เธยเน€เธยเน€เธเธ‘เน€เธย"}</h2>
          {draft.startingPoint ? <span className="planner-starting-point">เน€เธโฌเน€เธเธเน€เธเธ”เน€เธยเน€เธเธเน€เธยเน€เธเธ’เน€เธย {draft.startingPoint}</span> : null}
          <div className="planner-summary-grid">
            <article>
              <span>เน€เธเธเน€เธเธเน€เธเธเน€เธเธเน€เธโฌเน€เธเธเน€เธเธ…เน€เธเธ’</span>
              <b>{draft.durationDays} เน€เธเธเน€เธเธ‘เน€เธย</b>
            </article>
            <article>
              <span>เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธย</span>
              <b>{routeCount}</b>
            </article>
            <article>
              <span>เน€เธเธเน€เธโ€“เน€เธเธ’เน€เธยเน€เธโ€”เน€เธเธ•เน€เธย</span>
              <b>{placeCount}</b>
            </article>
            <article>
              <span>เน€เธโ€”เน€เธเธ‘เน€เธยเน€เธยเน€เธเธเน€เธเธเน€เธโ€</span>
              <b>{draft.items.length}</b>
            </article>
          </div>
          <span className="planner-summary-note">เน€เธยเน€เธเธ‘เน€เธยเน€เธโ€”เน€เธเธ–เน€เธยเน€เธเธ…เน€เธยเน€เธเธ’เน€เธเธเน€เธเธเน€เธโ€: {formatUpdatedAt(draft.updatedAt)}</span>
          <a className="primary-button" href="/routes">เน€เธเธเน€เธเธ’เน€เธโฌเน€เธเธเน€เธยเน€เธยเน€เธโ€”เน€เธเธ’เน€เธยเน€เธโฌเน€เธยเน€เธเธ”เน€เธยเน€เธเธ</a>
        </aside>
      </section>
    </>
  );
}