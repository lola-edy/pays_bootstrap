import { notFound } from "next/navigation";
import CountrySearch from "@/components/CountrySearch";
import { getCountriesByRegion } from "@/lib/countries";
import { REGIONS, getRegion } from "@/lib/regions";

export function generateStaticParams() {
  return REGIONS.map((region) => ({ region: region.slug }));
}

export default async function RegionPage({ params }: PageProps<"/region/[region]">) {
  const { region: slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  const countries = await getCountriesByRegion(region.apiName);

  return (
    <>
      <h1 className="h2 mb-4">{region.label} ({countries.length} pays)</h1>
      <CountrySearch countries={countries} />
    </>
  );
}