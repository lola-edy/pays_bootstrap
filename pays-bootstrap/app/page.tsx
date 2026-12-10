import { getCountries } from "@/lib/countries";
import CountrySearch from "@/components/CountrySearch";

export default async function HomePage() {
  const countries = await getCountries();

  return (
    <>
      <section className="py-4 py-md-5 text-center">
        <h1 className="display-5 fw-bold">Atlas des pays</h1>
        <p className="lead text-body-secondary col-lg-8 mx-auto">
          Drapeau, monnaie et population de chaque pays du monde.
        </p>
      </section>

      <section aria-labelledby="countries-title">
        <h2 id="countries-title" className="h4 mb-3">Tous les pays</h2>

        {/* 1 colonne, puis 2 à partir de sm, puis 3 à partir de lg */}
        <CountrySearch countries ={countries}/>
      </section>
    </>
  );
}
