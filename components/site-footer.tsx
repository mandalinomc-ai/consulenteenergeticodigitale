import Link from "next/link";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { SITE_NAME } from "@/lib/config/site";
import { getBotReply } from "@/lib/chat/presets";

export function SiteFooter() {
  const waMsg = getBotReply("default").waPrefill;

  return (
    <footer className="mt-auto border-t border-white/10 bg-slate-950 py-12 text-sm text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-medium text-slate-200">{SITE_NAME}</p>
          <p className="mt-3 leading-relaxed">
            Strumenti gratuiti per leggere la bolletta:{" "}
            <strong className="text-slate-300">calcolatore bolletta</strong>,{" "}
            <strong className="text-slate-300">simulatore consumi</strong>, confronto con PUN e PSV,
            news di mercato e assistenza su WhatsApp per una consulenza energetica mirata.
          </p>
          <div className="mt-4">
            <WhatsAppCta message={waMsg}>Consulenza energetica WhatsApp</WhatsAppCta>
          </div>
        </div>
        <div>
          <p className="font-medium text-slate-200">Strumenti</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/calcolo-bolletta" className="hover:text-emerald-400">
                Calcolo bolletta luce e gas
              </Link>
            </li>
            <li>
              <Link href="/" className="hover:text-emerald-400">
                Carica bolletta (analisi demo)
              </Link>
            </li>
            <li>
              <Link href="/market" className="hover:text-emerald-400">
                PUN, PSV e news mercato
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-slate-200">Informative</p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link href="/privacy" className="hover:text-emerald-400">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/termini" className="hover:text-emerald-400">
                Condizioni d&apos;uso
              </Link>
            </li>
            <li>
              <Link href="/cookie" className="hover:text-emerald-400">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-xs text-slate-500">
        Le informazioni hanno finalità educative e comparative. PUN/PSV e stime di risparmio sono
        dimostrative e non sostituiscono offerte contrattuali dei fornitori. Per tariffe ufficiali
        verifica sempre le schede sintetiche sul sito del venditore e il mercato tutelato/tutele
        graduali secondo normativa ARERA.
      </p>
    </footer>
  );
}
