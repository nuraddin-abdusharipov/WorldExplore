'use client';

import { useFavorites } from '@/hooks/useFavorites';
import { CountryCard } from '@/components/CountryCard';
import { EmptyState } from '@/components/EmptyState';
import { GridSkeleton } from '@/components/LoadingSkeleton';
import { HeartOff, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';

export default function FavoritesPage() {
  const { favorites, isClient, clearFavorites } = useFavorites();

  if (!isClient) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Favorites</h1>
          <p className="mt-2 text-slate-400">Loading favorites...</p>
        </div>
        <GridSkeleton />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Favorites
          </h1>
          <p className="mt-2 text-slate-400">
            Siz saqlagan barcha davlatlar doim yoningizda.
          </p>
        </div>
        
        {favorites.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm("Barcha sevimlilarni o'chirmoqchimisiz?")) {
                clearFavorites();
              }
            }}
            className="flex items-center gap-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 px-4 py-2 text-sm font-semibold text-indigo-400 hover:bg-indigo-500 hover:text-white transition-colors"
          >
            <Trash2 className="h-4 w-4" />
            Tozalash
          </button>
        )}
      </div>

      {favorites.length > 0 ? (
        <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence>
            {favorites.map((country, index) => (
              <motion.div
                key={country.cca3}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              >
                <CountryCard country={country} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState
          icon={HeartOff}
          title="Sevimlilar yo'q"
          description="Hozircha birorta davlatni sevimli sifatida saqlamagansiz. Bosh sahifaga o'tib, davlatlarni kashf eting."
          action={
            <Link
              href="/"
              className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-colors"
            >
              {"Davlatlarni ko'rish"}
            </Link>
          }
        />
      )}
    </div>
  );
}
