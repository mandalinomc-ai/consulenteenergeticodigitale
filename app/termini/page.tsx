import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Condizioni d'uso del sito",
  description:
    "Condizioni di utilizzo del comparatore e calcolatore bolletta, limitazioni di responsabilità, natura informativa dei contenuti.",
};

export default function TerminiPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl flex-1 space-y-8 px-4 py-12 text-sm leading-relaxed text-slate-300">
        <div>
          <h1 className="mb-2 text-2xl font-semibold text-white">Condizioni d&apos;uso — {SITE_NAME}</h1>
          <p className="text-slate-500">
            Testo impostato sul modello dei siti informativi che offrono confronti e guide sul mercato
            energetico: l&apos;accesso implica accettazione integrale delle condizioni.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">1. Oggetto del servizio</h2>
          <p>
            Il sito fornisce gratuitamente (salvo diversa indicazione) contenuti informativi,
            strumenti di calcolo/simulazione bolletta, grafici di mercato e news — incluse opinioni e
            interpretazioni degli autori. I servizi di fornitura energia sono offerti da soggetti
            terzi: {SITE_NAME} non è venditore finale né garantisce i prezzi pubblicati altrove.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">2. Limitazione di responsabilità</h2>
          <p>
            Pur effettuando aggiornamenti periodici, non è possibile garantire che prezzi, offerte o
            testi coincidano sempre con quelli effettivi dei fornitori. Le condizioni certe sono solo
            quelle pubblicate dal venditore sul proprio sito o nelle schede contrattuali. L&apos;utente
            deve verificare prima di sottoscrivere. Nessuna responsabilità per decisioni prese sulla
            base esclusiva dei contenuti presenti qui.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">3. Strumenti digitali e stime</h2>
          <p>
            Calcolatore bolletta, simulatore consumi e confronti PUN/PSV possono basarsi su dati
            dimostrativi o ritardati rispetto al mercato reale. Non costituiscono consulenza
            professionale regolamentata se non diversamente pattuito per iscritto.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">4. Proprietà intellettuale</h2>
          <p>
            Testi, layout, marchi e grafiche sono riservati. È consentita la citazione per finalità
            di cronaca o review con link alla fonte.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">5. Legge applicabile</h2>
          <p>
            Per i consumatori italiani si applica la normativa italiana ed europea in materia di
            servizi della società dell&apos;informazione e consumo.
          </p>
        </section>

        <Link href="/" className="inline-block text-emerald-400 hover:underline">
          Torna alla home
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
