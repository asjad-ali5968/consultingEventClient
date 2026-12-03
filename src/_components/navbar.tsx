"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { brandName } from "@/helper/dekoBrand";
import { LanguageSwitch, useSiteLanguage } from "./SiteLanguage";
import styles from "./navbar.module.css";

const navItems = [
  { label: "Home", de: "Startseite", href: "/" },
  { label: "About", de: "Über uns", href: "/about" },
  { label: "Services", de: "Leistungen", href: "/services" },
  {
    label: "Décor packages", de: "Dekopakete",
    href: "/#packages",
    children: [
      { label: "Balloon décor", de: "Ballondekoration", href: "/services" },
      { label: "Design your celebration", de: "Dein Fest gestalten", href: "/#designer" },
    ],
  },
  { label: "Portfolio", de: "Portfolio", href: "/portfolio" },
  { label: "FAQs", de: "Häufige Fragen", href: "/#faq" },
  { label: "Contact", de: "Kontakt", href: "/contact" },
];

export default function Navbar() {
  const { language, t } = useSiteLanguage();
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
          Deko Events
        </Link>

        <ul className="hidden items-center gap-6 text-white xl:flex 2xl:gap-9">
          {navItems.map((item) => (
            <li
              key={item.label}
              className={item.children ? "group relative" : ""}
            >
              <Link
                href={item.href}
                className={`inline-flex items-center gap-1 font-serif text-[16px] font-normal transition-colors hover:text-zinc-300 ${
                  pathname === item.href ? "text-[#a9bd9eee]" : "text-white"
                }`}
              >
                {t(item.label, item.de)}
                {item.children && (
                  <span className="text-xs">
                    <ChevronDown className="h-5 w-5 mt-1" />
                  </span>
                )}
              </Link>
              {item.children && (
                <div className="invisible absolute left-0 top-full z-50 pt-5 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="w-56 bg-white py-4 text-black shadow-lg">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          href={child.href}
                          className={`block px-6 py-3 text-[16px] leading-none transition-colors hover:bg-zinc-100 ${
                            pathname === child.href
                              ? "text-green-600"
                              : "text-black"
                          }`}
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
                <Link
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block font-serif font-normal transition-colors hover:text-zinc-300 ${
                    pathname === item.href ? "text-green-500" : "text-white"
                  }`}
                >
                  {t(item.label, item.de)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
