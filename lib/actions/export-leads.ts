"use server";

import { listLeadsForAdmin } from "@/lib/actions/leads";
import type { TipoUtenza } from "@/lib/types/lead";

function escapeCsv(v: string) {
  if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`;
  return v;
}

export async function exportLeadsCsv(filters: {
  provincia?: string;
  minRisparmio?: number;
  tipoUtenza?: TipoUtenza | "";
}): Promise<string> {
  const rows = await listLeadsForAdmin(filters);
  const header = [
    "id",
    "email",
    "provincia",
    "tipo_utenza",
    "risparmio_stimato",
    "pun_estratto",
    "psv_estratto",
    "status",
    "url_bolletta",
    "created_at",
  ];
  const lines = [header.join(",")];
  for (const r of rows) {
    lines.push(
      [
        r.id,
        r.email,
        r.provincia,
        r.tipo_utenza,
        r.risparmio_stimato ?? "",
        r.pun_estratto ?? "",
        r.psv_estratto ?? "",
        r.status,
        r.url_bolletta ?? "",
        r.created_at,
      ]
        .map((c) => escapeCsv(String(c)))
        .join(","),
    );
  }
  return lines.join("\n");
}
