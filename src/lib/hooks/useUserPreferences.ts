import { useState, useEffect } from 'react';
import { Tool } from '../types';
export function useUserPreferences() {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  useEffect(() => {
    const storedFavs = localStorage.getItem('icu_favorites');
    if (storedFavs) setFavorites(JSON.parse(storedFavs));
    const storedRecent = localStorage.getItem('icu_recent');
    if (storedRecent) setRecent(JSON.parse(storedRecent));
  }, []);
  const toggleFavorite = (toolId: string) => {
    const newFavs = favorites.includes(toolId) ? favorites.filter(id => id !== toolId) : [...favorites, toolId];
    setFavorites(newFavs);
    localStorage.setItem('icu_favorites', JSON.stringify(newFavs));
  };
  const addRecent = (toolId: string) => {
    const newRecent = [toolId, ...recent.filter(id => id !== toolId)].slice(0, 5);
    setRecent(newRecent);
    localStorage.setItem('icu_recent', JSON.stringify(newRecent));
  };
  return {
    favorites,
    recent,
    toggleFavorite,
    addRecent
  };
}