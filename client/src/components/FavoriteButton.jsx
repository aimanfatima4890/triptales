import { useNavigate } from 'react-router-dom';
import useAuth from '../hooks/useAuth.js';
import { useFavorites } from '../context/FavoritesContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function FavoriteButton({ destination, withLabel = false }) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const toast = useToast();
  const navigate = useNavigate();
  const active = user ? isFavorite(destination._id) : false;

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      toast.info('Please log in to save favourites');
      navigate('/login');
      return;
    }
    toggleFavorite(destination);
  };

  return (
    <button type="button" className={`fav-btn ${active ? 'active' : ''} ${withLabel ? 'with-label' : ''}`} aria-pressed={active} aria-label={active ? `Remove ${destination.name} from favourites` : `Add ${destination.name} to favourites`} onClick={handleClick}>
      <span aria-hidden="true">{active ? '♥' : '♡'}</span>
      {withLabel && <span>{active ? 'Saved' : 'Save'}</span>}
    </button>
  );
}
