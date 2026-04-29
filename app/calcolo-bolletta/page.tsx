import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { getBotReply } from "@/lib/chat/presets";

export const metadata: Metadata = {
  title: "Calcolatore bolletta luce e gas | Simulatore consumi e quota energia",
  description:
    "Guida al calcolo bolletta luce e gas: potenza, consumi annui, materia prima €/kWh e €/Smc, confronto con PUN e PSV. Simulatore bolletta e consulenza WhatsApp.",
  keywords: [
    "calcolatore bolletta",
    "simulatore bolletta",
    "calcolo bolletta luce",
    "calcolo bolletta gas",
    "simulatore consumi kWh",
    "quota energia",
    "materia prima",
    "confronto tariffe",
  ],
};

export default function CalcoloBollettaPage() {
  const wa = getBotReply("confronto").waPrefill;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl flex-1 space-y-12 px-4 py-12">
        <article className="space-y-6">
          <header className="space-y-3">
            <p className="text-sm font-medium uppercase tracking-wider text-emerald-400">
              Guida SEO · calcolo bolletta
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Calcolatore bolletta e simulatore consumi: come funziona il confronto tariffe luce e gas
            </h1>
            <p className="text-lg text-slate-400">
              Sul modello dei portali di comparazione come{" "}
              <a
                href="https://www.lucegasinternet.it/confronto-offerte-luce.php#confronto-luce"
                className="text-emerald-400 underline-offset-4 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                confronto offerte luce
              </a>
              , il risparmio passa dalla comprensione della <strong>componente energia</strong>{" "}
              (materia prima) rispetto al mercato all&apos;ingrosso (PUN per la luce, PSV per il gas).
            </p>
          </header>

          <section className="space-y-8 text-slate-400 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white [&_strong]:text-slate-200 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_p]:leading-relaxed">
            <h2>1. Cosa ti serve per simulare la bolletta</h2>
            <ul>
              <li>
                <strong>Potenza disponibile</strong> (kW) e <strong>consumo annuo</strong> in kWh per
                la luce, oppure consumo in Smc per il gas.
              </li>
              <li>
                Dalla bolletta: <strong>quota fissa</strong> materia prima (€/anno) e{" "}
                <strong>quota variabile</strong> (€/kWh o €/Smc), come nelle schede sintetiche ARERA.
              </li>
              <li>
                <strong>POD</strong> (elettricità) e <strong>PDR</strong> (gas) per identificare il
                punto di prelievo.
              </li>
            </ul>

            <h2>2. Simulatore bolletta sul nostro sito</h2>
            <p>
              Nella <Link href="/">home</Link> puoi caricare PDF o foto bolletta: il sistema (demo)
              estrae valori orientativi e confronta con parametri di mercato. È uno strumento
              educativo — per un <strong>simulatore bolletta</strong> certificato integra fornitori
              di dati certificati e termini contrattuali aggiornati.
            </p>

            <h2>3. PUN, PSV e “live” di mercato</h2>
            <p>
              Nella pagina <Link href="/market">Market</Link> trovi grafici demo PUN/PSV e news: in
              produzione collegali alle API ufficiali (es. GME) per avere{" "}
              <strong>PUN prezzo oggi</strong> e indici gas aggiornati.
            </p>

            <h2>4. Passaggio alla consulenza umana</h2>
            <p>
              Ogni percorso sul sito può chiudersi con una consulenza energetica su WhatsApp: ti
              aiutiamo a interpretare numeri, confrontare offerte e preparare domande al fornitore.
            </p>
          </section>

          <div className="flex flex-wrap gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6">
            <WhatsAppCta message={wa} className="min-h-10">
              Richiedi consulenza bolletta su WhatsApp
            </WhatsAppCta>
            <Link
              href="/"
              className="inline-flex min-h-10 items-center rounded-lg border border-white/15 px-4 text-sm text-slate-200 hover:bg-white/5"
            >
              Vai al caricamento bolletta
            </Link>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
