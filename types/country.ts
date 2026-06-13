export interface Name {
  common: string;
  official: string;
  nativeName?: Record<string, { official: string; common: string }>;
}

export interface Flags {
  png: string;
  svg: string;
  alt?: string;
}

export interface Currencies {
  [key: string]: {
    name: string;
    symbol: string;
  };
}

export interface Languages {
  [key: string]: string;
}

export interface Country {
  name: Name;
  tld?: string[];
  cca2: string;
  cca3: string;
  ccn3?: string;
  independent?: boolean;
  status: string;
  unMember: boolean;
  currencies?: Currencies;
  idd: {
    root?: string;
    suffixes?: string[];
  };
  capital?: string[];
  altSpellings: string[];
  region: string;
  subregion?: string;
  languages?: Languages;
  translations: Record<string, { official: string; common: string }>;
  latlng: number[];
  landlocked: boolean;
  borders?: string[];
  area: number;
  demonyms?: Record<string, { f: string; m: string }>;
  flag: string;
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
  population: number;
  fifa?: string;
  car: {
    signs?: string[];
    side: 'left' | 'right';
  };
  timezones: string[];
  continents: string[];
  flags: Flags;
  coatOfArms?: Flags;
  startOfWeek: string;
  capitalInfo: {
    latlng?: number[];
  };
  postalCode?: {
    format: string;
    regex?: string;
  };
}
