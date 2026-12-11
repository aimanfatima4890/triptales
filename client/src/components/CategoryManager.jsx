import { useState } from 'react';
import FormField from './FormField.jsx';
import ConfirmModal from './ConfirmModal.jsx';
import EmptyState from './EmptyState.jsx';
import { categoriesAPI, getErrorMessage } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';

export default function CategoryManager({ categories, onChanged }) {
  const toast = useToast();
  const [form, setForm] = useState({ name: '', description: '' });
  const [editing, setEditing] = useState(null); // category being edited
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const reset = () => {
    setForm({ name: '', description: '' });
    setEditing(null);
    setError('');
  };

  const startEdit = (c) => {
    setEditing(c);
    setForm({ name: c.name, description: c.description || '' });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return setError('Category name must be at least 2 characters');
    setSaving(true);
    try {
      if (editing) {
        await categoriesAPI.update(editing._id, form);
        toast.success('Category updated');
      } else {
        await categoriesAPI.create(form);
        toast.success('Category added');
      }
      reset();
      onChanged();
    } catch (err) {
      setError(getErrorMessage(err)); // typed data stays in the form
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setSaving(true);
    try {
      await categoriesAPI.remove(toDelete._id);
      toast.success('Category deleted');
      onChanged();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
      setToDelete(null);
    }
  };

  return (
    <div className="two-col">
      <form className="card form-card" onSubmit={handleSubmit} noValidate>
        <h3>{editing ? 'Edit category' : 'Add category'}</h3>
        <FormField label="Name" name="catName" value={form.name} error={error} onChange={(e) => { setForm({ ...form, name: e.target.value }); setError(''); }} />
        <FormField label="Description (optional)" name="catDesc" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <div className="form-actions">
          {editing && <button type="button" className="btn btn-outline" onClick={reset}>Cancel</button>}
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Saving…' : editing ? 'Update category' : 'Add category'}</button>
        </div>
      </form>

      <div>
        {categories.length === 0 ? (
          <EmptyState icon="🏷️" title="No categories yet" text="Add your first category using the form." />
        ) : (
          <ul className="card plain-list">
            {categories.map((c) => (
              <li key={c._id}>
                <div><strong>{c.name}</strong><p className="muted">{c.description || 'No description'}</p></div>
                <div className="row-actions">
                  <button type="button" className="btn btn-outline btn-sm" onClick={() => startEdit(c)}>Edit</button>
                  <button type="button" className="btn btn-danger btn-sm" onClick={() => setToDelete(c)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ConfirmModal open={!!toDelete} message={toDelete ? `Delete the category "${toDelete.name}"?` : ''} busy={saving} onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
    </div>
  );
}
