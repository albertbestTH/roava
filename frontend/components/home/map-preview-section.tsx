import { Home as HomeIcon, Map, MapPin, Route, Search, User, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Place } from "@/types/place";
import type { Route as RoadTripRoute } from "@/types/route";
import { SectionHeading } from "@/components/ui/section-heading";
import { FeaturedRoutesPanel } from "./featured-routes-panel";
import { MapMarker } from "./map-marker";

interface MapPreviewSectionProps {
  filters: string[];
  places: Place[];
  routes: RoadTripRoute[];
}

interface SideItem {
  icon: LucideIcon;
  label: string;
}

const sideItems: SideItem[] = [
  { icon: HomeIcon, label: "หน้าแรก" },
  { icon: Route, label: "เส้นทาง" },
  { icon: MapPin, label: "สถานที่" },
  { icon: Map, label: "แผนที่" },
  { icon: Users, label: "คอมมูนิตี้" },
  { icon: User, label: "โปรไฟล์" },
];

const mapPinClasses = ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8"];

function MapSidebar() {
  return (
    <aside>
      {sideItems.map((item, index) => <div key={item.label} className={index === 3 ? "active" : ""}><item.icon /> {item.label}</div>)}
    </aside>
  );
}

function MapSurface({ filters, places }: { filters: string[]; places: Place[] }) {
  return (
    <div className="map-area">
      <div className="search-box"><Search size={14} />ค้นหาสถานที่, เส้นทาง, จังหวัด...</div>
      <div className="filters">{filters.map((filter) => <span key={filter}>{filter}</span>)}</div>
      {places.map((place, index) => <MapMarker key={place.id} className={mapPinClasses[index]} label={index + 1} />)}
    </div>
  );
}

export function MapPreviewSection({ filters, places, routes }: MapPreviewSectionProps) {
  return (
    <section id="map" className="roava-shell section-block">
      <SectionHeading eyebrow="Interactive Map" title="เห็นภาพรวมทริปก่อนเริ่มเดินทาง" actionHref="/mobile-preview" actionLabel="ดู Mobile Preview" />
      <div className="map-layout">
        <div className="panel map-preview">
          <MapSidebar />
          <MapSurface filters={filters} places={places} />
        </div>
        <FeaturedRoutesPanel routes={routes} />
      </div>
    </section>
  );
}
