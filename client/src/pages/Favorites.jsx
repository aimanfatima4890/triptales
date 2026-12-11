import { useFavorites } from '../context/FavoritesContext.jsx';
import DestinationCard from '../components/DestinationCard.jsx';
import Loader from '../components/Loader.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Favorites() {
  const { favorites, loading } = useFavorites();

  return (
    <div className="container page">
      <h1>My favourite destinations</h1>
      {loading && <Loader text="Loading your favourites…" />}
      {!loading && favorites.length === 0 && (
        <EmptyState icon="♡" title="No favourites yet" text="Tap the heart on any destination to save it here." actionLabel="Explore destinations" actionTo="/explore" />
      )}
      {favorites.length > 0 && (
        <div className="grid">
          {favorites.map((f) => <DestinationCard key={f._id} destination={f.destination} />)}
        </div>
      )}
    </div>
  );
}
