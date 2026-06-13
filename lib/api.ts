import { Country } from '@/types/country';

const BASE_URL = (() => {
  const envUrl = process.env.RESTCOUNTRIES_API_URL;
  if (envUrl && envUrl.startsWith('http')) {
    return envUrl;
  }
  return 'https://api.restcountries.com/countries/v5';
})();

function getHeaders(): Record<string, string> {
  const apiKey = process.env.RESTCOUNTRIES_API_KEY || 'rc_live_bcb2f5ec59c34505927b9a3c48609985';
  if (apiKey) {
    return {
      'Authorization': `Bearer ${apiKey}`
    };
  }
  return {};
}

const FALLBACK_FLAG = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="120" height="80" viewBox="0 0 120 80"><rect width="120" height="80" fill="%231e293b"/><text x="50%" y="60%" font-size="32" text-anchor="middle" dominant-baseline="middle">🏳️</text></svg>';

function mapV5CountryToOldFormat(obj: any): Country {
  const cca3 = obj.codes?.alpha_3 || obj.names?.common?.toUpperCase()?.replace(/[^A-Z0-9]/g, '') || `C-${obj.uuid?.slice(0, 8)?.toUpperCase()}`;
  const flag_png = obj.flag?.url_png || obj.flag?.url_svg || FALLBACK_FLAG;
  const flag_svg = obj.flag?.url_svg || obj.flag?.url_png || FALLBACK_FLAG;

  return {
    name: {
      common: obj.names?.common || '',
      official: obj.names?.official || '',
      nativeName: obj.names?.native,
    },
    tld: obj.tlds || [],
    cca2: obj.codes?.alpha_2 || cca3.slice(0, 2) || '',
    cca3: cca3,
    ccn3: obj.codes?.ccn3 || '',
    independent: obj.classification?.sovereign ?? true,
    status: obj.classification?.iso_status || '',
    unMember: obj.classification?.un_member || false,
    currencies: Array.isArray(obj.currencies) 
      ? obj.currencies.reduce((acc: any, c: any) => {
          if (c && c.code) {
            acc[c.code] = { name: c.name || '', symbol: c.symbol || '' };
          }
          return acc;
        }, {}) 
      : (obj.currencies && typeof obj.currencies === 'object'
          ? Object.keys(obj.currencies).reduce((acc: any, key) => {
              const val = obj.currencies[key];
              acc[key] = { name: val?.name || key, symbol: val?.symbol || '' };
              return acc;
            }, {})
          : {}),
    idd: {
      root: obj.calling_codes && obj.calling_codes.length > 0 ? `+${obj.calling_codes[0]}` : undefined,
      suffixes: [],
    },
    capital: obj.capitals?.map((c: any) => c.name) || [],
    altSpellings: obj.names?.alternates || [],
    region: obj.region || '',
    subregion: obj.subregion || '',
    languages: Array.isArray(obj.languages)
      ? obj.languages.reduce((acc: any, l: any) => {
          if (l && l.name) {
            acc[l.iso639_3 || l.bcp47 || l.iso639_1 || 'unknown'] = l.name;
          }
          return acc;
        }, {})
      : (obj.languages && typeof obj.languages === 'object'
          ? Object.keys(obj.languages).reduce((acc: any, key) => {
              const val = obj.languages[key];
              acc[key] = typeof val === 'object' ? val?.name || key : val;
              return acc;
            }, {})
          : {}),
    translations: obj.names?.translations || {},
    latlng: [obj.coordinates?.lat || 0, obj.coordinates?.lng || 0],
    landlocked: obj.landlocked || false,
    borders: obj.borders || [],
    area: obj.area?.kilometers || 0,
    demonyms: obj.demonyms || {},
    flag: obj.flag?.emoji || '',
    maps: {
      googleMaps: obj.links?.google_maps || '',
      openStreetMaps: obj.links?.open_street_maps || '',
    },
    population: obj.population || 0,
    fifa: obj.codes?.fifa || '',
    car: {
      signs: obj.cars?.signs || [],
      side: obj.cars?.driving_side || 'right',
    },
    timezones: obj.timezones || [],
    continents: obj.continents || [],
    flags: {
      png: flag_png,
      svg: flag_svg,
    },
    startOfWeek: obj.date?.start_of_week || 'monday',
    capitalInfo: {
      latlng: obj.capitals && obj.capitals.length > 0 ? [obj.capitals[0].coordinates?.lat || 0, obj.capitals[0].coordinates?.lng || 0] : [],
    },
  };
}

export async function getAllCountries(): Promise<Country[]> {
  try {
    const urls = [
      `${BASE_URL}?limit=100&offset=0`,
      `${BASE_URL}?limit=100&offset=100`,
      `${BASE_URL}?limit=100&offset=200`,
    ];

    const responses = await Promise.all(urls.map(url => fetch(url, {
      cache: 'no-store',
      headers: getHeaders(),
    })));

    let allObjects: any[] = [];
    
    for (const res of responses) {
      if (!res.ok) {
        console.error('API Error (getAllCountries):', res.status, res.statusText);
        continue;
      }
      const rawData = await res.json();
      if (rawData?.data?.objects && Array.isArray(rawData.data.objects)) {
        allObjects = allObjects.concat(rawData.data.objects);
      }
    }

    return allObjects.map(mapV5CountryToOldFormat);
  } catch (error) {
    console.error('Failed to fetch countries:', error);
    return [];
  }
}

export async function getCountryByCca3(cca3: string): Promise<Country> {
  if (!cca3) {
    throw new Error('Cca3 kodi kiritilmadi');
  }

  // If cca3 is 3 letters and uppercase (standard ISO), try direct fetch
  if (cca3.length === 3 && cca3 === cca3.toUpperCase()) {
    try {
      const res = await fetch(`${BASE_URL}?codes.alpha_3=${cca3}`, {
        cache: 'no-store',
        headers: getHeaders(),
      });
      if (res.ok) {
        const rawData = await res.json();
        const objects = rawData?.data?.objects || [];
        if (Array.isArray(objects) && objects.length > 0) {
          return mapV5CountryToOldFormat(objects[0]);
        }
      }
    } catch (e) {
      console.error('Failed direct fetch by cca3, falling back to full search:', e);
    }
  }

  // Fallback to searching all countries
  const all = await getAllCountries();
  const found = all.find(c => 
    c.cca3 === cca3 || 
    c.cca3.toLowerCase() === cca3.toLowerCase() || 
    c.name.common.toLowerCase() === cca3.toLowerCase()
  );
  if (found) {
    return found;
  }
  
  throw new Error('Davlat topilmadi');
}

export async function getBorderCountries(borders: string[]): Promise<Country[]> {
  if (!borders || !Array.isArray(borders) || borders.length === 0) return [];
  
  try {
    const all = await getAllCountries();
    const borderUpper = borders.map(b => b.toUpperCase());
    return all.filter(c => borderUpper.includes(c.cca3.toUpperCase()));
  } catch (error) {
    console.error('Failed to fetch border countries:', error);
    return [];
  }
}
