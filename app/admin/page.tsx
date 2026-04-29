import Link from "next/link";
import { AdminFilters } from "@/components/admin-filters";
import { AdminLeadsTable } from "@/components/admin-leads-table";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { listLeadsForAdmin } from "@/lib/actions/leads";
import type { TipoUtenza } from "@/lib/types/lead";

export const dynamic = "force-dynamic";

type Search = { provincia?: string; minRisparmio?: string; tipoUtenza?: string };

export default async function AdminPage({ searchParams }: { searchParams: Promise<Search> }) {
  const sp = await searchParams;
  const provincia = sp.provincia ?? "";
  const minRaw = sp.minRisparmio;
  const tipoRaw = sp.tipoUtenza ?? "all";
  const minRisparmio =
    minRaw && minRaw !== "" && !Number.isNaN(Number(minRaw)) ? Number(minRaw) : undefined;
  const tipoUtenza =
    tipoRaw === "all" || !tipoRaw ? "" : (tipoRaw as TipoUtenza);

  let leads: Awaited<ReturnType<typeof listLeadsForAdmin>> = [];
  let error: string | null = null;
  try {
    leads = await listLeadsForAdmin({ provincia, minRisparmio, tipoUtenza });
  } catch (e) {
    error = e instanceof Error ? e.message : "Errore caricamento CRM";
  }

  const qs = new URLSearchParams();
  if (provincia) qs.set("provincia", provincia);
  if (minRaw) qs.set("minRisparmio", minRaw);
  if (tipoRaw && tipoRaw !== "all") qs.set("tipoUtenza", tipoRaw);
  const exportHref = `/api/admin/export?${qs.toString()}`;

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-white">CRM — Consulente energetico digitale</h1>
            <p className="text-sm text-slate-400">Lead, filtri ed export per call center.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              href={exportHref}
              className={cn(buttonVariants({ variant: "outline" }))}
            >
              Export lead (CSV)
            </Link>
            <Link href="/" className={cn(buttonVariants({ variant: "secondary" }))}>
              Torna al sito
            </Link>
          </div>
        </div>

        {error ? (
          <p className="mb-6 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
            {error}
          </p>
        ) : null}

        <AdminFilters
          defaultProvincia={provincia}
          defaultMin={minRaw ?? ""}
          defaultTipo={tipoRaw ?? "all"}
        />
        <AdminLeadsTable leads={leads} />
      </main>
      <SiteFooter />
    </>
  );
}
