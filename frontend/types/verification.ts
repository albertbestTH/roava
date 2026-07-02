import type { DataProvenance, SourceMetadata } from "./provenance";

export type VerificationStatus = "verified" | "needs_check" | "stale" | "unknown";

export interface DataVerification {
  status: VerificationStatus;
  lastVerifiedAt?: string;
  verifiedBy?: string;
  sourceLabel?: string;
  sourceUrl?: string;
  sources?: SourceMetadata[];
  provenance?: DataProvenance;
  note?: string;
}
