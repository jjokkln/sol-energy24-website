import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Chatbot from "@/components/shared/Chatbot";
import { Sprunglink } from '@/components/shared/sprunglink';
import { FREIGABEN, SITE } from "@/config/site";
import { CtaTracker } from "@/components/tracking/CtaTracker";
import { MotionRahmen } from "@/components/motion/MotionRahmen";

const inter = localFont({
  src: "../fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

const lato = localFont({
  src: [
    {
      path: "../fonts/lato/Lato-Thin.ttf",
      weight: "100",
      style: "normal",
    },
    {
      path: "../fonts/lato/Lato-Light.ttf",
      weight: "300",
      style: "normal",
    },
    {
      path: "../fonts/lato/Lato-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/lato/Lato-Semibold.ttf",
      weight: "600",
      style: "normal",
    },
    {
      path: "../fonts/lato/Lato-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "../fonts/lato/Lato-Black.ttf",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-lato",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "Sol-Energy24 | Solaranlage, Wärmepumpe & Klimatechnik aus Dormagen",
  description: "Was kostet deine Solaranlage wirklich? In 2 Minuten zu Konfiguration und Festpreis. Photovoltaik, Speicher, Wallbox, Wärmepumpe und Klimatechnik aus einer Hand — Fachbetrieb aus Dormagen für Neuss, Düsseldorf und Köln.",
  keywords: ["Solaranlage", "Photovoltaik", "Full Black Module", "GoodWe Speicher", "GoodWe", "Wallbox", "Wärmepumpe", "Klimaanlage", "Klimatechnik", "BEG Förderung", "Dormagen", "Neuss", "Düsseldorf", "Köln", "NRW", "Sol-Energy24", "Solarteur", "Einspeisevergütung"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" data-scroll-behavior="smooth" suppressHydrationWarning className={`${inter.variable} relative`}>
      <body
        className={`${lato.variable} antialiased font-sans relative`}
        suppressHydrationWarning
      >
        <Sprunglink ziel="inhalt" />
        <MotionRahmen>
          {children}
          <CtaTracker />
          {FREIGABEN.chatbot && <Chatbot />}
        </MotionRahmen>
      </body>
    </html>
  );
}
