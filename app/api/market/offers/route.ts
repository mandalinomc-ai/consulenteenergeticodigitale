import { NextResponse } from "next/server";
import { getLiveOffersComparison } from "@/lib/market/live-offers";

export const runtime = "nodejs";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const provincia = url.searchParams.get("provincia") ?? "Italia";
    const consumoAnnualeKwh = Number(url.searchParams.get("consumoKwh") ?? "");
    const currentUserPriceKwh = Number(url.searchParams.get("priceKwh") ?? "");

    const payload = await getLiveOffersComparison({
      provincia,
      consumoAnnualeKwh: Number.isFinite(consumoAnnualeKwh) ? consumoAnnualeKwh : undefined,
      currentUserPriceKwh: Number.isFinite(currentUserPriceKwh) ? currentUserPriceKwh : undefined,
    });

    return NextResponse.json(payload);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Errore caricamento offerte live";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
