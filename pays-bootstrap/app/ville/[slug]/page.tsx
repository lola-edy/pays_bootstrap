import Link from "next/link";
import { notFound } from "next/navigation";
import { CITIES, getCity } from "@/lib/cities";
import { getForecast } from "@/lib/weather";
import CurrentWeather from "@/components/CurrentWeather";
import DailyForecast from "@/components/DailyForecast";

// Valeurs possibles du paramètre [slug] : chaque page est pré-rendue lors de la compilation
export function generateStaticParams() {
  return CITIES.map((city) => ({ slug: city.slug }));
}

export default async function CityPage({ params }: PageProps<"/ville/[slug]">) {
  const { slug } = await params;
  const city = getCity(slug);
  if (!city) notFound(); // ville inconnue : page 404

  const forecast = await getForecast(city);

  return (
    <>
      <Link href="/" className="link-secondary">← Toutes les villes</Link>
      <h1 className="h2 mt-2 mb-4">Météo à {city.name}</h1>
      <CurrentWeather current={forecast.current} />
      <DailyForecast daily={forecast.daily} />
    </>
  );
}