"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { getServices } from "@/helper/servicesData";
import { useSiteLanguage } from "../SiteLanguage";
import type { ServicesData } from "@/types/home";

type ServicesProps = {
  data?: ServicesData;
  servicesPage?: boolean;
};

export default function Services({
  data: suppliedData,
  servicesPage = false,
}: ServicesProps) {
  const { t } = useSiteLanguage();
  const data = suppliedData ?? getServices(t);
  const [slidesPerView, setSlidesPerView] = useState(3);
  const [currentPage, setCurrentPage] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [photoIndexes, setPhotoIndexes] = useState<Record<string, number>>({});
  const dragStartX = useRef<number | null>(null);
  const dragDeltaX = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSlidesPerView(3);
      } else if (window.innerWidth >= 640) {
        setSlidesPerView(2);
      } else {
        setSlidesPerView(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = useMemo(
    () => Math.ceil(data.items.length / slidesPerView),
    [data.items.length, slidesPerView],
  );
  const maxPage = Math.max(totalPages - 1, 0);
  const clampedCurrentPage = Math.max(0, Math.min(currentPage, maxPage));

  const onPointerDown = (clientX: number) => {
    dragStartX.current = clientX;
    dragDeltaX.current = 0;
  };

  const onPointerMove = (clientX: number) => {
    if (dragStartX.current === null) return;
    dragDeltaX.current = clientX - dragStartX.current;
    setDragOffset(dragDeltaX.current);
  };

  const onPointerUp = () => {
    const threshold = 60;

    if (dragDeltaX.current <= -threshold) {
      setCurrentPage((prev) => Math.min(prev + 1, maxPage));
    } else if (dragDeltaX.current >= threshold) {
      setCurrentPage((prev) => Math.max(prev - 1, 0));
    }

    dragStartX.current = null;
    dragDeltaX.current = 0;
    setDragOffset(0);
  };

  return (
    <section className="bg-[#e9e9e9] px-6 py-20 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.28em] text-black/80">
              {data.eyebrow}
            </p>
            <h2 className="mt-2 text-4xl text-black md:text-[36px]">
              {data.heading.title}{" "}
              <span
                className="inline-block text-[58px] leading-none font-semibold ml-5 align-middle"
                style={{ fontFamily: "var(--font-league-script), cursive" }}
              >
                {data.heading.scriptWord}
              </span>
            </h2>
          </div>
          <p className="max-w-2xl font-sans text-base leading-7 text-black">
            {data.description}
          </p>
        </div>

        <div
          className={`mt-10 ${servicesPage ? "" : "overflow-hidden"}`}
          onMouseDown={
            servicesPage ? undefined : (e) => onPointerDown(e.clientX)
          }
          onMouseMove={
            servicesPage ? undefined : (e) => onPointerMove(e.clientX)
          }
          onMouseUp={servicesPage ? undefined : onPointerUp}
          onMouseLeave={servicesPage ? undefined : onPointerUp}
          onTouchStart={
            servicesPage
              ? undefined
              : (e) => onPointerDown(e.touches[0].clientX)
          }
          onTouchMove={
            servicesPage
              ? undefined
              : (e) => onPointerMove(e.touches[0].clientX)
          }
          onTouchEnd={servicesPage ? undefined : onPointerUp}
        >
          <div
            className={
              servicesPage
                ? "grid gap-5 md:grid-cols-2 xl:grid-cols-3"
                : "flex gap-5 transition-transform duration-500 ease-out"
            }
            style={
              servicesPage
                ? undefined
                : {
                    transform: `translateX(calc(-${clampedCurrentPage * 100}% + ${dragOffset}px))`,
                  }
            }
          >
            {data.items.map((service) => {
              const title = `${service.title} ${service.accent}`;
              const photos = [service.image, ...(servicesPage ? service.gallery ?? [] : [])];
              const photoIndex = (photoIndexes[service.image] ?? 0) % photos.length;

              return (
                <article
                  key={service.image}
                  className={
                    servicesPage
                      ? "overflow-hidden rounded-2xl bg-white"
                      : "group relative h-[360px] shrink-0 overflow-hidden sm:h-[400px] lg:h-[447px]"
                  }
                  style={
                    servicesPage
                      ? undefined
                      : {
                          width: `calc((100% - ${(slidesPerView - 1) * 20}px) / ${slidesPerView})`,
                        }
                  }
                >
                  {servicesPage ? (
                    <>
                      <div className="relative h-[447px] overflow-hidden">
                        <Image
                          src={photos[photoIndex]}
                          alt={photos.length > 1 ? `${title}, ${t("photo", "Foto")} ${photoIndex + 1}` : title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        {photos.length > 1 && (
                          <div role="group" aria-label={`${t("Photos", "Fotos")} · ${title}`} className="absolute top-3 right-3 flex items-center rounded-full bg-black/75 text-white">
                            {([-1, 1] as const).map((direction) => (
                              <button
                                key={direction}
                                type="button"
                                aria-label={direction === -1 ? t("Previous photo", "Vorheriges Foto") : t("Next photo", "Nächstes Foto")}
                                onClick={() => setPhotoIndexes((previous) => ({
                                  ...previous,
                                  [service.image]: ((previous[service.image] ?? 0) + direction + photos.length) % photos.length,
                                }))}
                                className="grid size-11 place-items-center rounded-full text-lg hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                              >
                                {direction === -1 ? "‹" : "›"}
                              </button>
                            ))}
                            <span aria-live="polite" className="pr-3 text-xs tabular-nums">
                              {photoIndex + 1} / {photos.length}
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-5">
                        {service.href ? (
                          <Link href={service.href} aria-label={title} className="font-serif text-2xl text-black hover:underline">
                            {title}
                          </Link>
                        ) : (
                          <h3 className="font-serif text-2xl text-black">{title}</h3>
                        )}
                        {service.price && (
                          <p className="mt-2 text-sm font-medium tracking-wide text-black/70">{service.price}</p>
                        )}
                      </div>
                    </>
                  ) : (
                    <>
                      <Image
                        src={photos[photoIndex]}
                        alt={photos.length > 1 ? `${title}, ${t("photo", "Foto")} ${photoIndex + 1}` : title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110 rounded-2xl"
                      />
                      <div className="absolute inset-0 bg-black/35 transition-colors duration-500 group-hover:bg-black/10 rounded-2xl" />

                      {photos.length > 1 && (
                        <div role="group" aria-label={`${t("Photos", "Fotos")} · ${title}`} className="absolute top-3 right-3 flex items-center rounded-full bg-black/75 text-white">
                          {([-1, 1] as const).map((direction) => (
                            <button
                              key={direction}
                              type="button"
                              aria-label={direction === -1 ? t("Previous photo", "Vorheriges Foto") : t("Next photo", "Nächstes Foto")}
                              onClick={() => setPhotoIndexes((previous) => ({
                                ...previous,
                                [service.image]: ((previous[service.image] ?? 0) + direction + photos.length) % photos.length,
                              }))}
                              className="grid size-11 place-items-center rounded-full text-lg hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                            >
                              {direction === -1 ? "‹" : "›"}
                            </button>
                          ))}
                          <span aria-live="polite" className="pr-3 text-xs tabular-nums">
                            {photoIndex + 1} / {photos.length}
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-x-0 bottom-0 p-5 text-white transition-all rounded-2xl duration-500 group-hover:bottom-0">
                        <h3 className="text-3xl leading-none">
                          <span className="font-serif">{service.title}</span>
                          <span
                            className="ml-2 inline-block align-baseline text-[54px]"
                            style={{ fontFamily: "var(--font-league-script), cursive" }}
                          >
                            {service.accent}
                          </span>
                        </h3>
                        <div className="mt-3 h-px w-8 bg-white/70 transition-all rounded-2xl duration-500 group-hover:w-full" />
                        {service.href && (
                          <Link href={service.href} className="mt-2 inline-flex min-h-11 items-center text-sm underline underline-offset-4" aria-label={title}>
                            {data.itemCtaLabel}
                          </Link>
                        )}
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>

        {!servicesPage && (
          <div className="mt-5 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`${t("Show services page", "Leistungsübersicht, Seite")} ${idx + 1}`}
                onClick={() => setCurrentPage(idx)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  idx === clampedCurrentPage ? "bg-black" : "bg-black/25"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
