import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description:
    "Informativa sui cookie per calcolatore bolletta e servizi di confronto tariffe: finalità statistiche, tecnici e pubblicitari.",
};

export default function CookiePage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl flex-1 space-y-8 px-4 py-12 text-sm leading-relaxed text-slate-300">
        <div>
          <h1 className="mb-2 text-2xl font-semibold text-white">Cookie Policy — {SITE_NAME}</h1>
          <p className="text-slate-500">
            I cookie sono piccoli file di testo salvati sul dispositivo. Questa policy descrive le
            tipologie usate in analogia ai portali di comparazione che misurano traffico e campagne.
          </p>
        </div>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">1. Cookie tecnici</h2>
          <p>
            Necessari al funzionamento del sito (sessione, sicurezza, preferenze cookie, eventuale
            area riservata CRM). Non richiedono consenso quando strettamente necessari.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">2. Cookie di misurazione (analytics)</h2>
          <p>
            Possono essere impiegati per statistiche aggregate (visitatori, pagine viste, tempo di
            permanenza), anche tramite fornitori terzi. In tal caso i dati sono tipicamente
            pseudonimizzati e utilizzati per migliorare contenuti e navigazione.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">3. Cookie pubblicitari e di affiliazione</h2>
          <p>
            Analogamente ai comparatori di tariffe, partner commerciali o reti di affiliazione (es.
            programmi che tracciano il traffico verso offerte esterne) possono installare cookie per
            attribuire conversioni o mostrare annunci contestuali. L&apos;utente può negare il consenso
            dal banner o limitare il tracciamento dalle impostazioni del browser.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">4. Come disabilitare i cookie</h2>
          <p>
            Tutti i browser principali consentono di bloccare o cancellare i cookie. La disattivazione
            totale può compromettere alcune funzioni (es. login o salvataggio preferenze).
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-lg font-medium text-white">5. Aggiornamenti</h2>
          <p>
            La policy può essere modificata quando cambiano fornitori o normative. Versione corrente
            pubblicata su questa pagina.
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
