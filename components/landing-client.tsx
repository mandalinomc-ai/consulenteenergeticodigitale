"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { BillUploadZone } from "@/components/bill-upload-zone";
import { AnalysisSummary } from "@/components/analysis-summary";
import { LiveOffersComparison } from "@/components/live-offers-comparison";
import { LeadForm } from "@/components/lead-form";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import type { AnalyzeResult } from "@/lib/types/lead";
import { getBotReply } from "@/lib/chat/presets";

export function LandingClient() {
  const [analysis, setAnalysis] = useState<AnalyzeResult | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const reset = useCallback(() => {
    setAnalysis(null);
    setFile(null);
  }, []);

  const waAnalysis = getBotReply("non_so_spendo").waPrefill;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium uppercase tracking-widest text-emerald-400">
            Calcolatore bolletta & confronto mercato
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Consulente energetico digitale: <span className="text-emerald-400">simulatore bolletta</span>,
            PUN/PSV e risparmio stimato.
          </h1>
          <p className="text-lg text-slate-400">
            Come sui migliori comparatori di{" "}
            <Link
              href="/calcolo-bolletta"
              className="text-emerald-400 underline-offset-4 hover:underline"
            >
              tariffe luce e gas
            </Link>
            , qui puoi caricare la bolletta (PDF o foto), estrarre consumi e quota energia in modo
            guidato e confrontare con i prezzi di riferimento all&apos;ingrosso. Chiudi il cerchio con una
            <strong className="text-slate-200"> consulenza WhatsApp</strong> dedicata.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <WhatsAppCta message={waAnalysis}>Parla con un consulente</WhatsAppCta>
            <Link
              href="/market"
              className="inline-flex h-8 items-center justify-center rounded-lg border border-white/15 px-3 text-sm text-slate-200 hover:bg-white/5"
            >
              Vedi PUN &amp; PSV live
            </Link>
          </div>
        </div>
      </div>

      <BillUploadZone onFileSelected={setFile} onAnalyzed={setAnalysis} disabled={false} />

      {analysis ? <AnalysisSummary analysis={analysis} /> : null}
      {analysis ? <LiveOffersComparison analysis={analysis} /> : null}

      <LeadForm analysis={analysis} file={file} onReset={reset} />

      <section className="rounded-2xl border border-white/10 bg-slate-900/40 p-6">
        <h2 className="text-lg font-semibold text-white">Perche confrontare la quota energia?</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          Nei confronti tra offerte (libero mercato e condizioni regolamentate) cio che cambia di piu e
          spesso la <strong className="text-slate-200">materia prima</strong>: quota fissa EUR/anno e
          quota variabile EUR/kWh o EUR/Smc. Servizi di rete, oneri di sistema e accise seguono regole
          comuni: avere chiaro il prezzo della componente energia ti permette di capire se stai
          pagando sopra il mercato, come nei confronti pubblicati su portali di comparazione.
        </p>
      </section>
    </div>
  );
}

