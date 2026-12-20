import { useCallback, useEffect, useMemo, useState } from 'react';
import { FavoritesContext } from './favoritesContext';

const KEY = 'livenature_favorites';

const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

// Keeps the list of favourite plant ids and saves it in the browser (works without sign in).
const FavoritesProvider = ({ children }) => {
  const [ids, setIds] = useState(read);

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch { /* storage not available */ }
  }, [ids]);

  // keep several open tabs in sync
  useEffect(() => {
    const onStorage = (e) => { if (e.key === KEY) setIds(read()); };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback((id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])), []);
  const clear = useCallback(() => setIds([]), []);

  const value = useMemo(() => ({ ids, count: ids.length, isFav: (id) => ids.includes(id), toggle, clear }), [ids, toggle, clear]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
};

export default FavoritesProvider;
