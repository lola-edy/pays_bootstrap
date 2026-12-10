"use client";
import { useState } from "react";
import CountryGrid from "@/components/CountryGrid";
import type { CountrySummary } from "@/lib/countries";

const PAGE_SIZE = 24; // NOUVEAU : nombre de pays affichés à chaque fois

interface CountrySearchProps {
  countries: CountrySummary[];
}

// Met en minuscules et retire les accents, pour que "bresil" trouve "Brésil"
function normalize(text: string): string {
  return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export default function CountrySearch({ countries }: CountrySearchProps) {
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE); // NOUVEAU

  const filtered = countries.filter((country) =>
    normalize(country.name).includes(normalize(query)),
  );
  const visible = filtered.slice(0, visibleCount); // NOUVEAU : seulement les premiers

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
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE); // NOUVEAU : on repart du début à chaque frappe
          }}
        />
      </div>

      <CountryGrid countries={visible} /> {/* MODIFIÉ : visible au lieu de filtered */}

      {/* NOUVEAU : le bouton, seulement s'il reste des pays à afficher */}
      {filtered.length > visibleCount && (
        <div className="text-center mt-4">
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => setVisibleCount(visibleCount + PAGE_SIZE)}
          >
            Afficher plus de pays ({filtered.length - visibleCount} restants)
          </button>
        </div>
      )}
    </>
  );
}