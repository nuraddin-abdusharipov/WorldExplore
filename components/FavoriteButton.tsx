'use client';

import { Heart } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
import { Country } from '@/types/country';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

interface FavoriteButtonProps {
  country: Country;
  className?: string;
  showText?: boolean;
}

export function FavoriteButton({ country, className, showText = false }: FavoriteButtonProps) {
  const { toggleFavorite, isFavorite, isClient } = useFavorites();

  const isFav = isClient ? isFavorite(country.cca3) : false;

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(country);
      }}
      className={cn(
        'group flex items-center justify-center gap-2 rounded-full p-2.5 transition-all duration-300',
        isFav
          ? 'bg-indigo-600 text-white'
          : 'bg-black/40 hover:bg-indigo-600 text-white',
        className
      )}
      aria-label={isFav ? "Sevimlilardan o'chirish" : "Sevimlilarga qo'shish"}
    >
      <Heart
        className={cn(
          'h-5 w-5 transition-transform duration-300',
          isFav && 'fill-current scale-110'
        )}
      />
      {showText && (
        <span className="font-medium">
          {isFav ? 'Saqlangan' : 'Saqlash'}
        </span>
      )}
    </motion.button>
  );
}
