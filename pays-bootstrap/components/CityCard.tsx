import Link from "next/link";
import type { City } from "@/lib/cities";
import { describeWeather, type CurrentConditions } from "@/lib/weather";

interface CityCardProps {
  city: City;
  current: CurrentConditions;
}

export default function CityCard({ city, current }: CityCardProps) {
  const { label, icon } = describeWeather(current.weather_code);

  return (
    <article className="card h-100 shadow-sm">
      <div className="card-body d-flex align-items-center gap-3">
        <span className="display-6" aria-hidden="true">{icon}</span>
        <div>
          <h3 className="h5 mb-1">
            {/* stretched-link : la zone cliquable du lien s’étend à toute la carte */}
            <Link href={`/ville/${city.slug}`} className="stretched-link text-reset text-decoration-none">
              {city.name}
            </Link>
          </h3>
          <p className="mb-0">
            <span className="fs-4">{Math.round(current.temperature_2m)} °C</span>{" "}
            <span className="text-body-secondary">{label}</span>
          </p>
        </div>
      </div>
    </article>
  );
}