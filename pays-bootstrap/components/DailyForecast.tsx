import { describeWeather, formatDay, type DailyData } from "@/lib/weather";

interface DailyForecastProps {
  daily: DailyData;
}

export default function DailyForecast({ daily }: DailyForecastProps) {
  return (
    <section aria-labelledby="daily-title">
      <h2 id="daily-title" className="h4 mb-3">7 prochains jours</h2>

      {/* 2 jours par ligne, puis 3 (sm), 4 (md), et les 7 sur une ligne à partir de lg */}
      <ul className="row g-2 list-unstyled">
        {daily.time.map((day, i) => {
          const { label, icon } = describeWeather(daily.weather_code[i]);
          return (
            <li key={day} className="col-6 col-sm-4 col-md-3 col-lg">
              <div className="card h-100 text-center">
                <div className="card-body p-2">
                  <p className="fw-semibold mb-1">{formatDay(day)}</p>
                  <p className="fs-2 mb-1" aria-hidden="true">{icon}</p>
                  <p className="visually-hidden">{label}</p>
                  <p className="mb-0">
                    <span className="fw-bold">{Math.round(daily.temperature_2m_max[i])}°</span>{" "}
                    <span className="text-body-secondary">{Math.round(daily.temperature_2m_min[i])}°</span>
                  </p>
                  <p className="small text-body-secondary mb-0">
                    Pluie : {daily.precipitation_probability_max[i]} %
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}