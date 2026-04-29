import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | trattamento dati e consensi",
  description:
    "Informativa privacy per calcolatore bolletta, simulatore tariffe e consulenza energetica. Finalità, base giuridica e diritti GDPR.",
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl flex-1 space-y-8 px-4 py-12 text-sm leading-relaxed text-slate-300">
        <div>
          <h1 className="mb-2 text-2xl font-semibold text-white">Privacy Policy — {SITE_NAME}</h1>
          <p className="text-slate-500">
            Versione adattata alle buone pratiche dei portali informativi sul mercato energetico,
            nel rispetto del models descrittivi diffusi su comparatori e guide tariffarie autorizzate.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">1. Titolare e ambito</h2>
          <p>
            Il titolare del trattamento è l&apos;ente indicato nei contatti legali del sito{" "}
            {SITE_NAME}. La presente informativa riguarda la navigazione, i moduli di richiesta
            informazioni, il caricamento bollette per analisi (anche automatizzata), la raccolta lead
            per consulenza commerciale e l&apos;uso di cookie/tecnologie simili.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">2. Dati raccolti</h2>
          <ul className="list-disc space-y-2 pl-5 text-slate-400">
            <li>
              <strong className="text-slate-200">Dati di navigazione</strong>: log tecnici, indirizzo
              IP, timestamp, pagine visitate, device — anche tramite cookie di prima o terza parte.
            </li>
            <li>
              <strong className="text-slate-200">Dati identificativi e di contatto</strong>: nome,
              email, telefono/WhatsApp se forniti volontariamente.
            </li>
            <li>
              <strong className="text-slate-200">Dati contenuti nelle bollette</strong>: consumi,
              POD/PDR, prezzi e potenziali categorie particolari se presenti in documento — trattati
              solo con consenso esplicito ove richiesto.
            </li>
            <li>
              <strong className="text-slate-200">Dati aggregati</strong>: statistiche anonime
              sull&apos;uso del comparatore e degli strumenti (calcolatore bolletta, simulatore
              consumi), analogamente a quanto descritto nei portali di confronto tariffe per finalità
              di misurazione audience.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">3. Finalità e base giuridica</h2>
          <p>
            Erogazione dei servizi richiesti (precontrattuale / contrattuale), riscontro alle richieste,
            analisi della bolletta su richiesta dell&apos;utente, miglioramento degli strumenti
            (calcolo bolletta, confronto PUN/PSV), marketing diretto e — se specificamente consenso —
            contatto da partner per offerte energetiche. I trattamenti basati su consenso possono
            essere revocati in qualsiasi momento senza pregiudicare la liceità precedente.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">4. Cookie e strumenti di terze parti</h2>
          <p>
            Come nei siti di comparazione energia e telefonia, possono essere usati cookie tecnici,
            di misurazione e, se accettati, di profilazione/pubblicità mirata forniti da terze parti.
            Ciascuna piattaforma terza opera come titolare autonomo secondo proprie informative (es.
            reti affiliazione o advertising). È possibile gestire le preferenze dal banner cookie e
            dalle impostazioni del browser.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">5. Conservazione e trasferimenti</h2>
          <p>
            I dati sono conservati per il tempo necessario alle finalità indicate e applicando misure
            tecniche e organizzative adeguate. Eventuali trasferimenti extra-UE avvengono con garanzie
            previste dal GDPR.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">6. Diritti dell&apos;interessato</h2>
          <p>
            Accesso, rettifica, cancellazione, limitazione, portabilità, opposizione e revoca del
            consenso; reclamo al Garante Privacy (www.garanteprivacy.it). Per esercitare i diritti
            usa i contatti nel footer.
          </p>
        </section>

        <p className="text-xs text-slate-500">
          Struttura ispirata alle policy trasparenti dei comparatori informativi sul mercato libero e
          regolamentato; personalizza ragione sociale, sede legale e DPO prima della messa online.
        </p>

        <Link href="/" className="inline-block text-emerald-400 hover:underline">
          Torna alla home
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
