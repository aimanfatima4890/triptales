import { useState } from 'react';
import { Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { tripsAPI, getErrorMessage } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';
import TripCard from '../components/TripCard.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function MyTrips() {
  const toast = useToast();
  const { data, setData, loading, error, reload } = useFetch(() => tripsAPI.getAll(), []);
  const [search, setSearch] = useState('');
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const trips = (data || []).filter((t) => t.name.toLowerCase().includes(search.trim().toLowerCase()));

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await tripsAPI.remove(toDelete._id);
      setData((list) => list.filter((t) => t._id !== toDelete._id));
      toast.success('Trip deleted');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  return (
    <div className="container page">
      <div className="section-head">
        <h1>My trips</h1>
        <Link to="/plan" className="btn btn-primary">+ New trip</Link>
      </div>

      {loading && <Loader text="Loading your trips…" />}
      <Alert message={error} onRetry={reload} />

      {data && data.length > 0 && (
        <div className="form-field search-small">
          <label htmlFor="trip-search">Search your trips</label>
          <input id="trip-search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Trip name" />
        </div>
      )}

      {data && data.length === 0 && (
        <EmptyState icon="🧳" title="No trips yet" text="Create your first trip and start building an itinerary." actionLabel="Plan a trip" actionTo="/plan" />
      )}
      {data && data.length > 0 && trips.length === 0 && <EmptyState icon="🔎" title="No trips match your search" />}

      <div className="grid grid-2">
        {trips.map((t) => <TripCard key={t._id} trip={t} onDelete={setToDelete} />)}
      </div>

      <ConfirmModal open={!!toDelete} message={toDelete ? `Delete the trip "${toDelete.name}"? This cannot be undone.` : ''} busy={deleting} onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
    </div>
  );
}
