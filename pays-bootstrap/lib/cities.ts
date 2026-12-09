export interface City {
  slug: string; // identifiant utilisé dans l’URL : /ville/bordeaux
  name: string;
  latitude: number;
  longitude: number;
}

export const CITIES: City[] = [
  { slug: "bordeaux", name: "Bordeaux", latitude: 44.84, longitude: -0.58 },
  { slug: "paris", name: "Paris", latitude: 48.85, longitude: 2.35 },
  { slug: "lyon", name: "Lyon", latitude: 45.76, longitude: 4.84 },
  { slug: "marseille", name: "Marseille", latitude: 43.3, longitude: 5.37 },
  { slug: "lille", name: "Lille", latitude: 50.63, longitude: 3.06 },
  { slug: "nantes", name: "Nantes", latitude: 47.22, longitude: -1.55 },
];

export function getCity(slug: string): City | undefined {
  return CITIES.find((city) => city.slug === slug);
}