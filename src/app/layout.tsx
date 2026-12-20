import type { Metadata } from "next";
import Script from "next/script";
import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";
import {
  Playfair_Display,
  Didact_Gothic,
  League_Script,
  Geist,
} from "next/font/google";
import Navbar from "@/_components/navbar";
import "./globals.css";
import Footer from "@/_components/Home/Footer";
import InstagramHelp from "@/_components/InstagramHelp";
import FirstVisitLoader from "@/_components/FirstVisitLoader";
import { LoaderGateProvider } from "@/_components/LoaderGateProvider";
import { cn } from "@/lib/utils";
import { brandLogo, brandName } from "@/helper/dekoBrand";
import { FIRST_VISIT_LOADER_SESSION_KEY } from "@/_components/loaderConstants";

const loaderBootstrap = `try {
  if (sessionStorage.getItem(${JSON.stringify(FIRST_VISIT_LOADER_SESSION_KEY)}) === "1") {
    document.documentElement.dataset.loaderComplete = "true";
  }
} catch {
  document.documentElement.dataset.loaderComplete = "false";
}`;

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-playfair-display",
});

const didactGothic = Didact_Gothic({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-didact-gothic",
});

const leagueScript = League_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-league-script",
});

export const metadata: Metadata = {
  title: brandName,
  description:
    "Personalised event and balloon decorations for birthdays, weddings, baptisms and baby showers in Wülfrath, NRW.",
  icons: { icon: brandLogo, shortcut: brandLogo, apple: brandLogo },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  console.log("sd");
  return (
    <html
      lang="de"
      className={cn(
        "h-full",
        "antialiased",
        playfairDisplay.variable,
        didactGothic.variable,
        leagueScript.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <head>
        <link rel="preload" href={brandLogo} as="image" type="image/svg+xml" />
        <Script
          id="first-visit-loader-state"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: loaderBootstrap }}
        />
      </head>
      <body className="min-h-full flex flex-col overflow-x-hidden bg-[#7E8978] text-foreground">
        <ReactLenis root options={{ autoRaf: true, anchors: true }}>
          <LoaderGateProvider>
            <FirstVisitLoader />
            <Navbar />

            <main className="flex-1">{children}</main>
            <Footer />
            <InstagramHelp />
          </LoaderGateProvider>
        </ReactLenis>
      </body>
    </html>
  );
}
