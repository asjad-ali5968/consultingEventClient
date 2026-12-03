"use client";

import Link from "next/link";
import Image from "next/image";
import TextPressure from "@/helper/TextPressure";
import { useEffect, useRef, useState } from "react";
import { useSiteLanguage } from "../SiteLanguage";
import { brandLogo, brandName, instagramHandle, instagramUrl } from "@/helper/dekoBrand";

const exploreLinks = [
  { label: "Our work", de: "Unsere Arbeiten", href: "/portfolio" },
  { label: "About us", de: "Über uns", href: "/about" },
  { label: "Services", de: "Leistungen", href: "/services" },
  { label: "Design your celebration", de: "Dein Fest gestalten", href: "/#designer" },
];

export default function Footer() {
  const { t } = useSiteLanguage();
  const [footerHeight, setFooterHeight] = useState(0);
  const footerRef = useRef<HTMLElement>(null);

  // Automatically measure the footer's height so the scroll spacer is perfectly sized
  useEffect(() => {
    const resizeObserver = new ResizeObserver(() => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    });

    if (footerRef.current) {
      resizeObserver.observe(footerRef.current);
    }

    return () => resizeObserver.disconnect();
  }, []);

  // If the height hasn't been calculated yet, fall back to standard document flow
  const isMounted = footerHeight > 0;

  return (
    <div
      className="relative w-full"
      style={{
        height: isMounted ? `${footerHeight}px` : "auto",
        clipPath: isMounted
          ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
          : "none",
      }}
    >
      <div className={isMounted ? "fixed bottom-0 left-0 w-full" : "relative"}>
        <footer
          ref={footerRef}
          className="bg-[#7e8978] px-6 pb-6 pt-8 text-[#ffffff] md:px-10 md:pt-10"
        >
          <div className="mx-auto w-full max-w-7xl">
            <div style={{ position: "relative", height: "90px" }}>
              <TextPressure
                text={t("Plan your event with Gessica", "Plane dein Fest mit Gessica")}
                flex
                alpha={false}
                stroke={false}
                width
                weight
                italic
                textColor="#ffffff"
                strokeColor="#5227FF"
                minFontSize={36}
              />
            </div>

            <Link href="/" className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 rounded-[22px] bg-white p-6 text-center text-[#4f584f] md:mt-6">
              <Image src={brandLogo} alt="" width={128} height={128} unoptimized className="size-24 rounded-full md:size-32" />
              <span className="font-serif text-3xl md:text-5xl">{brandName}</span>
            </Link>

            <div className="mt-7 grid gap-8 border-t border-[#ffffff] pt-6 font-sans md:grid-cols-3">
              <div>
                <h3 className="text-3xl leading-none uppercase text-[#ffffff] font-bold">
                  {t("Explore", "Entdecken")}
                </h3>
                <ul className="mt-4 space-y-2 text-sm uppercase tracking-[0.06em] text-[#ffffff]">
                  {exploreLinks.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition-colors hover:text-white"
                      >
                        {t(link.label, link.de)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-3xl leading-none uppercase text-[#ffffff] font-bold">
                  {t("Follow", "Folgen")}
                </h3>
                <a href={instagramUrl} className="mt-4 inline-block text-sm underline-offset-4 hover:underline">Instagram · {instagramHandle}</a>
              </div>

              <div>
                <h3 className="text-3xl leading-none uppercase text-[#ffffff] font-bold">
                  {t("Contact", "Kontakt")}
                </h3>
                <p className="mt-4 text-sm uppercase tracking-[0.06em] text-[#ffffff]/85">
                  Wülfrath · NRW
                </p>
                <p className="mt-2 text-sm uppercase tracking-[0.06em] text-[#ffffff]/85">
                  <Link href="/contact" className="underline-offset-4 hover:underline">{t("Enquiries & bookings", "Anfrage & Buchung")}</Link>
                </p>
              </div>
            </div>

            <div className="mt-7 flex pb-0 flex-wrap items-center justify-between gap-3 border-t border-[#ffffff]/25 pt-4 font-sans text-sm text-[#ffffff]">
              <p>© {new Date().getFullYear()} {brandName}</p>
              <p>{t("Site by", "Website von")} OZE DEVS</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
