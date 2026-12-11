import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import { useToast } from '../context/ToastContext.jsx';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  // close the mobile menu after every navigation
  useEffect(() => setOpen(false), [location.pathname]);

  const handleLogout = () => {
    logout();
    toast.success('You have been logged out');
    navigate('/');
  };

  const link = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link');

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label="TripTales home">
          <span aria-hidden="true">🏔️</span> <span className="brand-text">TripTales</span>
        </Link>

        <button type="button" className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen((o) => !o)}>
          <span className="bar" /><span className="bar" /><span className="bar" />
        </button>

        <nav id="main-menu" className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          <NavLink to="/" end className={link}>Home</NavLink>
          <NavLink to="/explore" className={link}>Explore</NavLink>
          <NavLink to="/budget" className={link}>Budget</NavLink>
          {user && <NavLink to="/plan" end className={link}>Plan a trip</NavLink>}
          {user && <NavLink to="/my-trips" className={link}>My trips</NavLink>}
          {user && <NavLink to="/favorites" className={link}>Favourites</NavLink>}
          {isAdmin && <NavLink to="/admin" className={link}>Admin</NavLink>}

          <div className="nav-auth">
            {user ? (
              <>
                <span className="nav-user">Hi, {user.name.split(' ')[0]}</span>
                <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline btn-sm">Log in</Link>
                <Link to="/register" className="btn btn-accent btn-sm">Sign up</Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
