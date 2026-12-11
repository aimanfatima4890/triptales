import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container page not-found">
      <div className="nf-code" aria-hidden="true">404</div>
      <h1>This trail doesn’t exist</h1>
      <p className="muted">The page you are looking for was moved or never existed.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </div>
  );
}
