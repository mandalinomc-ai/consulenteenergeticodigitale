import { NextRequest, NextResponse } from "next/server";
import { exportLeadsCsv } from "@/lib/actions/export-leads";
import type { TipoUtenza } from "@/lib/types/lead";

export async function GET(req: NextRequest) {
  const secret = process.env.ADMIN_ACCESS_TOKEN;
  if (secret && req.cookies.get("ez_admin")?.value !== secret) {
    return new NextResponse("Non autorizzato", { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const provincia = searchParams.get("provincia") ?? "";
  const minRaw = searchParams.get("minRisparmio");
  const tipoRaw = searchParams.get("tipoUtenza") ?? "all";
  const minRisparmio =
    minRaw && minRaw !== "" && !Number.isNaN(Number(minRaw)) ? Number(minRaw) : undefined;
  const tipoUtenza =
    tipoRaw === "all" || !tipoRaw ? "" : (tipoRaw as TipoUtenza);

  try {
    const csv = await exportLeadsCsv({ provincia, minRisparmio, tipoUtenza });
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="leads-export.csv"',
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Errore export";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
