import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountry } from "@/lib/countries";

export default async function CountryPage({ params }: PageProps<"/pays/[code]">) {
  const { code } = await params;
  const country = await getCountry(code.toUpperCase());
  if (!country) notFound();

  return (
    <>
      <Link href="/" className="link-secondary">← Tous les pays</Link>
      <h1 className="h2 mt-2 mb-4">{country.name}</h1>

      <div className="row g-4">
        <div className="col-12 col-md-5">
          <img
            src={country.flag}
            alt={`Drapeau : ${country.name}`}
            width={600}
            height={400}
            className="img-fluid w-100 border rounded shadow-sm"
          />
        </div>

        <div className="col-12 col-md-7">
          <div className="row g-3 mb-4">
            <div className="col-12 col-sm-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h2 className="h6 text-body-secondary">Population</h2>
                  <p className="fs-3 mb-0">{country.population.toLocaleString("fr-FR")}</p>
                  <p className="small text-body-secondary mb-0">habitants</p>
                </div>
              </div>
            </div>
            <div className="col-12 col-sm-6">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <h2 className="h6 text-body-secondary">Monnaie</h2>
                  <ul className="list-unstyled fs-5 mb-0">
                    {country.currencies.map((currency) => (
                      <li key={currency}>{currency}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <p className="mb-0">
            <strong>Capitale :</strong> {country.capital}
          </p>
        </div>
      </div>
    </>
  );
}