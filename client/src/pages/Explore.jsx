import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { destinationsAPI, categoriesAPI } from '../services/api.js';
import DestinationCard from '../components/DestinationCard.jsx';
import SearchFilterBar from '../components/SearchFilterBar.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';
import EmptyState from '../components/EmptyState.jsx';

const REGIONS = ['Gilgit-Baltistan', 'Khyber Pakhtunkhwa', 'Punjab', 'Sindh', 'Balochistan', 'Azad Kashmir', 'Islamabad'];

export default function Explore() {
  const [params] = useSearchParams();
  const [search, setSearch] = useState(params.get('search') || '');
  const [query, setQuery] = useState(search); // debounced value sent to the API
  const [region, setRegion] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const t = setTimeout(() => setQuery(search), 300);
    return () => clearTimeout(t);
  }, [search]);

  const cats = useFetch(() => categoriesAPI.getAll(), []);
  const { data, loading, error, reload } = useFetch(() => destinationsAPI.getAll({ search: query, region, category }), [query, region, category]);

  const clear = () => {
    setSearch('');
    setQuery('');
    setRegion('');
    setCategory('');
  };

  return (
    <div className="container page">
      <h1>Explore destinations</h1>
      <p className="muted">Browse tourist places across Pakistan and save the ones you love.</p>

      <SearchFilterBar search={search} onSearch={setSearch} region={region} onRegion={setRegion} category={category} onCategory={setCategory} regions={REGIONS} categories={cats.data || []} onClear={clear} />

      {loading && <Loader text="Finding destinations…" />}
      <Alert message={error} onRetry={reload} />
      {!loading && !error && data && data.length === 0 && (
        <EmptyState icon="🗺️" title="No destinations found" text="Try a different name or clear the filters." />
      )}
      {data && data.length > 0 && (
        <>
          <p className="muted result-count">{data.length} destination{data.length > 1 ? 's' : ''}</p>
          <div className="grid">
            {data.map((d) => <DestinationCard key={d._id} destination={d} />)}
          </div>
        </>
      )}
    </div>
  );
}
