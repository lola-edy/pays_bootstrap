import { CITIES } from "@/lib/cities";
import { getForecast } from "@/lib/weather";
import CityCard from "@/components/CityCard";

export default async function HomePage() {
  // Les prévisions des six villes sont demandées en parallèle
  const forecasts = await Promise.all(CITIES.map((city) => getForecast(city)));

  return (
    <>
      <section className="py-4 py-md-5 text-center">
        <h1 className="display-5 fw-bold">Météo RWD</h1>
        <p className="lead text-body-secondary col-lg-8 mx-auto">
          La météo des grandes villes françaises, sur tous les écrans.
        </p>
      </section>

      <section aria-labelledby="cities-title">
        <h2 id="cities-title" className="h4 mb-3">Grandes villes</h2>

        {/* 1 colonne, puis 2 à partir de sm, puis 3 à partir de lg */}
        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-3">
          {CITIES.map((city, i) => (
            <div className="col" key={city.slug}>
              <CityCard city={city} current={forecasts[i].current} />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}