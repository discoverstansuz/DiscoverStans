import { Hero } from "@/components/sections/Hero";
import { PopularTours } from "@/components/sections/PopularTours";
import { Destinations } from "@/components/sections/Destinations";
import { Stats } from "@/components/sections/Stats";
import { Testimonials } from "@/components/sections/Testimonials";
import { getHomePageData } from "@/lib/home-data";

interface Props {
  params: Promise<{ lng: string }>;
}

export default async function Home({ params }: Props) {
  const { lng } = await params;
  const { featuredTours, totalTours, countries, reviews, siteStats } = await getHomePageData(lng);

  return (
    <>
      <Hero />
      {featuredTours.length > 0 && <PopularTours tours={featuredTours} />}
      <Stats totalTours={totalTours} reviews={reviews} siteStats={siteStats} />
      {countries.length > 0 && <Destinations countries={countries} />}
      {reviews.length > 0 && <Testimonials reviews={reviews} />}
    </>
  );
}