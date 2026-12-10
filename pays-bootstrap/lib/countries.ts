import { cacheLife } from "next/cache";

const BASE_URL = "https://api.restcountries.com/countries/v5";
const SUMMARY_FIELDS =
  "names.common,codes.alpha_3,flag.url_svg,population,region";
const DETAIL_FIELDS = `${SUMMARY_FIELDS},capitals,currencies`;

interface ApiCountry {
  names: { common: string; official?: string };
  codes: { alpha_3: string };
  flag?: { url_svg?: string };
  population: number;
  region: string;
  capitals?: { name: string }[];
  currencies?: { code?: string; name: string; symbol?: string }[];
}

interface ApiResponse {
  data: {
    objects: ApiCountry[];
    meta: { more: boolean };
  };
}

export interface CountrySummary {
  code: string;
  name: string;
  flag: string;
  population: number;
  region: string;
}

export interface Country extends CountrySummary {
  capital: string;
  currencies: string[];
}

function toSummary(country: ApiCountry): CountrySummary {
  return {
    code: country.codes.alpha_3,
    name: country.names.common,
    flag: country.flag?.url_svg ?? "",
    population: country.population,
    region: country.region,
  };
}

function toSummaries(countries: ApiCountry[]): CountrySummary[] {
  return countries
    .filter((country) => isCountryCode(country.codes.alpha_3))
    .map(toSummary)
    .sort((a, b) => a.name.localeCompare(b.name, "fr"));
}

function toCountry(country: ApiCountry): Country {
  return {
    ...toSummary(country),
    capital:
      country.capitals?.map((c) => c.name).join(", ") || "Non renseignée",
    currencies: (country.currencies ?? []).map((c) =>
      c.symbol ? `${c.name} (${c.symbol})` : c.name,
    ),
  };
}

async function fetchCountries(
  path: string,
  fields: string,
): Promise<ApiCountry[]> {
  const apiKey = process.env.RESTCOUNTRIES_API_KEY;
  if (!apiKey) throw new Error("Variable RESTCOUNTRIES_API_KEY manquante");

  const countries: ApiCountry[] = [];

  for (let offset = 0; ; offset += 100) {
    const params = new URLSearchParams({
      limit: "100",
      offset: String(offset),
      response_fields: fields,
    });

    const res = await fetch(`${BASE_URL}${path}?${params}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!res.ok) throw new Error(`Erreur API (${res.status})`);

    const json = (await res.json()) as ApiResponse;
    countries.push(...json.data.objects);

    if (!json.data.meta.more) break;
  }

  return countries;
}

export async function getCountries(): Promise<CountrySummary[]> {
  "use cache";
  cacheLife("days");

  const countries = await fetchCountries("", SUMMARY_FIELDS);
  return toSummaries(countries);
}

export async function getCountriesByRegion(
  apiRegion: string,
): Promise<CountrySummary[]> {
  "use cache";
  cacheLife("days");

  const countries = await fetchCountries(
    `/region/${apiRegion}`,
    SUMMARY_FIELDS,
  );
  return toSummaries(countries);
}

export async function getCountry(code: string): Promise<Country | undefined> {
  "use cache";
  cacheLife("days");

  const countries = await fetchCountries(
    `/codes.alpha_3/${code}`,
    DETAIL_FIELDS,
  );
  return countries[0] ? toCountry(countries[0]) : undefined;
}

export async function getNeighbors(code: string): Promise<CountrySummary[]> {
  "use cache";
  cacheLife("days");

  const countries = await fetchCountries(`/borders/${code}`, SUMMARY_FIELDS);
  return toSummaries(countries);
}

// Un code pays valide : exactement 3 lettres
export function isCountryCode(value: string): boolean {
  return /^[A-Za-z]{3}$/.test(value);
}
