"use client";

import { MessagesSquare } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { instagramUrl } from "@/helper/dekoBrand";
import { useSiteLanguage } from "./SiteLanguage";

export default function InstagramHelp() {
  const isHome = usePathname() === "/";
  return isHome ? <HomepageInstagramHelp /> : <InstagramHelpLink />;
}

function HomepageInstagramHelp() {
  const [heroVisible, setHeroVisible] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("home-hero");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setHeroVisible(entry.isIntersecting);
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return heroVisible ? null : <InstagramHelpLink />;
}

function InstagramHelpLink() {
  const { t } = useSiteLanguage();

  return (
    <a
      href={instagramUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={t("Need help? Open Instagram in a new tab", "Brauchst du Hilfe? Instagram in einem neuen Tab öffnen")}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex min-h-12 items-center gap-2.5 rounded-full border border-[#e4d3db] bg-[#fffaf7] px-4 text-[#35232d] shadow-[0_8px_28px_#35232d26] hover:bg-[#f4e7ed] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#83556c] motion-safe:transition-[background-color,transform] motion-safe:active:scale-[0.97] sm:px-5"
    >
      <MessagesSquare size={21} aria-hidden="true" className="shrink-0 text-[#83556c]" />
      <span className="font-serif text-base font-medium">{t("Need help?", "Brauchst du Hilfe?")}</span>
    </a>
  );
}
