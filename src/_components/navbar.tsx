"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useLenis } from "lenis/react";
import { useEffect, useRef, useState } from "react";
import { brandName } from "@/helper/dekoBrand";
import { LanguageSwitch, useSiteLanguage } from "./SiteLanguage";
import styles from "./navbar.module.css";

type NavItem = {
  label: string;
  de: string;
  href?: string;
  enabled?: boolean;
  children?: { label: string; de: string; href: string }[];
};

const navItems: NavItem[] = [
  { label: "Home", de: "Startseite", href: "/" },
  { label: "Portfolio", de: "Portfolio", href: "/portfolio" },
  {
    label: "Services", de: "Leistungen",
    children: [
      { label: "Event décor", de: "Eventdekoration", href: "/portfolio" },
      { label: "Balloons", de: "Ballons", href: "/services/balloons" },
      { label: "Scented candles", de: "Duftkerzen", href: "/services/scented-candles" },
      { label: "Cakes", de: "Torten", href: "/services/cakes" },
    ],
  },
  { label: "Calendar", de: "Kalender", href: "/calendar", enabled: true },
  { label: "Contact", de: "Kontakt", href: "/contact" },
];

export default function Navbar() {
  const { language, t } = useSiteLanguage();
  const pathname = usePathname();
  const lenis = useLenis();
  const previousPathname = useRef<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const servicesTrigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!lenis) {
      return;
    }

    if (previousPathname.current === null) {
      previousPathname.current = pathname;
      return;
    }

    if (previousPathname.current === pathname) {
      return;
    }

    previousPathname.current = pathname;

    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }
  }, [lenis, pathname]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        isScrolled || isMenuOpen ? "bg-black" : "bg-linear-to-b from-black/55 to-transparent"
      } overflow-x-clip`}
      style={{ fontFamily: "var(--font-playfair-display), serif" }}
    >
      <nav aria-label={t("Main navigation", "Hauptnavigation")} className="mx-auto flex h-20 w-full max-w-[1500px] items-center gap-2 px-4 max-[359px]:px-3 sm:gap-5 sm:px-8">
        <Link href="/" aria-label={brandName} onClick={() => setIsMenuOpen(false)} className={styles.wordmark}>
          Anna Events
        </Link>

        <ul className="hidden items-center gap-6 text-white xl:flex 2xl:gap-9">
          {navItems.map((item) => (
            <li
              key={item.label}
              className={item.children ? "relative" : ""}
              onPointerEnter={item.children ? (event) => {
                if (event.pointerType === "mouse") setIsServicesOpen(true);
              } : undefined}
              onPointerLeave={item.children ? (event) => {
                if (event.pointerType === "mouse" && !event.currentTarget.contains(document.activeElement)) {
                  setIsServicesOpen(false);
                }
              } : undefined}
              onBlur={item.children ? (event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setIsServicesOpen(false);
              } : undefined}
              onKeyDown={item.children ? (event) => {
                if (event.key === "Escape" && isServicesOpen) {
                  setIsServicesOpen(false);
                  servicesTrigger.current?.focus();
                }
              } : undefined}
            >
              {item.children ? (
                <button
                  type="button"
                  ref={servicesTrigger}
                  aria-expanded={isServicesOpen}
                  aria-controls="desktop-services"
                  onClick={() => setIsServicesOpen((open) => !open)}
                  className="inline-flex items-center gap-1 font-serif text-[16px] font-normal text-white transition-colors hover:text-zinc-300"
                >
                  {t(item.label, item.de)}
                  <ChevronDown className="mt-1 h-5 w-5" />
                </button>
              ) : (
                item.enabled === false ? (
                  <span
                    aria-disabled="true"
                    className="inline-flex cursor-not-allowed items-center gap-1 font-serif text-[16px] font-normal text-white/50"
                  >
                    {t(item.label, item.de)}
                  </span>
                ) : (
                  <Link
                    href={item.href ?? "/"}
                    className={`inline-flex items-center gap-1 font-serif text-[16px] font-normal transition-colors hover:text-zinc-300 ${
                      pathname === item.href ? "text-[#a9bd9eee]" : "text-white"
                    }`}
                  >
                    {t(item.label, item.de)}
                  </Link>
                )
              )}
              {item.children && (
                <div id="desktop-services" hidden={!isServicesOpen} className="absolute left-0 top-full z-50 pt-5">
                  <ul className="w-56 bg-white py-4 text-black shadow-lg">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          onClick={() => setIsServicesOpen(false)}
                          className="block px-6 py-3 text-[16px] leading-none text-black transition-colors hover:bg-black/5"
                        >
                          {t(child.label, child.de)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>

        <LanguageSwitch header className={styles.language} />
        <button
          type="button"
          aria-label={isMenuOpen ? t("Close menu", "Menü schließen") : t("Open menu", "Menü öffnen")}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="inline-flex size-11 shrink-0 items-center justify-center text-white xl:hidden"
        >
          <span className="text-2xl leading-none">
            {isMenuOpen ? "×" : "☰"}
          </span>
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-white/15 bg-black/95 px-6 py-5 xl:hidden">
          <ul className="flex flex-col gap-4 text-base text-white">
            {navItems.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <button type="button" className="block font-serif font-normal text-white">
                    {t(item.label, item.de)}
                  </button>
                ) : item.enabled === false ? (
                  <span
                    aria-disabled="true"
                    className="block cursor-not-allowed font-serif font-normal text-white/50"
                  >
                    {t(item.label, item.de)}
                  </span>
                ) : (
                  <Link
                    href={item.href ?? "/"}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block font-serif font-normal transition-colors hover:text-zinc-300 ${
                      pathname === item.href ? "text-green-500" : "text-white"
                    }`}
                  >
                    {t(item.label, item.de)}
                  </Link>
                )}
                {item.children && (
                  <ul className="ml-4 mt-3 flex flex-col gap-3 border-l border-white/25 pl-4">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          onClick={() => setIsMenuOpen(false)}
                          className="block font-serif text-sm text-white/80"
                        >
                          {t(child.label, child.de)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
