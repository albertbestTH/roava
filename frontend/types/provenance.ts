export type SourceMetadataType = "official" | "editorial" | "community" | "map" | "partner" | "unknown";

export type SourceConfidence = "high" | "medium" | "low" | "unknown";

export interface SourceMetadata {
  id: string;
  label: string;
  type: SourceMetadataType;
  url?: string;
  retrievedAt?: string;
  note?: string;
}

export interface DataProvenance {
  sourceIds: string[];
  confidence: SourceConfidence;
  reviewedAt?: string;
  reviewedBy?: string;
  note?: string;
}
