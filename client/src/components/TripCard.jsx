import { Link } from 'react-router-dom';

const fmt = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export default function TripCard({ trip, onDelete }) {
  const days = trip.itinerary?.reduce((n, d) => n + d.activities.length, 0) || 0;
  return (
    <article className="card trip-card">
      <div className="trip-head">
        <h3>{trip.name}</h3>
        <span className="chip">{trip.destination?.name || 'Destination removed'}</span>
      </div>
      <p className="muted">{fmt(trip.startDate)} – {fmt(trip.endDate)} · {trip.travellers} traveller{trip.travellers > 1 ? 's' : ''}</p>
      <p>{days} planned activit{days === 1 ? 'y' : 'ies'}</p>
      <p className="price">Budget: PKR {(trip.totalCost || 0).toLocaleString()} <span className="muted">(PKR {(trip.costPerTraveller || 0).toLocaleString()} each)</span></p>
      <div className="card-actions">
        <Link to={`/plan/${trip._id}`} className="btn btn-primary btn-sm">Edit &amp; itinerary</Link>
        <Link to={`/budget?trip=${trip._id}`} className="btn btn-outline btn-sm">Budget</Link>
        <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(trip)}>Delete</button>
      </div>
    </article>
  );
}
