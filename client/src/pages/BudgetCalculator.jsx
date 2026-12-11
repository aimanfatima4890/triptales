import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import useFetch from '../hooks/useFetch.js';
import { tripsAPI, getErrorMessage } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';
import BudgetForm from '../components/BudgetForm.jsx';
import BudgetSummary from '../components/BudgetSummary.jsx';
import FormField from '../components/FormField.jsx';

const EMPTY = { transport: '', accommodation: '', food: '', activities: '' };

export default function BudgetCalculator() {
  const { user } = useAuth();
  const toast = useToast();
  const [params] = useSearchParams();
  const [budget, setBudget] = useState(EMPTY);
  const [travellers, setTravellers] = useState(1);
  const [tripId, setTripId] = useState(params.get('trip') || '');
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  // logged-in users can load a trip and save the budget to it
  const trips = useFetch(() => (user ? tripsAPI.getAll() : Promise.resolve({ data: [] })), [user]);

  useEffect(() => {
    const trip = (trips.data || []).find((t) => t._id === tripId);
    if (trip) {
      setTravellers(trip.travellers);
      setBudget({
        transport: trip.budget?.transport || '',
        accommodation: trip.budget?.accommodation || '',
        food: trip.budget?.food || '',
        activities: trip.budget?.activities || '',
      });
    }
  }, [tripId, trips.data]);

  const handleChange = (name, value) => {
    setBudget((b) => ({ ...b, [name]: value }));
    setErrors((e) => ({ ...e, [name]: Number(value) < 0 ? 'Amount cannot be negative' : '' }));
  };

  const handleSave = async () => {
    const er = {};
    Object.entries(budget).forEach(([k, v]) => {
      if (Number(v) < 0) er[k] = 'Amount cannot be negative';
    });
    setErrors(er);
    if (Object.keys(er).length) return;
    setSaving(true);
    try {
      await tripsAPI.update(tripId, {
        budget: { transport: Number(budget.transport) || 0, accommodation: Number(budget.accommodation) || 0, food: Number(budget.food) || 0, activities: Number(budget.activities) || 0 },
      });
      toast.success('Budget saved to your trip');
      trips.reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="container page">
      <h1>Budget calculator</h1>
      <p className="muted">Enter your estimated costs. The total and the cost per traveller update as you type.</p>

      <div className="two-col">
        <form className="card form-card" onSubmit={(e) => e.preventDefault()} noValidate>
          {user && (trips.data || []).length > 0 && (
            <FormField as="select" label="Use a saved trip (optional)" name="trip" value={tripId} onChange={(e) => setTripId(e.target.value)}>
              <option value="">No trip: just calculate</option>
              {trips.data.map((t) => <option key={t._id} value={t._id}>{t.name}</option>)}
            </FormField>
          )}
          <FormField label="Number of travellers" name="travellers" type="number" min="1" value={travellers} disabled={!!tripId} onChange={(e) => setTravellers(e.target.value)} />
          <BudgetForm values={budget} errors={errors} onChange={handleChange} />
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={() => { setBudget(EMPTY); setErrors({}); }}>Reset</button>
            {tripId && <button type="button" className="btn btn-primary" onClick={handleSave} disabled={saving}>{saving ? 'Saving…' : 'Save to trip'}</button>}
          </div>
          {!user && <p className="muted"><Link to="/login">Log in</Link> to save a budget to one of your trips.</p>}
        </form>

        <BudgetSummary budget={budget} travellers={travellers} />
      </div>
    </div>
  );
}
