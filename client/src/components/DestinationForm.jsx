import { useState } from 'react';
import FormField from './FormField.jsx';

const REGIONS = ['Gilgit-Baltistan', 'Khyber Pakhtunkhwa', 'Punjab', 'Sindh', 'Balochistan', 'Azad Kashmir', 'Islamabad'];
const toLines = (arr = []) => arr.join('\n');
const fromLines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

export default function DestinationForm({ initial, categories, onSubmit, onCancel, submitting }) {
  const c = initial?.estimatedCost || {};
  const [v, setV] = useState({
    name: initial?.name || '',
    region: initial?.region || '',
    category: initial?.category?._id || initial?.category || '',
    description: initial?.description || '',
    images: toLines(initial?.images),
    attractions: toLines(initial?.attractions),
    activities: toLines(initial?.activities),
    transport: c.transport ?? '',
    accommodation: c.accommodation ?? '',
    food: c.food ?? '',
    costActivities: c.activities ?? '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setV((x) => ({ ...x, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const er = {};
    if (v.name.trim().length < 2) er.name = 'Name must be at least 2 characters';
    if (!v.region) er.region = 'Choose a region';
    if (!v.category) er.category = 'Choose a category';
    if (v.description.trim().length < 20) er.description = 'Description must be at least 20 characters';
    ['transport', 'accommodation', 'food', 'costActivities'].forEach((k) => {
      if (v[k] !== '' && Number(v[k]) < 0) er[k] = 'Cost cannot be negative';
    });
    setErrors(er);
    if (Object.keys(er).length) return;
    onSubmit({
      name: v.name.trim(),
      region: v.region,
      category: v.category,
      description: v.description.trim(),
      images: fromLines(v.images),
      attractions: fromLines(v.attractions),
      activities: fromLines(v.activities),
      estimatedCost: { transport: Number(v.transport) || 0, accommodation: Number(v.accommodation) || 0, food: Number(v.food) || 0, activities: Number(v.costActivities) || 0 },
    });
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <h3>{initial ? 'Edit destination' : 'Add destination'}</h3>
      <FormField label="Name" name="name" value={v.name} onChange={handleChange} error={errors.name} />
      <div className="form-row">
        <FormField as="select" label="Region" name="region" value={v.region} onChange={handleChange} error={errors.region}>
          <option value="">Select region</option>
          {REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
        </FormField>
        <FormField as="select" label="Category" name="category" value={v.category} onChange={handleChange} error={errors.category}>
          <option value="">Select category</option>
          {categories.map((x) => <option key={x._id} value={x._id}>{x.name}</option>)}
        </FormField>
      </div>
      <FormField as="textarea" rows="4" label="Description" name="description" value={v.description} onChange={handleChange} error={errors.description} />
      <FormField as="textarea" rows="3" label="Image URLs" name="images" value={v.images} onChange={handleChange} hint="One image link per line" />
      <div className="form-row">
        <FormField as="textarea" rows="4" label="Popular attractions" name="attractions" value={v.attractions} onChange={handleChange} hint="One per line" />
        <FormField as="textarea" rows="4" label="Recommended activities" name="activities" value={v.activities} onChange={handleChange} hint="One per line" />
      </div>
      <div className="form-row cost-row">
        <FormField label="Transport (PKR)" name="transport" type="number" min="0" value={v.transport} onChange={handleChange} error={errors.transport} />
        <FormField label="Stay (PKR)" name="accommodation" type="number" min="0" value={v.accommodation} onChange={handleChange} error={errors.accommodation} />
        <FormField label="Food (PKR)" name="food" type="number" min="0" value={v.food} onChange={handleChange} error={errors.food} />
        <FormField label="Activities (PKR)" name="costActivities" type="number" min="0" value={v.costActivities} onChange={handleChange} error={errors.costActivities} />
      </div>
      <div className="form-actions">
        <button type="button" className="btn btn-outline" onClick={onCancel} disabled={submitting}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>{submitting ? 'Saving…' : 'Save destination'}</button>
      </div>
    </form>
  );
}
