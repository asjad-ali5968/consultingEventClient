"use client";

import Link from "next/link";
import Image from "next/image";
import TextPressure from "@/helper/TextPressure";
import { useEffect, useRef, useState } from "react";
import { useSiteLanguage } from "../SiteLanguage";
import { brandName, instagramHandle, instagramUrl } from "@/helper/dekoBrand";

const footerAvatar =
  "https://res.cloudinary.com/y0j8ldna/image/upload/v1797256116/Stylish_Balloon-Holding_Baker_Avatar.png";

const exploreLinks = [
  { label: "Our work", de: "Unsere Arbeiten", href: "/portfolio" },
  {
    label: "Design your celebration",
    de: "Dein Fest gestalten",
    href: "/#designer",
  },
];

export default function Footer() {
  const { t } = useSiteLanguage();
  const [pinnedHeight, setPinnedHeight] = useState(0);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const measure = () => {
      const height = footer.offsetHeight;
      setPinnedHeight(height <= window.innerHeight ? height : 0);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(footer);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div
      className="relative w-full"
      style={{
        height: pinnedHeight || "auto",
        clipPath: pinnedHeight
          ? "polygon(0 0, 100% 0, 100% 100%, 0 100%)"
          : "none",
      }}
    >
      <div
        className={pinnedHeight ? "fixed bottom-0 left-0 w-full" : "relative"}
      >
        <footer
          ref={footerRef}
          className="bg-[#7e8978] px-6 pb-6 pt-8 text-[#ffffff] md:px-10 md:pt-10"
        >
          <div className="mx-auto w-full max-w-7xl">
            <TextPressure
              text={t("Plan your event with us", "Plane dein Fest mit uns")}
              radius={0.5}
              smoothing={0.5}
              idle="wave"
              idleSpeed={1}
              clickRipple
              minFontSize={36}
            />

            <div className="relative isolate mt-2 flex justify-center before:absolute before:inset-x-0 before:top-7 before:bottom-0 before:-z-10 before:rounded-[22px] before:bg-white md:mt-4 md:before:top-12">
              <Link
                href="/"
                aria-label={t(
                  "Anna Events homepage",
                  "Anna Events – Startseite",
                )}
                className="block max-w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#394539]"
              >
                <Image
                  src={footerAvatar}
                  alt={t(
                    "Anna holding pink and champagne balloons",
                    "Anna mit rosa und champagnerfarbenen Ballons",
                  )}
                  width={1186}
                  height={1326}
                  sizes="(min-width: 768px) 292px, 203px"
                  className="block h-[250px] w-auto max-w-full object-contain md:h-[360px]"
                />
              </Link>
            </div>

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
                <a
                  href={instagramUrl}
                  className="mt-4 inline-block text-sm underline-offset-4 hover:underline"
                >
                  Instagram · {instagramHandle}
                </a>
              </div>

              <div>
                <h3 className="text-3xl leading-none uppercase text-[#ffffff] font-bold">
                  {t("Contact", "Kontakt")}
                </h3>
                <p className="mt-4 text-sm uppercase tracking-[0.06em] text-[#ffffff]/85">
                  Wülfrath · NRW
                </p>
                <a
                  href="tel:+4915739763287"
                  className="mt-2 inline-block text-sm underline-offset-4 hover:underline"
                >
                  +49 1573 9763287
                </a>
              </div>
            </div>

            <div className="mt-7 flex pb-0 flex-wrap items-center justify-between gap-3 border-t border-[#ffffff]/25 pt-4 font-sans text-sm text-[#ffffff]">
              <p>
                © {new Date().getFullYear()} {brandName}
              </p>
              <p>{t("Site by", "Website von")} OZE DEVS</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
