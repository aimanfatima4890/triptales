import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch.js';
import { destinationsAPI } from '../services/api.js';
import DestinationCard from '../components/DestinationCard.jsx';
import Loader from '../components/Loader.jsx';
import Alert from '../components/Alert.jsx';

const STEPS = [
  { icon: '🔎', title: 'Find a destination', text: 'Search Hunza, Skardu, Murree, Lahore and more by region or category.' },
  { icon: '🗓️', title: 'Plan your trip', text: 'Pick dates, add travellers and build a day-by-day itinerary.' },
  { icon: '💰', title: 'Know your budget', text: 'Enter your costs and see the total and the cost per traveller.' },
];

export default function Home() {
  const navigate = useNavigate();
  const [term, setTerm] = useState('');
  const { data, loading, error, reload } = useFetch(() => destinationsAPI.getAll(), []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(term.trim() ? `/explore?search=${encodeURIComponent(term.trim())}` : '/explore');
  };

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <h1>Plan your next trip across Pakistan</h1>
          <p>From the peaks of Hunza to the streets of Lahore: explore, plan and budget in one place.</p>
          <form className="hero-search" onSubmit={handleSearch} role="search">
            <label htmlFor="hero-search" className="sr-only">Search destinations</label>
            <input id="hero-search" type="search" placeholder="Where do you want to go?" value={term} onChange={(e) => setTerm(e.target.value)} />
            <button type="submit" className="btn btn-accent">Search</button>
          </form>
        </div>
      </section>

      <section className="container page">
        <div className="section-head">
          <h2>Popular destinations</h2>
          <Link to="/explore" className="btn btn-outline btn-sm">See all</Link>
        </div>
        {loading && <Loader text="Loading destinations…" />}
        <Alert message={error} onRetry={reload} />
        {data && (
          <div className="grid">
            {data.slice(0, 6).map((d) => <DestinationCard key={d._id} destination={d} />)}
          </div>
        )}
      </section>

      <section className="steps-section">
        <div className="container">
          <h2>How TripTales works</h2>
          <div className="steps">
            {STEPS.map((s) => (
              <div key={s.title} className="step">
                <div className="step-icon" aria-hidden="true">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="center"><Link to="/plan" className="btn btn-accent">Start planning</Link></div>
        </div>
      </section>
    </>
  );
}
