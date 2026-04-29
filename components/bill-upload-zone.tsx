"use client";

import { useCallback, useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AnalyzeResult } from "@/lib/types/lead";

type Props = {
  onFileSelected: (file: File) => void;
  onAnalyzed: (result: AnalyzeResult) => void;
  disabled?: boolean;
};

export function BillUploadZone({ onFileSelected, onAnalyzed, disabled }: Props) {
  const [drag, setDrag] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const runAnalyze = useCallback(
    async (file: File) => {
      setError(null);
      setLoading(true);
      try {
        onFileSelected(file);
        const fd = new FormData();
        fd.set("file", file);
        const res = await fetch("/api/analyze", { method: "POST", body: fd });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error ?? "Analisi non riuscita");
        onAnalyzed(json.analysis as AnalyzeResult);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Errore sconosciuto");
      } finally {
        setLoading(false);
      }
    },
    [onAnalyzed, onFileSelected],
  );

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDrag(false);
      if (disabled || loading) return;
      const f = e.dataTransfer.files?.[0];
      if (f) void runAnalyze(f);
    },
    [disabled, loading, runAnalyze],
  );

  const onFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (f) void runAnalyze(f);
      e.target.value = "";
    },
    [runAnalyze],
  );

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
      className={`relative rounded-2xl border-2 border-dashed p-10 text-center transition-colors ${
        drag ? "border-emerald-400 bg-emerald-500/10" : "border-white/15 bg-slate-900/50"
      } ${disabled ? "opacity-60" : ""}`}
    >
      <input
        type="file"
        accept=".pdf,image/jpeg,image/png,image/webp"
        className="absolute inset-0 cursor-pointer opacity-0"
        onChange={onFile}
        disabled={disabled || loading}
        aria-label="Carica bolletta"
      />
      <div className="pointer-events-none flex flex-col items-center gap-3">
        {loading ? (
          <Loader2 className="h-10 w-10 animate-spin text-emerald-400" aria-hidden />
        ) : (
          <Upload className="h-10 w-10 text-emerald-400/90" aria-hidden />
        )}
        <p className="text-lg font-medium text-slate-100">Trascina la bolletta qui</p>
        <p className="max-w-md text-sm text-slate-400">
          PDF o immagine (max consigliato 5MB). Estrazione dati simulata per demo.
        </p>
        <Button type="button" variant="secondary" className="pointer-events-none mt-2">
          oppure clicca per selezionare
        </Button>
      </div>
      {error ? (
        <p className="mt-4 text-sm text-amber-400" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
