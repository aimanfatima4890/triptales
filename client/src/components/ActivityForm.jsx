import { useState } from 'react';
import FormField from './FormField.jsx';

export default function ActivityForm({ totalDays, onAdd, submitting }) {
  const [values, setValues] = useState({ day: 1, title: '', time: '', notes: '' });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const er = {};
    if (values.title.trim().length < 2) er.title = 'Activity title must be at least 2 characters';
    setErrors(er);
    if (Object.keys(er).length) return;
    const ok = await onAdd({ ...values, day: Number(values.day), title: values.title.trim() });
    if (ok) setValues((v) => ({ ...v, title: '', time: '', notes: '' })); // keep the chosen day
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <h3>Add an activity</h3>
      <div className="form-row">
        <FormField as="select" label="Day" name="day" value={values.day} onChange={handleChange}>
          {Array.from({ length: totalDays }, (_, i) => <option key={i + 1} value={i + 1}>Day {i + 1}</option>)}
        </FormField>
        <FormField label="Time (optional)" name="time" type="time" value={values.time} onChange={handleChange} />
      </div>
      <FormField label="Activity" name="title" value={values.title} onChange={handleChange} error={errors.title} placeholder="e.g. Visit Baltit Fort" />
      <FormField as="textarea" rows="2" label="Notes (optional)" name="notes" value={values.notes} onChange={handleChange} maxLength={300} />
      <button type="submit" className="btn btn-accent" disabled={submitting}>{submitting ? 'Adding…' : 'Add activity'}</button>
    </form>
  );
}
