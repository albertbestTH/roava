import type { DataVerification, VerificationStatus } from "@/types/verification";

const verificationLabels: Record<VerificationStatus, string> = {
  verified: "ตรวจแล้ว",
  needs_check: "ควรตรวจสอบ",
  stale: "ข้อมูลเก่า",
  unknown: "ไม่ทราบสถานะ",
};

function formatVerifiedDate(value?: string) {
  if (!value) return undefined;
  return new Intl.DateTimeFormat("th-TH", { dateStyle: "medium" }).format(new Date(value));
}

export function VerificationBadge({ verification }: { verification: DataVerification }) {
  const verifiedDate = formatVerifiedDate(verification.lastVerifiedAt);
  return <span className={"verification-badge " + verification.status}>{verificationLabels[verification.status]}{verifiedDate ? " · " + verifiedDate : ""}</span>;
}
