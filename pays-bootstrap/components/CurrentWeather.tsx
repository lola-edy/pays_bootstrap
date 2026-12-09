import { describeWeather, type CurrentConditions } from "@/lib/weather";

interface CurrentWeatherProps {
  current: CurrentConditions;
}

export default function CurrentWeather({ current }: CurrentWeatherProps) {
  const { label, icon } = describeWeather(current.weather_code);

  return (
    <div className="row g-3 mb-5">
      {/* Carte principale : pleine largeur sur mobile, moitié à partir de lg */}
      <div className="col-12 col-lg-6">
        <div className="card h-100 shadow-sm">
          <div className="card-body d-flex align-items-center gap-3">
            <span className="display-4" aria-hidden="true">{icon}</span>
            <div>
              <p className="display-5 mb-0">{Math.round(current.temperature_2m)} °C</p>
              <p className="text-body-secondary mb-0">{label}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Indicateurs secondaires : côte à côte dès le mobile, un quart à partir de lg */}
      <div className="col-6 col-lg-3">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h2 className="h6 text-body-secondary">Ressenti</h2>
            <p className="fs-3 mb-0">{Math.round(current.apparent_temperature)} °C</p>
          </div>
        </div>
      </div>
      <div className="col-6 col-lg-3">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h2 className="h6 text-body-secondary">Vent</h2>
            <p className="fs-3 mb-0">{Math.round(current.wind_speed_10m)} km/h</p>
          </div>
        </div>
      </div>
    </div>
  );
}