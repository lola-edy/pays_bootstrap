export interface Region {
  slug: string; 
  apiName: string;
  label: string;
}

export const REGIONS: Region[] = [
  { slug: "afrique", apiName: "Africa", label: "Afrique" },
  { slug: "ameriques", apiName: "Americas", label: "Amériques" },
  { slug: "asie", apiName: "Asia", label: "Asie" },
  { slug: "europe", apiName: "Europe", label: "Europe" },
  { slug: "oceanie", apiName: "Oceania", label: "Océanie" },
];

export function getRegion(slug: string): Region | undefined{
  return REGIONS.find((region)=>region.slug === slug);
}