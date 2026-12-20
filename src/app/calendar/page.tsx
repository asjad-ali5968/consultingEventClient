import type { Metadata } from "next";
import { connection } from "next/server";
import { brandName } from "@/helper/dekoBrand";
import AvailabilityCalendar from "./AvailabilityCalendar";

export const metadata: Metadata = {
  title: `Kalender | ${brandName}`,
  description: `Entdecke den Kalender von ${brandName} und frag deinen Wunschtermin an.`,
};

export default async function CalendarPage() {
  await connection();

  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Europe/Berlin",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return <AvailabilityCalendar today={today} />;
}
