import { useState } from 'react';
import { useParams, useNavigate, useSearchParams, Link } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { tripsAPI, destinationsAPI, getErrorMessage } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';
import TripForm from '../components/TripForm.jsx';
import ActivityForm from '../components/ActivityForm.jsx';
import ItineraryDay from '../components/ItineraryDay.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';

const dayCount = (s, e) => Math.max(1, Math.round((new Date(e) - new Date(s)) / 86400000) + 1);

export default function TripPlanner() {
  const { id } = useParams();
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();
  const [saving, setSaving] = useState(false);
  const [adding, setAdding] = useState(false);
  const [toRemove, setToRemove] = useState(null);

  const dests = useFetch(() => destinationsAPI.getAll(), []);
  const trip = useFetch(() => (id ? tripsAPI.getOne(id) : Promise.resolve({ data: null })), [id]);

  if (dests.loading || trip.loading) return <div className="container page"><Loader text="Loading planner…" /></div>;
  if (dests.error || trip.error) {
    return (
      <div className="container page">
        <Alert message={dests.error || trip.error} onRetry={() => { dests.reload(); trip.reload(); }} />
        <Link to="/my-trips" className="btn btn-outline">Back to my trips</Link>
      </div>
    );
  }

  const current = trip.data;

  const handleSave = async (values) => {
    setSaving(true);
    try {
      if (current) {
        const res = await tripsAPI.update(current._id, values);
        trip.setData(res.data);
        toast.success('Trip updated');
      } else {
        const res = await tripsAPI.create(values);
        toast.success('Trip created. Now add your itinerary!');
        navigate(`/plan/${res.data._id}`);
      }
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  const handleAdd = async (activity) => {
    setAdding(true);
    try {
      const res = await tripsAPI.addActivity(current._id, activity);
      trip.setData(res.data);
      toast.success('Activity added');
      return true;
    } catch (err) {
      toast.error(getErrorMessage(err));
      return false;
    } finally {
      setAdding(false);
    }
  };

  const confirmRemove = async () => {
    setAdding(true);
    try {
      const res = await tripsAPI.removeActivity(current._id, toRemove.day._id, toRemove.activity._id);
      trip.setData(res.data);
      toast.success('Activity removed');
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setAdding(false);
      setToRemove(null);
    }
  };

  const initial = current || { destination: params.get('destination') || '' };

  return (
    <div className="container page">
      <h1>{current ? 'Edit trip' : 'Plan a new trip'}</h1>
      <p className="muted">{current ? 'Update your trip details and build the day-by-day itinerary.' : 'Choose a destination, dates and number of travellers.'}</p>

      <div className="two-col">
        <div>
          {/* key makes the form reload when a different trip is opened */}
          <TripForm key={current?._id || 'new'} initial={initial} destinations={dests.data || []} onSubmit={handleSave} submitting={saving} submitLabel={current ? 'Update trip' : 'Create trip'} />
          {current && <Link to={`/budget?trip=${current._id}`} className="btn btn-outline btn-block mt">Calculate budget for this trip</Link>}
        </div>

        {current && (
          <div>
            <ActivityForm totalDays={dayCount(current.startDate, current.endDate)} onAdd={handleAdd} submitting={adding} />
          </div>
        )}
      </div>

      {current && (
        <section className="itinerary">
          <h2>Itinerary</h2>
          {current.itinerary.length === 0 ? (
            <EmptyState icon="📝" title="No activities yet" text="Add your first activity using the form above." />
          ) : (
            <div className="grid grid-2">
              {current.itinerary.map((day) => (
                <ItineraryDay key={day._id} day={day} onRemove={(d, a) => setToRemove({ day: d, activity: a })} />
              ))}
            </div>
          )}
        </section>
      )}

      <ConfirmModal open={!!toRemove} confirmLabel="Remove" message={toRemove ? `Remove "${toRemove.activity.title}" from day ${toRemove.day.day}?` : ''} busy={adding} onConfirm={confirmRemove} onCancel={() => setToRemove(null)} />
    </div>
  );
}
