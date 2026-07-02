import { Mountain } from "lucide-react";

export function RoavaLogo({ large = false }: { large?: boolean }) {
  return <div className={large ? "logo logo-large" : "logo"}><Mountain /><b>Roava</b></div>;
}
