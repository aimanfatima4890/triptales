import { Link } from 'react-router-dom';
import FavoriteButton from './FavoriteButton.jsx';

export const totalCost = (c = {}) => (c.transport || 0) + (c.accommodation || 0) + (c.food || 0) + (c.activities || 0);

export default function DestinationCard({ destination }) {
  const { _id, name, region, images, category, estimatedCost } = destination;
  return (
    <article className="card dest-card">
      <Link to={`/destinations/${_id}`} className="dest-link">
        <div className="dest-img">
          {images?.[0] ? (
            <img src={images[0]} alt={`${name}, ${region}`} loading="lazy" />
          ) : (
            <div className="img-fallback" aria-hidden="true">🏔️</div>
          )}
          {category?.name && <span className="chip chip-accent">{category.name}</span>}
        </div>
        <div className="card-body">
          <h3>{name}</h3>
          <p className="muted">{region}</p>
          <p className="price">From about PKR {totalCost(estimatedCost).toLocaleString()} <span className="muted">per person</span></p>
        </div>
      </Link>
      <FavoriteButton destination={destination} />
    </article>
  );
}
