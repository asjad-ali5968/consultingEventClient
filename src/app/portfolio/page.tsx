"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PortfolioHero from "@/_components/Home/PortfolioHero";
import PortfolioMasonry from "@/_components/Home/PortfolioMasonry";
import { getPortfolioPage } from "@/helper/portfolioData";
import { useSiteLanguage } from "@/_components/SiteLanguage";
import type { PortfolioCategory } from "@/types/portfolio";
import type { PortfolioMasonryData } from "@/types/portfolio";

function FilteredPortfolio({ data }: { data: PortfolioMasonryData }) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const validCategories: PortfolioCategory[] = [
    "all",
    "balloons",
    "weddings",
    "baby",
    "christmas",
    "favors",
  ];
  const category = validCategories.includes(categoryParam as PortfolioCategory)
    ? (categoryParam as PortfolioCategory)
    : "all";

  return <PortfolioMasonry key={category} data={data} initialCategory={category} />;
}

export default function PortfolioPage() {
  const { t } = useSiteLanguage();
  const { heroSlides, masonry } = getPortfolioPage(t);
  return (
    <>
      <PortfolioHero slides={heroSlides} />
      <Suspense fallback={null}>
        <FilteredPortfolio data={masonry} />
      </Suspense>
    </>
  );
}
