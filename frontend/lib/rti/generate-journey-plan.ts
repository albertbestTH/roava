import type {
  GenerateJourneyPlanResult,
  JourneyPace,
  JourneyPlanDay,
  JourneyPlanStop,
  JourneyPlanStopRole,
  TravelerJourneyConstraints,
} from "@/types/journey";
import type { RouteProfile, RouteProfileStop } from "@/types/route";

const stopsPerDayByPace: Record<JourneyPace, number> = {
  slow: 2,
  balanced: 3,
  active: 4,
};

function normalizeDays(value: number, warnings: string[]) {
  const numericDays = Number(value);
  if (!Number.isFinite(numericDays)) {
    warnings.push("จำนวนวันไม่ถูกต้อง จึงปรับเป็น 1 วัน");
    return 1;
  }

  const normalizedDays = Math.floor(numericDays);
  if (normalizedDays < 1) {
    warnings.push("จำนวนวันน้อยกว่า 1 วัน จึงปรับเป็น 1 วัน");
    return 1;
  }

  if (normalizedDays !== numericDays) {
    warnings.push("จำนวนวันถูกปัดลงเป็นจำนวนเต็มเพื่อให้จัดกลุ่มรายวันได้");
  }

  return normalizedDays;
}

function normalizePace(value: TravelerJourneyConstraints["pace"], warnings: string[]): JourneyPace {
  if (value && value in stopsPerDayByPace) return value;
  if (value) warnings.push("รูปแบบ Pace ไม่รู้จัก จึงใช้แบบ balanced");
  return "balanced";
}

function cloneStop(stop: RouteProfileStop, sourceRole: JourneyPlanStopRole, sequence: number): JourneyPlanStop {
  return {
    id: stop.id,
    label: stop.label,
    order: stop.order,
    dayNumber: stop.dayNumber,
    placeId: stop.placeId,
    note: stop.note,
    sourceRole,
    sequence,
  };
}

function uniqueStops(stops: RouteProfileStop[]) {
  const seen = new Set<string>();
  return stops.filter((stop) => {
    if (seen.has(stop.id)) return false;
    seen.add(stop.id);
    return true;
  });
}

function getTemplateSequence(profile: RouteProfile) {
  const sourceStops = profile.routeStops.length > 0
    ? profile.routeStops
    : uniqueStops([...profile.anchorStops, ...profile.coreStops, ...profile.optionalStops]);

  return [...sourceStops].sort((a, b) => a.order - b.order);
}

function getSequenceMap(profile: RouteProfile) {
  return new Map(getTemplateSequence(profile).map((stop, index) => [stop.id, index]));
}

function addStopsByRole(
  selected: JourneyPlanStop[],
  candidates: RouteProfileStop[],
  sourceRole: JourneyPlanStopRole,
  limit: number,
  sequenceMap: Map<string, number>,
) {
  const selectedIds = new Set(selected.map((stop) => stop.id));

  for (const stop of candidates) {
    if (selected.length >= limit || selectedIds.has(stop.id)) continue;
    selected.push(cloneStop(stop, sourceRole, sequenceMap.get(stop.id) ?? stop.order));
    selectedIds.add(stop.id);
  }
}

function selectStops(profile: RouteProfile, totalCapacity: number, warnings: string[]) {
  const sequenceMap = getSequenceMap(profile);
  const selected: JourneyPlanStop[] = [];

  addStopsByRole(selected, profile.anchorStops, "anchor", Number.MAX_SAFE_INTEGER, sequenceMap);

  if (selected.length > totalCapacity) {
    warnings.push("จำนวนวันน้อยกว่าจุด anchor ของเส้นทาง จึงคง anchor ไว้เพื่อรักษาแกน Journey");
  }

  addStopsByRole(selected, profile.coreStops, "core", Math.max(totalCapacity, selected.length), sequenceMap);
  addStopsByRole(selected, profile.optionalStops, "optional", Math.max(totalCapacity, selected.length), sequenceMap);

  return selected.sort((a, b) => a.sequence - b.sequence || a.order - b.order);
}

function getExcludedStopIds(profile: RouteProfile, selectedStops: JourneyPlanStop[]) {
  const selectedIds = new Set(selectedStops.map((stop) => stop.id));
  return getTemplateSequence(profile)
    .filter((stop) => !selectedIds.has(stop.id))
    .map((stop) => stop.id);
}

function groupStopsIntoDays(selectedStops: JourneyPlanStop[], normalizedDays: number, stopsPerDay: number): JourneyPlanDay[] {
  if (selectedStops.length === 0) {
    return [{
      dayNumber: 1,
      title: "วันที่ 1",
      stops: [],
      notes: ["ยังไม่มีจุดแวะที่พร้อมจัดลงแผนจาก Journey Template นี้"],
    }];
  }

  const dayCount = Math.max(1, Math.min(normalizedDays, selectedStops.length));
  const remainingStops = [...selectedStops];

  return Array.from({ length: dayCount }, (_, index) => {
    const remainingDays = dayCount - index;
    const targetCount = Math.ceil(remainingStops.length / remainingDays);
    const stopCount = Math.max(1, targetCount > stopsPerDay ? targetCount : Math.min(stopsPerDay, targetCount));
    const stops = remainingStops.splice(0, stopCount);

    return {
      dayNumber: index + 1,
      title: `วันที่ ${index + 1}`,
      stops,
      notes: stops.length < stopsPerDay ? ["จัดวันให้เบาลงตามจำนวนวันที่มี"] : [],
    };
  });
}

function buildExplanations(profile: RouteProfile, pace: JourneyPace, stopsPerDay: number, warnings: string[]) {
  const explanations = [
    `ใช้ Pace แบบ ${pace} = ${stopsPerDay} จุดสำคัญต่อวัน`,
    "เลือก anchor stops ก่อน แล้วตามด้วย core stops และ optional stops",
    "รักษาลำดับจุดแวะตาม Journey Template เดิม",
  ];

  if (profile.optionalStops.length > 0) {
    explanations.push("จุดแวะเสริมถูกเติมเมื่อยังมีความจุเหลือในจำนวนวันที่เลือก");
  }

  if (warnings.length > 0) {
    explanations.push("มีคำเตือนจากการปรับจำนวนวัน แต่ยังสร้างแผนที่ปลอดภัยได้");
  }

  return explanations;
}

export function generateJourneyPlan(profile: RouteProfile, constraints: TravelerJourneyConstraints): GenerateJourneyPlanResult {
  const warnings: string[] = [];
  const normalizedDays = normalizeDays(constraints.days, warnings);
  const pace = normalizePace(constraints.pace, warnings);
  const stopsPerDay = stopsPerDayByPace[pace];
  const totalCapacity = normalizedDays * stopsPerDay;
  const { minDays, maxDays } = profile.recommendedDurationRange;

  if (normalizedDays < Math.max(1, minDays)) {
    warnings.push("จำนวนวันน้อยกว่าระยะเวลาแนะนำ จึงสร้างแผนแบบย่อและลดจุดแวะเสริม");
  }

  if (normalizedDays > Math.max(maxDays, minDays)) {
    warnings.push("จำนวนวันมากกว่าระยะเวลาแนะนำ จึงคงจุดที่มีประโยชน์และจัดวันให้เบาลง");
  }

  const selectedStops = selectStops(profile, totalCapacity, warnings);
  const days = groupStopsIntoDays(selectedStops, normalizedDays, stopsPerDay);

  return {
    plan: {
      templateSlug: profile.slug,
      templateTitle: profile.title,
      requestedDays: constraints.days,
      normalizedDays,
      pace,
      stopsPerDay,
      selectedStopCount: selectedStops.length,
      days,
      excludedStopIds: getExcludedStopIds(profile, selectedStops),
      explanations: buildExplanations(profile, pace, stopsPerDay, warnings),
    },
    warnings,
  };
}
