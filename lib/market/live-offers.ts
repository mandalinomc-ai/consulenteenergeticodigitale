import { PUN_RIFERIMENTO_EUR_KWH, PSV_RIFERIMENTO_EUR_SMC } from "@/lib/constants/market";

type RawOffer = {
  provider: string;
  name: string;
  totalAnnual?: number;
  mpFixedYear?: number;
  mpVarKwh?: number;
  sourceUrl: string;
};

export type LiveOfferComparison = {
  provider: string;
  offer: string;
  totalAnnual: number | null;
  mpFixedYear: number | null;
  mpVarKwh: number | null;
  estimatedAnnualCost: number | null;
  estimatedSavingVsCurrent: number | null;
  sourceUrl: string;
};

export type OffersPayload = {
  nowIso: string;
  provincia: string;
  punCurrent: number;
  psvCurrent: number;
  sourceLabel: string;
  sourceUrl: string;
  fallbackUsed: boolean;
  offers: LiveOfferComparison[];
};

const SOURCE_URL = "https://www.lucegasinternet.it/confronto-offerte-luce.php#confronto-luce";

const fallbackOffers: RawOffer[] = [
  { provider: "Octopus Energy", name: "Octopus Energy Fissa 12M", totalAnnual: 706, mpFixedYear: 72, mpVarKwh: 0.1232, sourceUrl: SOURCE_URL },
  { provider: "Alperia", name: "Alperia Direct Energy", totalAnnual: 708, mpFixedYear: 109, mpVarKwh: 0.1099, sourceUrl: SOURCE_URL },
  { provider: "E.ON", name: "Eon Luceclick", totalAnnual: 744, mpFixedYear: 109, mpVarKwh: 0.1223, sourceUrl: SOURCE_URL },
  { provider: "A2A", name: "A2a Click", totalAnnual: 772, mpFixedYear: 102, mpVarKwh: 0.134, sourceUrl: SOURCE_URL },
];

function parseEuro(raw?: string): number | null {
  if (!raw) return null;
  const normalized = raw.replace(/\./g, "").replace(",", ".").replace(/[^0-9.]/g, "");
  const n = Number(normalized);
  return Number.isFinite(n) ? n : null;
}

function estimateAnnualCost(consumoAnnualeKwh?: number, mpVarKwh?: number | null, mpFixedYear?: number | null): number | null {
  if (typeof consumoAnnualeKwh !== "number" || !Number.isFinite(consumoAnnualeKwh)) return null;
  if (typeof mpVarKwh !== "number" || !Number.isFinite(mpVarKwh)) return null;
  const fixed = typeof mpFixedYear === "number" && Number.isFinite(mpFixedYear) ? mpFixedYear : 0;
  return Math.round((consumoAnnualeKwh * mpVarKwh + fixed) * 100) / 100;
}

async function fetchHtmlWithTimeout(url: string, timeoutMs = 7000): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      cache: "no-store",
      signal: controller.signal,
      headers: { "user-agent": "consulenteenergeticodigitale/1.0" },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function parseOffersFromHtml(html: string): RawOffer[] {
  const compact = html.replace(/\s+/g, " ");
  const rows = compact.match(/Totale annuo:\s*\*\*[^*]+\*\*[\s\S]*?(?=Totale annuo:\s*\*\*|$)/gi) ?? [];

  const parsed: RawOffer[] = [];
  for (const row of rows) {
    const totalAnnual = parseEuro(row.match(/Totale annuo:\s*\*\*([^*]+)\*\*/i)?.[1]);
    const mpFixedYear = parseEuro(row.match(/MP\s*fisso:\s*([0-9.,]+)\s*(?:\u20ac|EUR)\/anno/i)?.[1]);
    const mpVarKwh = parseEuro(row.match(/MP\s*var\.:\s*([0-9.,]+)\s*(?:\u20ac|EUR)\/kWh/i)?.[1]);
    const nameChunk = row.split("Totale annuo:")[0]?.trim() ?? "";
    const name = nameChunk.replace(/\[[^\]]*\]\([^)]*\)/g, "").replace(/[*_`]/g, "").trim();
    const provider = name.split(" ").slice(0, 2).join(" ").trim() || "Operatore";

    if (!name || totalAnnual == null) continue;
    parsed.push({
      provider,
      name,
      totalAnnual,
      mpFixedYear: mpFixedYear ?? undefined,
      mpVarKwh: mpVarKwh ?? undefined,
      sourceUrl: SOURCE_URL,
    });
  }

  return parsed.slice(0, 12);
}

export async function getLiveOffersComparison(input: {
  provincia?: string;
  consumoAnnualeKwh?: number;
  currentUserPriceKwh?: number;
}): Promise<OffersPayload> {
  const { provincia = "Italia", consumoAnnualeKwh, currentUserPriceKwh } = input;

  let parsed: RawOffer[] = [];
  let fallbackUsed = false;
  try {
    const html = await fetchHtmlWithTimeout(SOURCE_URL);
    parsed = parseOffersFromHtml(html);
  } catch {
    parsed = [];
  }
  if (parsed.length === 0) {
    parsed = fallbackOffers;
    fallbackUsed = true;
  }

  const currentBaseline =
    typeof consumoAnnualeKwh === "number" && typeof currentUserPriceKwh === "number"
      ? consumoAnnualeKwh * currentUserPriceKwh
      : null;

  const offers: LiveOfferComparison[] = parsed
    .map((o) => {
      const estimated = estimateAnnualCost(consumoAnnualeKwh, o.mpVarKwh ?? null, o.mpFixedYear ?? null);
      const saving = currentBaseline != null && estimated != null ? Math.round((currentBaseline - estimated) * 100) / 100 : null;

      return {
        provider: o.provider,
        offer: o.name,
        totalAnnual: o.totalAnnual ?? null,
        mpFixedYear: o.mpFixedYear ?? null,
        mpVarKwh: o.mpVarKwh ?? null,
        estimatedAnnualCost: estimated,
        estimatedSavingVsCurrent: saving,
        sourceUrl: o.sourceUrl,
      };
    })
    .sort((a, b) => (a.estimatedAnnualCost ?? Number.POSITIVE_INFINITY) - (b.estimatedAnnualCost ?? Number.POSITIVE_INFINITY));

  return {
    nowIso: new Date().toISOString(),
    provincia,
    punCurrent: PUN_RIFERIMENTO_EUR_KWH,
    psvCurrent: PSV_RIFERIMENTO_EUR_SMC,
    sourceLabel: "LuceGasInternet (tabella offerte luce)",
    sourceUrl: SOURCE_URL,
    fallbackUsed,
    offers,
  };
}


