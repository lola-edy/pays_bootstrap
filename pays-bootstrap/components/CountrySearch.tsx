"use client";
import { useState } from "react";
import CountryGrid from "@/components/CountryGrid";
import type { CountrySummary } from "@/lib/countries";

interface CountrySearchProps {
  countries: CountrySummary[];
}

// Met en minuscules et retire les accents, pour que "bresil" trouve "Brésil"
function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export default function CountrySearch({ countries }: CountrySearchProps) {
  const [query, setQuery] = useState("");

  const filtered = countries.filter((country) =>
    normalize(country.name).includes(normalize(query)),
  );

  return (
    <>
      <div className="mb-4">
        <label htmlFor="country-search" className="visually-hidden">
          Rechercher un pays
        </label>
        <input
          id="country-search"
          type="search"
          className="form-control"
          placeholder="Rechercher un pays…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <CountryGrid countries={filtered} />
    </>
  );
}