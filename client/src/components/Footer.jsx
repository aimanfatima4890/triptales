import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <strong className="brand-text">TripTales</strong>
          <p>Explore Pakistan, plan your trip and know your budget before you go.</p>
        </div>
        <nav aria-label="Footer">
          <Link to="/explore">Destinations</Link>
          <Link to="/budget">Budget calculator</Link>
          <Link to="/my-trips">My trips</Link>
        </nav>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} TripTales · SE-385 Web Frameworks project</p>
    </footer>
  );
}
