import { useState } from 'react';
import FormField from './FormField.jsx';

const toInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');

export default function TripForm({ initial = {}, destinations, onSubmit, submitting, submitLabel = 'Save trip' }) {
  const [values, setValues] = useState({
    name: initial.name || '',
    destination: initial.destination?._id || initial.destination || '',
    startDate: toInput(initial.startDate),
    endDate: toInput(initial.endDate),
    travellers: initial.travellers || 1,
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const er = {};
    if (values.name.trim().length < 3) er.name = 'Trip name must be at least 3 characters';
    if (!values.destination) er.destination = 'Please choose a destination';
    if (!values.startDate) er.startDate = 'Start date is required';
    if (!values.endDate) er.endDate = 'End date is required';
    if (values.startDate && values.endDate && values.endDate < values.startDate) er.endDate = 'End date must be on or after the start date';
    const n = Number(values.travellers);
    if (!Number.isInteger(n) || n < 1 || n > 50) er.travellers = 'Enter between 1 and 50 travellers';
    return er;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length === 0) onSubmit({ ...values, name: values.name.trim(), travellers: Number(values.travellers) });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <FormField label="Trip name" name="name" value={values.name} onChange={handleChange} error={errors.name} placeholder="e.g. Summer in Hunza" />
      <FormField as="select" label="Destination" name="destination" value={values.destination} onChange={handleChange} error={errors.destination}>
        <option value="">Select a destination</option>
        {destinations.map((d) => <option key={d._id} value={d._id}>{d.name} – {d.region}</option>)}
      </FormField>
      <div className="form-row">
        <FormField label="Start date" name="startDate" type="date" value={values.startDate} onChange={handleChange} error={errors.startDate} />
        <FormField label="End date" name="endDate" type="date" value={values.endDate} min={values.startDate} onChange={handleChange} error={errors.endDate} />
      </div>
      <FormField label="Number of travellers" name="travellers" type="number" min="1" max="50" value={values.travellers} onChange={handleChange} error={errors.travellers} />
      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>{submitting ? 'Saving…' : submitLabel}</button>
    </form>
  );
}
