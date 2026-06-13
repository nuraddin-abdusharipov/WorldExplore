import Image from 'next/image';
import Link from 'next/link';
import { Country } from '@/types/country';
import { FavoriteButton } from './FavoriteButton';
import { formatPopulation } from '@/lib/utils';
import { motion } from 'motion/react';
import { MapPin, Users, Building2 } from 'lucide-react';

interface CountryCardProps {
  country: Country;
  index?: number;
}

export function CountryCard({ country, index = 0 }: CountryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -8 }}
    >
      <Link href={`/country/${country.cca3}`} className="group relative block h-full">
        <div className="absolute inset-0 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all duration-300" />
        
        <div className="relative flex h-full flex-col overflow-hidden rounded-2xl">
          {/* Flag Image Container */}
          <div className="relative h-32 w-full overflow-hidden bg-slate-800">
            <Image
              src={country.flags.svg || country.flags.png}
              alt={country.flags.alt || `${country.name.common} bayrog'i`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            <div className="absolute bottom-3 left-4 flex items-center gap-2">
               <h3 className="text-lg font-bold text-white uppercase tracking-wider shadow-sm">{country.name.common}</h3>
            </div>
            
            {/* Absolute positioning for the Favorite button to stay on top of the image */}
            <div className="absolute top-3 right-3 z-10">
              <FavoriteButton country={country} />
            </div>
          </div>

          <div className="flex flex-col flex-1 p-4 gap-3">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 uppercase font-bold tracking-widest">Capital</span>
              <span className="text-slate-200 font-medium line-clamp-1 text-right ml-4">{country.capital?.[0] || 'Nomaʼlum'}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500 uppercase font-bold tracking-widest">Population</span>
              <span className="text-slate-200 font-medium">{formatPopulation(country.population)}</span>
            </div>
            <div className="mt-auto pt-2">
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 rounded-full" 
                  style={{ width: `${Math.min(100, Math.max(10, (country.population / 100000000) * 100))}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
