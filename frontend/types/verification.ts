export type VerificationStatus = "verified" | "needs_check" | "stale" | "unknown";

export interface DataVerification {
  status: VerificationStatus;
  lastVerifiedAt?: string;
  verifiedBy?: string;
  sourceLabel?: string;
  sourceUrl?: string;
  note?: string;
}
