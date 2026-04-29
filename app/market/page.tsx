import { AiMarketBot } from "@/components/ai-market-bot";
import { MarketLiveCharts } from "@/components/market-live-charts";
import { MarketNews } from "@/components/market-news";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "PUN e PSV oggi | News mercato energetico e previsioni",
  description:
    "Grafici PUN e PSV (demo), news petrolio e gas in tempo reale, sintesi AI su scenari di prezzo. Integrazione API market in produzione.",
  keywords: ["PUN oggi", "PSV gas", "mercato energetico", "prezzo energia", "news gas"],
};

export default function MarketPage() {
  const stamp = new Date().toLocaleString("it-IT", {
    timeZone: "Europe/Rome",
    dateStyle: "short",
    timeStyle: "short",
  });

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl flex-1 space-y-12 px-4 py-12">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-white">
            PUN, PSV, news e AI market
          </h1>
          <p className="text-slate-400">
            Monitoraggio dimostrativo: collega feed GME, Bloomberg o agenzie per dati ufficiali. Il
            ticker news è arricchibile in tempo reale per superare i comparatori statici.
          </p>
        </div>
        <MarketNews feedUpdated={stamp} />
        <MarketLiveCharts sessionStamp={stamp} />
        <AiMarketBot />
      </main>
      <SiteFooter />
    </>
  );
}
