import { cacheLife } from "next/cache";
import type { City } from "./cities";

// ---------- Types : structure des réponses de l’API (champs utilisés uniquement) ----------

export interface CurrentConditions {
  time: string;
  temperature_2m: number;
  apparent_temperature: number;
  wind_speed_10m: number;
  weather_code: number;
}

export interface DailyData {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
  precipitation_probability_max: number[];
}

export interface Forecast {
  current: CurrentConditions;
  daily: DailyData;
}

// ---------- Appel à l’API Open-Meteo ----------

const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";

export async function getForecast(city: City): Promise<Forecast> {
  "use cache"; // le résultat est mis en cache…
  cacheLife("minutes"); // …et rafraîchi au plus toutes les minutes (expiration : 1 h)

  const params = new URLSearchParams({
    latitude: String(city.latitude),
    longitude: String(city.longitude),
    current: "temperature_2m,apparent_temperature,wind_speed_10m,weather_code",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "Europe/Paris",
  });

  const res = await fetch(`${FORECAST_URL}?${params}`);
  if (!res.ok) throw new Error(`Erreur de l’API Open-Meteo (${res.status})`);
  return (await res.json()) as Forecast;
}

// ---------- Fonctions utilitaires ----------

// Codes météo WMO renvoyés par l’API → libellé et icône
export function describeWeather(code: number): { label: string; icon: string } {
  if (code === 0) return { label: "Ciel dégagé", icon: "☀️" };
  if (code <= 3) return { label: "Partiellement nuageux", icon: "⛅" };
  if (code <= 48) return { label: "Brouillard", icon: "🌫️" };
  if (code <= 57) return { label: "Bruine", icon: "🌦️" };
  if (code <= 67) return { label: "Pluie", icon: "🌧️" };
  if (code <= 77) return { label: "Neige", icon: "❄️" };
  if (code <= 82) return { label: "Averses", icon: "🌦️" };
  if (code <= 86) return { label: "Averses de neige", icon: "🌨️" };
  return { label: "Orage", icon: "⛈️" };
}

// "2026-12-01" → "mar. 1"
export function formatDay(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    timeZone: "UTC", // la date reçue est déjà locale : on évite tout décalage
  });
}