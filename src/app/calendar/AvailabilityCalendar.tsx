"use client";

import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useSiteLanguage } from "@/_components/SiteLanguage";
import { instagramUrl } from "@/helper/dekoBrand";
import styles from "./calendar.module.css";

type Status = "available" | "busy" | "off" | "past";
const visibleStatuses = ["available", "busy", "off"] as const;
const exampleBusyDays = new Set([4, 8, 12, 18, 21, 27]);

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

export default function AvailabilityCalendar({ today }: { today: string }) {
  const { language, t } = useSiteLanguage();
  const locale = language === "de" ? "de-DE" : "en-GB";
  const [selected, setSelected] = useState(today);
  const [month, setMonth] = useState(today.slice(0, 7));
  const [year, monthNumber] = month.split("-").map(Number);
  const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(date);
  const first = new Date(Date.UTC(year, monthNumber - 1, 1));
  const leading = (first.getUTCDay() + 6) % 7;
  const totalDays = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const cellCount = Math.ceil((leading + totalDays) / 7) * 7;

  function getStatus(date: Date): Status {
    if (date.getUTCDay() === 0) return "off";
    if (dateKey(date) < today) return "past";
    return exampleBusyDays.has(date.getUTCDate()) ? "busy" : "available";
  }

  function changeMonth(offset: number) {
    const nextMonth = dateKey(new Date(Date.UTC(year, monthNumber - 1 + offset, 1))).slice(0, 7);
    setMonth(nextMonth);
  }

  const labels = {
    available: t("Available", "Verfügbar"),
    busy: t("Busy", "Belegt"),
    off: t("Sunday off", "Sonntags geschlossen"),
    past: t("Past date", "Vergangener Termin"),
  };
  const details = {
    available: t("Send Anna your preferred date and a few details about your celebration.", "Schick Anna deinen Wunschtermin und ein paar Details zu deinem Fest."),
    busy: t("Pick another date to explore the calendar.", "Wähle ein anderes Datum im Kalender aus."),
    off: t("The studio is closed on Sundays. Please choose a date from Monday to Saturday.", "Sonntags bleibt das Studio geschlossen. Wähle einen Termin von Montag bis Samstag."),
    past: t("Choose an upcoming date for your event.", "Wähle einen zukünftigen Termin für dein Fest."),
  };
  const currentMonth = today.slice(0, 7);
  const active = selected.startsWith(month) ? new Date(selected + "T00:00:00Z") : null;
  const status = active ? getStatus(active) : null;

  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}><span />{t("Studio availability", "Studio-Verfügbarkeit")}</p>
          <h1>{t("Find your", "Finde deinen")} <em>{t("date.", "Wunschtermin.")}</em></h1>
          <p>{t("Explore our calendar and find a date for your celebration.", "Schau in den Kalender und finde ein Datum für dein Fest.")}</p>
        </header>

        <div className={styles.layout}>
          <section className={styles.calendar} aria-label={t("Availability calendar", "Verfügbarkeitskalender")}>
            <div className={styles.toolbar}>
              <div className={styles.month}>
                <span>{year}</span>
                <h2 aria-live="polite">{format(first, { month: "long" })}</h2>
              </div>
              <div className={styles.controls}>
                <button type="button" onClick={() => changeMonth(-1)} disabled={month <= currentMonth} aria-label={t("Previous month", "Vorheriger Monat")}><ChevronLeft size={18} /></button>
                <button type="button" onClick={() => changeMonth(1)} aria-label={t("Next month", "Nächster Monat")}><ChevronRight size={18} /></button>
              </div>
            </div>

            <div className={styles.week}>
              {Array.from({ length: 7 }, (_, index) => {
                const weekday = new Date(Date.UTC(2024, 0, 1 + index));
                return <abbr key={index} title={format(weekday, { weekday: "long" })}>{format(weekday, { weekday: "short" })}</abbr>;
              })}
            </div>
            <div className={styles.days}>
              {Array.from({ length: cellCount }, (_, index) => {
                const day = index - leading + 1;
                if (day < 1 || day > totalDays) return <span key={index} className={styles.blank} aria-hidden="true" />;
                const date = new Date(Date.UTC(year, monthNumber - 1, day));
                const key = dateKey(date);
                const dayStatus = getStatus(date);
                return (
                  <button key={index} type="button" className={styles.day} data-status={dayStatus}
                    disabled={dayStatus === "past"} aria-pressed={key === selected}
                    aria-current={key === today ? "date" : undefined}
                    aria-label={format(date, { dateStyle: "full" }) + " · " + labels[dayStatus]}
                    onClick={() => setSelected(key)}>
                    <span>{day}</span>
                    {dayStatus !== "past" && <i className={styles.marker} data-status={dayStatus} aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <ul className={styles.legend}>
              {visibleStatuses.map((item) => (
                <li key={item}><i className={styles.marker} data-status={item} aria-hidden="true" />{labels[item]}</li>
              ))}
            </ul>
            <p className={styles.note}>{t("Calendar preview · Availability is illustrative. Please enquire to confirm.", "Kalendervorschau · Die Verfügbarkeit dient als Beispiel. Frag deinen Termin direkt an.")}</p>
          </section>

          <aside className={styles.details} aria-label={t("Date details", "Termindetails")}>
            <div className={styles.photo}>
              <Image src="/sliderImag/hero2.webp" alt="" fill sizes="(max-width: 760px) 100vw, 360px" />
            </div>
            <div className={styles.detailBody}>
              <CalendarDays size={21} strokeWidth={1.5} aria-hidden="true" />
              <div aria-live="polite">
                <p className={styles.detailLabel}>{status ? labels[status] : t("Your event", "Ihr Event")}</p>
                <h2>{active ? format(active, { weekday: "long", day: "numeric", month: "long" }) : t("Choose a date", "Datum auswählen")}</h2>
                <p className={styles.description}>{status ? details[status] : t("Select a day in the calendar to view its status.", "Wähle einen Tag im Kalender aus, um seinen Status zu sehen.")}</p>
              </div>
              {status === "available" && (
                <a className={styles.inquiry} href={instagramUrl} target="_blank" rel="noreferrer">
                  {t("Ask Anna on Instagram", "Anna auf Instagram fragen")} <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
