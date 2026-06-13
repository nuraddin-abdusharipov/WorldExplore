import { Country } from '@/types/country';
import { getCountryByCca3, getBorderCountries } from '@/lib/api';
import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Map, Users, Building2, Globe2, Clock, MapPin, Navigation } from 'lucide-react';
import { FavoriteButton } from '@/components/FavoriteButton';
import { formatPopulation, cn } from '@/lib/utils';
import { notFound } from 'next/navigation';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cca3: string }>;
}): Promise<Metadata> {
  try {
    const { cca3 } = await params;
    const country = await getCountryByCca3(cca3);
    return {
      title: `${country.name.common} | WorldExplorer`,
      description: `${country.name.common} haqida maʼlumot. Poytaxti: ${country.capital?.[0] || 'yoʼq'}. Aholisi: ${formatPopulation(country.population)}.`,
    };
  } catch (error) {
    return {
      title: 'Davlat topilmadi',
    };
  }
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ cca3: string }>;
}) {
  let country: Country;
  let borderCountries: Country[] = [];

  try {
    const { cca3 } = await params;
    country = await getCountryByCca3(cca3);
    if (country.borders) {
      borderCountries = await getBorderCountries(country.borders);
    }
  } catch (error) {
    notFound();
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm font-medium border border-white/10 hover:bg-white/10 transition-all text-slate-300"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Orqaga
        </Link>
        <FavoriteButton country={country} showText />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-12 items-start">
        {/* Left Column: Flag Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-800 border border-white/10 group">
          <Image
            src={country.flags.svg || country.flags.png}
            alt={country.flags.alt || `${country.name.common} flag`}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* Right Column: Details */}
        <div className="flex flex-col space-y-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-2">
              {country.name.common}
            </h1>
            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium">
              {country.name.official}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatCard icon={Building2} label="Poytaxt" value={country.capital?.join(', ') || 'Nomaʼlum'} color="blue" />
            <StatCard icon={Globe2} label="Region" value={country.region} color="blue" />
            <StatCard icon={Map} label="Sub-region" value={country.subregion || 'Nomaʼlum'} color="blue" />
            <StatCard icon={Users} label="Aholi" value={formatPopulation(country.population)} color="blue" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-white/10">
            <div className="space-y-4">
              <DetailRow label="Top Level Domain" value={country.tld?.join(', ') || 'Nomaʼlum'} />
              <DetailRow 
                label="Valyuta" 
                value={country.currencies ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol})`).join(', ') : 'Nomaʼlum'} 
              />
              <DetailRow 
                label="Tillar" 
                value={country.languages ? Object.values(country.languages).join(', ') : 'Nomaʼlum'} 
              />
            </div>
            <div className="space-y-4">
              <DetailRow label="Mustaqil" value={country.independent ? 'Ha' : 'Yoʼq'} />
              <DetailRow label="BMT a'zosi" value={country.unMember ? 'Ha' : 'Yoʼq'} />
              <DetailRow label="Hafta boshlanishi" value={country.startOfWeek ? country.startOfWeek.charAt(0).toUpperCase() + country.startOfWeek.slice(1) : 'Nomaʼlum'} />
            </div>
          </div>

          {/* Border Countries Layout */}
          {borderCountries.length > 0 && (
            <div className="pt-4 space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <MapPin className="h-5 w-5 text-indigo-400" />
                Chegaradosh davlatlar
              </h3>
              <div className="flex flex-wrap gap-2">
                {borderCountries.map((border) => (
                  <Link
                    key={border.cca3}
                    href={`/country/${border.cca3}`}
                    className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium text-slate-300 hover:bg-white/10 hover:text-white transition-all hover:-translate-y-0.5"
                  >
                    {border.name.common}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Maps Link */}
          <div className="pt-4 border-t border-white/10">
            <a
              href={country.maps.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium group"
            >
              <Navigation className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              {"Google Xaritada ko'rish"}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-white/5 border border-white/10 p-4 transition-all hover:bg-white/10">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{label}</p>
        <p className="font-medium text-slate-200 line-clamp-1">{value}</p>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string, value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{label}:</span>
      <span className="font-medium text-slate-200 text-right">{value}</span>
    </div>
  );
}
