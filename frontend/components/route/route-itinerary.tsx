import { formatRouteDriveTime } from "./route-format";
import type { RouteDayWithStops, ResolvedRouteStop } from "./route-detail-types";

function StopRow({ resolvedStop }: { resolvedStop: ResolvedRouteStop }) {
  const place = resolvedStop.place;
  const stopName = place?.nameTh ?? resolvedStop.stop.customName ?? "จุดแวะ";
  const stopNotes = place?.roadTripNotes ?? place?.shortDescription ?? resolvedStop.stop.note;

  return (
    <li>
      <i>{resolvedStop.stop.order}</i>
      <div>
        <span>{resolvedStop.stop.estimatedArrivalTime ?? "เวลาอิสระ"}</span>
        <b>{stopName}</b>
        {stopNotes ? <p>{stopNotes}</p> : null}
      </div>
    </li>
  );
}

export function RouteItinerary({ days }: { days: RouteDayWithStops[] }) {
  return (
    <section id="itinerary" className="route-detail-section">
      <div className="route-section-heading"><p>Itinerary</p><h2>แผนการเดินทาง</h2></div>
      <div className="route-itinerary-list">
        {days.map(({ day, stops }) => (
          <article className="panel route-day-card" key={day.dayNumber}>
            <header>
              <div><span>Day {day.dayNumber}</span><h3>{day.title ?? "แผนเดินทางวันที่ " + day.dayNumber}</h3></div>
              <small>{day.estimatedDistanceKm ?? "-"} กม. · {formatRouteDriveTime(day.estimatedDurationMinutes)}</small>
            </header>
            {day.summary ? <p>{day.summary}</p> : null}
            <ol>{stops.map((resolvedStop) => <StopRow key={resolvedStop.stop.id} resolvedStop={resolvedStop} />)}</ol>
          </article>
        ))}
      </div>
    </section>
  );
}
