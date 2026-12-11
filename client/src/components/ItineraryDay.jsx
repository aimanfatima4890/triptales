export default function ItineraryDay({ day, onRemove }) {
  return (
    <section className="card itinerary-day">
      <h3>Day {day.day}</h3>
      <ul className="activity-list">
        {day.activities.map((a) => (
          <li key={a._id}>
            <div>
              <strong>{a.title}</strong>
              {a.time && <span className="chip">{a.time}</span>}
              {a.notes && <p className="muted">{a.notes}</p>}
            </div>
            <button type="button" className="btn btn-danger btn-sm" onClick={() => onRemove(day, a)} aria-label={`Remove ${a.title}`}>Remove</button>
          </li>
        ))}
      </ul>
    </section>
  );
}
