'use client';

import { useState, useEffect } from 'react';
import { Country } from '@/types/country';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Country[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsClient(true);
      try {
        const stored = localStorage.getItem('worldexplorer-favorites');
        if (stored) {
          setFavorites(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Error loading favorites from localStorage', error);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const saveFavorites = (newFavorites: Country[]) => {
    setFavorites(newFavorites);
    try {
      localStorage.setItem('worldexplorer-favorites', JSON.stringify(newFavorites));
    } catch (error) {
      console.error('Error saving favorites to localStorage', error);
    }
  };

  const toggleFavorite = (country: Country) => {
    const isFav = favorites.some((fav) => fav.cca3 === country.cca3);
    let newFavs;
    if (isFav) {
      newFavs = favorites.filter((fav) => fav.cca3 !== country.cca3);
    } else {
      newFavs = [...favorites, country];
    }
    saveFavorites(newFavs);
  };

  const isFavorite = (cca3: string) => {
    return favorites.some((fav) => fav.cca3 === cca3);
  };

  const clearFavorites = () => {
    saveFavorites([]);
  };

  return {
    favorites,
    isClient,
    toggleFavorite,
    isFavorite,
    clearFavorites,
  };
}
