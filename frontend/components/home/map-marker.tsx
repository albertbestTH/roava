export interface MapMarkerProps {
  className: string;
  label: number;
}

export function MapMarker({ className, label }: MapMarkerProps) {
  return <i className={className}>{label}</i>;
}
