import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AnalyzeResult } from "@/lib/types/lead";
import { Badge } from "@/components/ui/badge";

export function AnalysisSummary({ analysis }: { analysis: AnalyzeResult }) {
  return (
    <Card className="border-emerald-500/30 bg-emerald-500/5">
      <CardHeader className="pb-2">
        <div className="flex flex-wrap items-center gap-2">
          <CardTitle className="text-lg text-emerald-300">Esito simulatore bolletta (demo)</CardTitle>
          <Badge variant="outline" className="border-emerald-500/50 text-emerald-200">
            {analysis.tipo_rileva}
          </Badge>
        </div>
        <p className="text-xs text-slate-400">{analysis.note_mock}</p>
      </CardHeader>
      <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <p className="text-slate-500">Risparmio stimato annuo</p>
          <p className="text-2xl font-semibold text-emerald-400">
            € {analysis.risparmio_stimato_eur.toLocaleString("it-IT")}
          </p>
        </div>
        <div className="space-y-1 text-slate-300">
          {analysis.pod ? (
            <p>
              <span className="text-slate-500">POD:</span> {analysis.pod}
            </p>
          ) : null}
          {analysis.pdr ? (
            <p>
              <span className="text-slate-500">PDR:</span> {analysis.pdr}
            </p>
          ) : null}
          {analysis.consumo_annuo_kwh != null ? (
            <p>
              <span className="text-slate-500">Consumo kWh/anno:</span>{" "}
              {analysis.consumo_annuo_kwh.toLocaleString("it-IT")}
            </p>
          ) : null}
          {analysis.consumo_annuo_smc != null ? (
            <p>
              <span className="text-slate-500">Consumo Smc/anno:</span>{" "}
              {analysis.consumo_annuo_smc.toLocaleString("it-IT")}
            </p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
