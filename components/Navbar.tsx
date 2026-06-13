'use client';

import Link from 'next/link';
import { useTheme } from 'next-themes';
import { Moon, Sun, Globe2, Heart } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useFavorites } from '@/hooks/useFavorites';

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { favorites } = useFavorites();

  useEffect(() => {
    const timer = setTimeout(() => {
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-black/20 backdrop-blur-sm transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
              <Globe2 className="h-6 w-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              WorldExplorer
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link
              href="/favorites"
              className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all group"
            >
              <Heart className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
              <span className="hidden sm:inline">Favorites</span>
              {mounted && favorites.length > 0 && (
                <span className="flex h-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30">
                  {favorites.length}
                </span>
              )}
            </Link>

          </div>
        </div>
      </div>
    </nav>
  );
}
