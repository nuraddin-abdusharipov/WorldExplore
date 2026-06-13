import { getAllCountries } from '@/lib/api';
import { CountriesClient } from '@/components/CountriesClient';
import { GridSkeleton } from '@/components/LoadingSkeleton';
import { Suspense } from 'react';
import { Globe2 } from 'lucide-react';

export default async function Home() {
  const countries = await getAllCountries();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Explore Nations</h1>
          <p className="text-slate-400">Showing sovereign states across 7 continents</p>
        </div>
      </div>

      <Suspense fallback={<GridSkeleton />}>
        <CountriesClient initialCountries={countries} />
      </Suspense>
    </div>
  );
}
