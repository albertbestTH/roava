import type { Place } from "@/types/place";

export function RecommendedStops({ places }: { places: Place[] }) {
  if (places.length === 0) return null;

  return (
    <section className="route-detail-section">
      <div className="route-section-heading"><p>Recommended Stops</p><h2>จุดแวะที่แนะนำ</h2></div>
      <div className="recommended-stops-grid">
        {places.map((place) => (
          <article className="recommended-stop-card" key={place.id}>
            <img src={place.coverImageUrl} alt={place.nameTh} />
            <div>
              <small>{place.category}</small>
              <b>{place.nameTh}</b>
              <p>{place.shortDescription ?? place.roadTripNotes}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
