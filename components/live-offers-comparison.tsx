"use client";

import { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AnalyzeResult } from "@/lib/types/lead";

type OfferRow = {
  provider: string;
  offer: string;
  totalAnnual: number | null;
  mpFixedYear: number | null;
  mpVarKwh: number | null;
  estimatedAnnualCost: number | null;
  estimatedSavingVsCurrent: number | null;
  sourceUrl: string;
};

type OffersPayload = {
  nowIso: string;
  provincia: string;
  punCurrent: number;
  psvCurrent: number;
  sourceLabel: string;
  sourceUrl: string;
  fallbackUsed: boolean;
  offers: OfferRow[];
};

function fmtEuro(v: number | null | undefined): string {
  if (typeof v !== "number") return "-";
  return `EUR ${v.toLocaleString("it-IT", { maximumFractionDigits: 2 })}`;
}

function fmtUnit(v: number | null | undefined, suffix: string): string {
  if (typeof v !== "number") return "-";
  return `${v.toLocaleString("it-IT", { maximumFractionDigits: 4 })} ${suffix}`;
}

export function LiveOffersComparison({ analysis }: { analysis: AnalyzeResult }) {
  const [data, setData] = useState<OffersPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (analysis.consumo_annuo_kwh != null) params.set("consumoKwh", String(analysis.consumo_annuo_kwh));
    if (analysis.prezzo_materia_prima_kwh != null) params.set("priceKwh", String(analysis.prezzo_materia_prima_kwh));
    params.set("provincia", "Italia");
    return params.toString();
  }, [analysis.consumo_annuo_kwh, analysis.prezzo_materia_prima_kwh]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/market/offers?${query}`);
        const json = (await res.json()) as OffersPayload | { error?: string };
        if (!res.ok || "error" in json) {
          throw new Error((json as { error?: string }).error ?? "Impossibile caricare le offerte");
        }
        if (!cancelled) setData(json as OffersPayload);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Errore imprevisto");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <Card className="border-white/10 bg-slate-900/40">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle className="text-lg text-white">Confronto offerte live (best-effort)</CardTitle>
          <Badge variant="outline" className="border-emerald-500/40 text-emerald-300">
            {loading ? "Aggiornamento..." : "Aggiornato"}
          </Badge>
        </div>
        <CardDescription className="text-slate-400">
          Confronto dinamico rispetto al tuo prezzo estratto e ai riferimenti PUN/PSV.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-2 text-sm text-slate-300 sm:grid-cols-3">
          <p>
            PUN attuale:{" "}
            <span className="font-semibold text-emerald-300">{analysis.pun_riferimento_eur_kwh}</span>{" "}
            EUR/kWh
          </p>
          <p>
            PSV attuale:{" "}
            <span className="font-semibold text-emerald-300">{analysis.psv_riferimento_eur_smc}</span>{" "}
            EUR/Smc
          </p>
          <p>
            Prezzo bolletta rilevato:{" "}
            <span className="font-semibold text-amber-300">
              {analysis.prezzo_materia_prima_kwh ?? analysis.prezzo_materia_prima_smc ?? "-"}
            </span>
          </p>
        </div>

        {error ? (
          <p className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm text-amber-300">
            {error}
          </p>
        ) : null}

        <Table>
          <TableHeader>
            <TableRow className="border-white/10">
              <TableHead>Operatore</TableHead>
              <TableHead>Offerta</TableHead>
              <TableHead>MP var.</TableHead>
              <TableHead>MP fissa</TableHead>
              <TableHead>Stima annua</TableHead>
              <TableHead>Risparmio vs tua bolletta</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {(data?.offers ?? []).slice(0, 10).map((o) => (
              <TableRow key={`${o.provider}-${o.offer}`} className="border-white/10">
                <TableCell>{o.provider}</TableCell>
                <TableCell className="max-w-[18rem] truncate">{o.offer}</TableCell>
                <TableCell>{fmtUnit(o.mpVarKwh, "EUR/kWh")}</TableCell>
                <TableCell>{fmtUnit(o.mpFixedYear, "EUR/anno")}</TableCell>
                <TableCell>{fmtEuro(o.estimatedAnnualCost ?? o.totalAnnual)}</TableCell>
                <TableCell
                  className={
                    typeof o.estimatedSavingVsCurrent === "number" && o.estimatedSavingVsCurrent > 0
                      ? "text-emerald-300"
                      : "text-slate-300"
                  }
                >
                  {fmtEuro(o.estimatedSavingVsCurrent)}
                </TableCell>
              </TableRow>
            ))}
            {!loading && (data?.offers?.length ?? 0) === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-slate-500">
                  Nessuna offerta disponibile al momento.
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>

        {data ? (
          <p className="text-xs text-slate-500">
            Fonte:{" "}
            <a href={data.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">
              {data.sourceLabel}
            </a>
            . Snapshot: {new Date(data.nowIso).toLocaleString("it-IT")}.{" "}
            {data.fallbackUsed
              ? "Parsing live non disponibile: usato fallback dati di riferimento."
              : "Dati live estratti in tempo reale dalla sorgente."}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}
