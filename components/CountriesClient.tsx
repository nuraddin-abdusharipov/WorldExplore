'use client';

import { useState, useMemo } from 'react';
import { Country } from '@/types/country';
import { CountryCard } from './CountryCard';
import { SearchBar } from './SearchBar';
import { FilterSelect } from './FilterSelect';
import { useDebounce } from '@/hooks/useDebounce';
import { SearchX } from 'lucide-react';
import { EmptyState } from './EmptyState';
import { motion, AnimatePresence } from 'motion/react';

const REGION_OPTIONS = [
  { label: 'Barchasi', value: 'all' },
  { label: 'Africa', value: 'africa' },
  { label: 'Americas', value: 'americas' },
  { label: 'Asia', value: 'asia' },
  { label: 'Europe', value: 'europe' },
  { label: 'Oceania', value: 'oceania' },
];

const SRT_OPTIONS = [
  { label: 'Nomi boʼyicha (A-Z)', value: 'name-asc' },
  { label: 'Nomi boʼyicha (Z-A)', value: 'name-desc' },
  { label: 'Aholi (Koʼpdan ozga)', value: 'pop-desc' },
  { label: 'Aholi (Ozdan koʼpga)', value: 'pop-asc' },
];

interface CountriesClientProps {
  initialCountries: Country[];
}

export function CountriesClient({ initialCountries }: CountriesClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name-asc');
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  const filteredAndSortedCountries = useMemo(() => {
    let result = [...(initialCountries || [])];

    // Filter by Region
    if (regionFilter !== 'all') {
      result = result.filter(
        (country) => country.region.toLowerCase() === regionFilter.toLowerCase()
      );
    }

    // Filter by Search
    if (debouncedSearch) {
      const lowerQuery = debouncedSearch.toLowerCase();
      result = result.filter((country) =>
        country.name.common.toLowerCase().includes(lowerQuery)
      );
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'name-asc':
          return a.name.common.localeCompare(b.name.common);
        case 'name-desc':
          return b.name.common.localeCompare(a.name.common);
        case 'pop-desc':
          return b.population - a.population;
        case 'pop-asc':
          return a.population - b.population;
        default:
          return 0;
      }
    });

    return result;
  }, [initialCountries, debouncedSearch, regionFilter, sortBy]);

  return (
    <div className="space-y-8">
      {/* Filters & Search section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1 max-w-sm">
          <SearchBar 
            placeholder="Search countries, capitals..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <button
            onClick={() => { setRegionFilter('all'); setSortBy('name-asc'); }}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all ${
              regionFilter === 'all' 
                ? 'bg-indigo-600 text-white border-indigo-600' 
                : 'bg-white/5 hover:bg-white/10 text-slate-300 border-white/10'
            }`}
          >
            All
          </button>
          <FilterSelect
            value={regionFilter}
            onChange={setRegionFilter}
            options={REGION_OPTIONS.filter(o => o.value !== 'all')}
          />
          <FilterSelect
            value={sortBy}
            onChange={setSortBy}
            options={SRT_OPTIONS}
          />
        </div>
      </div>

      {/* Content */}
      {filteredAndSortedCountries.length > 0 ? (
        <motion.div 
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence>
            {filteredAndSortedCountries.map((country, index) => (
              <CountryCard key={country.cca3} country={country} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="Davlat topilmadi"
          description="Siz qidirgan mezonlarga mos davlat topilmadi. Qidiruv so'rovini yoki filtrlarni o'zgartirib ko'ring."
          action={
            <button
              onClick={() => {
                setSearchQuery('');
                setRegionFilter('all');
                setSortBy('name-asc');
              }}
              className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-colors"
            >
              Filtrlarni tozalash
            </button>
          }
        />
      )}
    </div>
  );
}
