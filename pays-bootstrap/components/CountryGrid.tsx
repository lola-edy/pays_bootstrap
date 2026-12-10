import CountryCard from "@/components/CountryCard";
import type { CountrySummary } from "@/lib/countries";

interface CountryGridProps {
  countries: CountrySummary[];
}

export default function CountryGrid({ countries }: CountryGridProps) {
  if (countries.length === 0) {
    return <p className="text-body-secondary">Aucun pays à afficher.</p>;
  }

  return (
    <div className="row row-cols-2 row-cols-md-3 row-cols-lg-4 g-3">
      {countries.map((country) => (
        <div className="col" key={country.code}>
          <CountryCard country={country} />
        </div>
      ))}
    </div>
  );
}