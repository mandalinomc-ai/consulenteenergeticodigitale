import { LandingClient } from "@/components/landing-client";
import { MarketLiveCharts } from "@/components/market-live-charts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calcolatore bolletta luce e gas | Simulatore tariffe e confronto PUN",
  description:
    "Carica la bolletta, stima il risparmio con un simulatore bolletta demo, monitora PUN e PSV e prenota una consulenza energetica su WhatsApp.",
};

export default function Home() {
  const sessionStamp = new Date().toLocaleString("it-IT", {
    timeZone: "Europe/Rome",
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <>
      <SiteHeader />
      <LandingClient />
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <MarketLiveCharts sessionStamp={sessionStamp} />
      </section>
      <SiteFooter />
    </>
  );
}
