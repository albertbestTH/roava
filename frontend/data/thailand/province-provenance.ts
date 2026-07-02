import type { DataProvenance, SourceMetadata } from "@/types/provenance";

export const provinceSources: SourceMetadata[] = [
  {
    id: "dopa-ccaatt",
    label: "Department of Provincial Administration official statistics registration system: CCAATT administrative directory",
    type: "official",
    url: "https://stat.bora.dopa.go.th/stat/statnew/statMenu/newStat/ccaa.php",
    retrievedAt: "2026-07-02",
    note: "Official Thai government administrative directory source for changwat, amphoe, tambon, and muban codes."
  }
];

export const provinceDatasetProvenance: DataProvenance = {
  sourceIds: ["dopa-ccaatt"],
  confidence: "high",
  reviewedAt: "2026-07-02",
  reviewedBy: "Codex",
  note: "Province names are prepared against the DOPA administrative directory source where available. Roava region labels use the documented six-region discovery convention."
};
