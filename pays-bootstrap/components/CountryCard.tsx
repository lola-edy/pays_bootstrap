import Link from "next/link";
import type { CountrySummary} from "@/lib/countries";

interface CountryCardProps {
  country: CountrySummary;
}

export default function CountryCard({ country }: CountryCardProps) {
  return (
    <article className="card h-100 shadow-sm">
      {country.flag ?(
      // eslint-disable-next-line @next/next/no-img-element 
      <img src={country.flag} alt="" width={600} height={400} className="card-img-top flag-thumb" loading="lazy"/> ):(
        <div className="flag-thumb d-flex align-items-center justify-content-center text-body-secondary small">Drapeau indisponible</div>)}
      <div className="card-body">
        <h3 className="h5 mb-1">
          <Link href={`/pays/${country.code}`} className="stretched-link text-reset text-decoration-none">
            {country.name}
          </Link>
        </h3>
        <p className="small text-body-secondary mb-0">
          {country.population.toLocaleString("fr-FR")} hab.
        </p>
      </div>
  </article>
);
}