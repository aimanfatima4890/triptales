import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { destinationsAPI } from '../services/api.js';
import FavoriteButton from '../components/FavoriteButton.jsx';
import { totalCost } from '../components/DestinationCard.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';

export default function DestinationDetails() {
  const { id } = useParams();
  const { data: d, loading, error, reload } = useFetch(() => destinationsAPI.getOne(id), [id]);
  const [active, setActive] = useState(0);

  if (loading) return <div className="container page"><Loader text="Loading destination…" /></div>;
  if (error) return <div className="container page"><Alert message={error} onRetry={reload} /><Link to="/explore" className="btn btn-outline">Back to destinations</Link></div>;
  if (!d) return null;

  const cost = d.estimatedCost || {};
  const rows = [['Transportation', cost.transport], ['Accommodation', cost.accommodation], ['Food', cost.food], ['Activities', cost.activities]];

  return (
    <div className="container page">
      <Link to="/explore" className="back-link">← All destinations</Link>
      <div className="details-head">
        <div>
          <h1>{d.name}</h1>
          <p className="muted">{d.region}{d.category?.name ? ` · ${d.category.name}` : ''}</p>
        </div>
        <div className="details-actions">
          <FavoriteButton destination={d} withLabel />
          <Link to={`/plan?destination=${d._id}`} className="btn btn-accent">Plan a trip here</Link>
        </div>
      </div>

      <div className="gallery">
        {d.images?.length > 0 ? (
          <>
            <img className="gallery-main" src={d.images[active]} alt={`${d.name} photo ${active + 1}`} />
            {d.images.length > 1 && (
              <div className="thumbs">
                {d.images.map((src, i) => (
                  <button key={src + i} type="button" className={i === active ? 'thumb active' : 'thumb'} onClick={() => setActive(i)} aria-label={`Show photo ${i + 1}`}>
                    <img src={src} alt="" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="img-fallback gallery-main" aria-hidden="true">🏔️</div>
        )}
      </div>

      <div className="details-grid">
        <section>
          <h2>About</h2>
          <p>{d.description}</p>
          {d.attractions?.length > 0 && (
            <>
              <h2>Popular attractions</h2>
              <ul className="tag-list">{d.attractions.map((a) => <li key={a} className="chip">{a}</li>)}</ul>
            </>
          )}
          {d.activities?.length > 0 && (
            <>
              <h2>Recommended activities</h2>
              <ul className="check-list">{d.activities.map((a) => <li key={a}>{a}</li>)}</ul>
            </>
          )}
        </section>

        <aside className="card cost-card">
          <h2>Estimated cost per person</h2>
          <ul className="budget-list">
            {rows.map(([label, v]) => <li key={label}><span>{label}</span><strong>PKR {(v || 0).toLocaleString()}</strong></li>)}
          </ul>
          <div className="budget-total"><span>Total</span><strong>PKR {totalCost(cost).toLocaleString()}</strong></div>
          <Link to="/budget" className="btn btn-outline btn-block">Open budget calculator</Link>
        </aside>
      </div>
    </div>
  );
}
