import Link from "next/link";
import { notFound } from "next/navigation";
import CountryGrid from "@/components/CountryGrid";
import { getCountry, getNeighbors, isCountryCode } from "@/lib/countries";

export default async function CountryPage({
  params,
}: PageProps<"/pays/[code]">) {
  const { code: rawCode } = await params;
  if (!isCountryCode(rawCode)) notFound();
  const code = rawCode.toUpperCase();
  const [country, neighbors] = await Promise.all([
    getCountry(code),
    getNeighbors(code),
  ]);
  if (!country) notFound();

  return (
    <>
      <Link href="/" className="link-secondary">
        ← Tous les pays
      </Link>
      <h1 className="h2 mt-2 mb-4">{country.name}</h1>

      <div className="row g-4">
        <div className="col-12 col-md-5">
          {country.flag ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={country.flag}
              alt={`Drapeau : ${country.name}`}
              width={600}
              height={400}
              className="img-fluid w-100 border rounded shadow-sm"
            />
          ) : (
            <div className="ratio ratio-3x2 border rounded bg-body-tertiary text-body-secondary d-flex align-items-center justify-content-center">
              Drapeau indisponible
            </div>
          )}
        </div>

        <div className="col-12 col-md-7">
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h2 className="h6 text-body-secondary">Population</h2>
                  <p className="fs-3 mb-0">
                    {country.population.toLocaleString("fr-FR")}
                  </p>
                  <p className="small text-body-secondary mb-0">habitants</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h2 className="h6 text-body-secondary">Monnaie</h2>
                  {country.currencies.length > 0 ? (
                    <ul className="list-unstyled fs-5 mb-0">
                      {country.currencies.map((currency) => (
                        <li key={currency}>{currency}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mb-0">Non renseignée</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <p className="mb-0">
            <strong>Capitale :</strong> {country.capital}
          </p>
        </div>
      </div>
      <section aria-labelledby="neighbors-title" className="mt-5">
        <h2 id="neighbors-title" className="h4 mb-3">
          Pays voisins
        </h2>
        {neighbors.length > 0 ? (
          <CountryGrid countries={neighbors} />
        ) : (
          <p className="text-body-secondary">Aucune frontière terrestre.</p>
        )}
      </section>
    </>
  );
}
