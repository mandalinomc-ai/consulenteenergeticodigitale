import type { AnalyzeResult } from "@/lib/types/lead";
import { PUN_RIFERIMENTO_EUR_KWH, PSV_RIFERIMENTO_EUR_SMC } from "@/lib/constants/market";

function hashSeed(input: string): number {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h << 5) - h + input.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

/** Simula estrazione da Vision/OCR su nome file + dimensione. */
export function mockExtractFromBill(seed: string, bytes: number): AnalyzeResult {
  const h = hashSeed(seed + String(bytes));
  const tipo: AnalyzeResult["tipo_rileva"] =
    h % 3 === 0 ? "luce" : h % 3 === 1 ? "gas" : "dual";

  const consumo_annuo_kwh = 2200 + (h % 1800);
  const consumo_annuo_smc = 800 + (h % 600);
  const prezzo_kwh_utente = 0.14 + (h % 100) / 1000;
  const prezzo_smc_utente = 0.52 + (h % 80) / 1000;

  let risparmio_stimato_eur = 0;
  if (tipo === "luce" || tipo === "dual") {
    const delta = Math.max(0, prezzo_kwh_utente - PUN_RIFERIMENTO_EUR_KWH);
    risparmio_stimato_eur += delta * consumo_annuo_kwh;
  }
  if (tipo === "gas" || tipo === "dual") {
    const deltaG = Math.max(0, prezzo_smc_utente - PSV_RIFERIMENTO_EUR_SMC);
    risparmio_stimato_eur += deltaG * consumo_annuo_smc;
  }

  return {
    prezzo_materia_prima_kwh: tipo === "gas" ? undefined : prezzo_kwh_utente,
    prezzo_materia_prima_smc: tipo === "luce" ? undefined : prezzo_smc_utente,
    consumo_annuo_kwh: tipo === "gas" ? undefined : consumo_annuo_kwh,
    consumo_annuo_smc: tipo === "luce" ? undefined : consumo_annuo_smc,
    pod: tipo !== "gas" ? `IT${String(h).padStart(7, "0")}E` : undefined,
    pdr: tipo !== "luce" ? `${String(h).slice(0, 8)}` : undefined,
    tipo_rileva: tipo,
    pun_riferimento_eur_kwh: PUN_RIFERIMENTO_EUR_KWH,
    psv_riferimento_eur_smc: PSV_RIFERIMENTO_EUR_SMC,
    risparmio_stimato_eur: Math.round(risparmio_stimato_eur * 100) / 100,
    note_mock:
      "Estrazione simulata (vision/OCR da attivare in produzione) — Consulente energetico digitale.",
  };
}
