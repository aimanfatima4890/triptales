import { useState } from 'react';
import useFetch from '../hooks/useFetch.js';
import { adminAPI, destinationsAPI, categoriesAPI, getErrorMessage } from '../services/api.js';
import { useToast } from '../context/ToastContext.jsx';
import DestinationForm from '../components/DestinationForm.jsx';
import CategoryManager from '../components/CategoryManager.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';

const STAT_LABELS = [['destinations', 'Destinations'], ['categories', 'Categories'], ['users', 'Users'], ['trips', 'Trips'], ['favorites', 'Favourites']];

export default function AdminDashboard() {
  const toast = useToast();
  const [tab, setTab] = useState('destinations');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const [search, setSearch] = useState('');

  const stats = useFetch(() => adminAPI.stats(), []);
  const dests = useFetch(() => destinationsAPI.getAll(), []);
  const cats = useFetch(() => categoriesAPI.getAll(), []);

  const refresh = () => {
    stats.reload();
    dests.reload();
    cats.reload();
  };

  const openForm = (d = null) => {
    setEditing(d);
    setShowForm(true);
  };
  const closeForm = () => {
    setEditing(null);
    setShowForm(false);
  };

  const handleSave = async (values) => {
    setSaving(true);
    try {
      if (editing) {
        await destinationsAPI.update(editing._id, values);
        toast.success('Destination updated');
      } else {
        await destinationsAPI.create(values);
        toast.success('Destination added');
      }
      closeForm();
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err)); // form stays open with typed data
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    setSaving(true);
    try {
      await destinationsAPI.remove(toDelete._id);
      toast.success('Destination deleted');
      refresh();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
      setToDelete(null);
    }
  };

  const list = (dests.data || []).filter((d) => d.name.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="container page">
      <h1>Admin dashboard</h1>

      <div className="stats">
        {STAT_LABELS.map(([key, label]) => (
          <div key={key} className="card stat">
            <strong>{stats.data ? stats.data[key] : '–'}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <div className="tabs" role="tablist">
        <button type="button" role="tab" aria-selected={tab === 'destinations'} className={tab === 'destinations' ? 'tab active' : 'tab'} onClick={() => setTab('destinations')}>Destinations</button>
        <button type="button" role="tab" aria-selected={tab === 'categories'} className={tab === 'categories' ? 'tab active' : 'tab'} onClick={() => setTab('categories')}>Categories</button>
      </div>

      {tab === 'categories' && (
        <>
          {cats.loading && <Loader />}
          <Alert message={cats.error} onRetry={cats.reload} />
          {cats.data && <CategoryManager categories={cats.data} onChanged={refresh} />}
        </>
      )}

      {tab === 'destinations' && (
        <>
          {showForm ? (
            <DestinationForm key={editing?._id || 'new'} initial={editing} categories={cats.data || []} onSubmit={handleSave} onCancel={closeForm} submitting={saving} />
          ) : (
            <>
              <div className="section-head">
                <div className="form-field search-small">
                  <label htmlFor="admin-search">Search destinations</label>
                  <input id="admin-search" type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Name" />
                </div>
                <button type="button" className="btn btn-primary" onClick={() => openForm()} disabled={!cats.data || cats.data.length === 0}>+ Add destination</button>
              </div>
              {cats.data && cats.data.length === 0 && <Alert type="info" message="Add at least one category first (Categories tab)." />}
              {dests.loading && <Loader />}
              <Alert message={dests.error} onRetry={dests.reload} />
              {dests.data && list.length === 0 && <EmptyState icon="📍" title="No destinations found" />}
              {list.length > 0 && (
                <div className="table-wrap">
                  <table className="table">
                    <thead>
                      <tr><th>Name</th><th>Region</th><th>Category</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                      {list.map((d) => (
                        <tr key={d._id}>
                          <td data-label="Name">{d.name}</td>
                          <td data-label="Region">{d.region}</td>
                          <td data-label="Category">{d.category?.name}</td>
                          <td data-label="Actions">
                            <div className="row-actions">
                              <button type="button" className="btn btn-outline btn-sm" onClick={() => openForm(d)}>Edit</button>
                              <button type="button" className="btn btn-danger btn-sm" onClick={() => setToDelete(d)}>Delete</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </>
          )}
        </>
      )}

      <ConfirmModal open={!!toDelete} message={toDelete ? `Delete "${toDelete.name}"? Favourites for it will also be removed.` : ''} busy={saving} onConfirm={confirmDelete} onCancel={() => setToDelete(null)} />
    </div>
  );
}
