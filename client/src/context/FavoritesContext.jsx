import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import useAuth from '../hooks/useAuth.js';
import { favoritesAPI, getErrorMessage } from '../services/api.js';
import { useToast } from './ToastContext.jsx';

const FavoritesContext = createContext(null);

export function FavoritesProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const [favorites, setFavorites] = useState([]); // [{ _id, destination }]
  const [loading, setLoading] = useState(false);

  // load the user's favourites whenever the logged-in user changes
  useEffect(() => {
    if (!user) {
      setFavorites([]);
      return;
    }
    setLoading(true);
    favoritesAPI
      .getAll()
      .then((res) => setFavorites(res.data))
      .catch(() => setFavorites([]))
      .finally(() => setLoading(false));
  }, [user]);

  const isFavorite = useCallback((destinationId) => favorites.some((f) => f.destination._id === destinationId), [favorites]);

  const toggleFavorite = useCallback(
    async (destination) => {
      try {
        if (isFavorite(destination._id)) {
          await favoritesAPI.remove(destination._id);
          setFavorites((list) => list.filter((f) => f.destination._id !== destination._id));
          toast.success(`${destination.name} removed from favourites`);
        } else {
          const res = await favoritesAPI.add(destination._id);
          setFavorites((list) => [res.data, ...list]);
          toast.success(`${destination.name} added to favourites`);
        }
      } catch (err) {
        toast.error(getErrorMessage(err));
      }
    },
    [isFavorite, toast]
  );

  return <FavoritesContext.Provider value={{ favorites, loading, isFavorite, toggleFavorite }}>{children}</FavoritesContext.Provider>;
}

export const useFavorites = () => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used inside <FavoritesProvider>');
  return ctx;
};
