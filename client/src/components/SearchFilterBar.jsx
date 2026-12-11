export default function SearchFilterBar({ search, onSearch, region, onRegion, category, onCategory, regions, categories, onClear }) {
  const filtering = search || region || category;
  return (
    <div className="filter-bar" role="search">
      <div className="form-field">
        <label htmlFor="search">Search by name</label>
        <input id="search" type="search" value={search} onChange={(e) => onSearch(e.target.value)} placeholder="e.g. Hunza" />
      </div>
      <div className="form-field">
        <label htmlFor="region">Region</label>
        <select id="region" value={region} onChange={(e) => onRegion(e.target.value)}>
          <option value="">All regions</option>
          {regions.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(e) => onCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
        </select>
      </div>
      {filtering && <button type="button" className="btn btn-outline" onClick={onClear}>Clear filters</button>}
    </div>
  );
}
