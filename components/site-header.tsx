import Link from "next/link";
import { BarChart3, Home, LineChart, Calculator } from "lucide-react";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { SITE_NAME } from "@/lib/config/site";
import { getBotReply } from "@/lib/chat/presets";

const links = [
  { href: "/", label: "Home", icon: Home },
  { href: "/calcolo-bolletta", label: "Calcolo bolletta", icon: Calculator },
  { href: "/market", label: "PUN, PSV & news", icon: LineChart },
];

export function SiteHeader() {
  const waMsg = getBotReply("confronto").waPrefill;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="flex min-w-0 items-center gap-2 font-semibold tracking-tight">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
            <BarChart3 className="h-4 w-4" aria-hidden />
          </span>
          <span className="truncate text-sm sm:text-base">{SITE_NAME}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/5 hover:text-emerald-400"
            >
              <l.icon className="h-3.5 w-3.5 opacity-70" aria-hidden />
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="shrink-0">
          <WhatsAppCta message={waMsg} className="h-8 text-xs sm:text-sm">
            WhatsApp
          </WhatsAppCta>
        </div>
      </div>
      <nav
        aria-label="Navigazione rapida mobile"
        className="flex gap-2 overflow-x-auto border-t border-white/5 px-4 py-2 md:hidden"
      >
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="shrink-0 rounded-md bg-white/5 px-2.5 py-1 text-xs text-slate-300"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
