import { createContext, useContext } from 'react';

export const FavoritesContext = createContext({
  ids: [],
  count: 0,
  isFav: () => false,
  toggle: () => {},
  clear: () => {},
});

export const useFavorites = () => useContext(FavoritesContext);
