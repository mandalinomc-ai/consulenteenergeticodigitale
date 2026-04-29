"use server";

import { createServiceClient } from "@/lib/supabase/service";
import { assertAdminSession } from "@/lib/actions/admin-guard";
import type { ConsensiGdpr, LeadRow, TipoUtenza } from "@/lib/types/lead";

function assertConsensi(c: ConsensiGdpr) {
  if (!c.privacy_termini || !c.analisi_dati_sensibili_bolletta || !c.cessione_esplicita_terzi) {
    throw new Error("Tutti i consensi GDPR sono obbligatori.");
  }
}

export async function insertLead(input: {
  email: string;
  provincia: string;
  tipo_utenza: TipoUtenza;
  url_bolletta: string | null;
  risparmio_stimato: number | null;
  pun_estratto: number | null;
  psv_estratto: number | null;
  consensi_gdpr: ConsensiGdpr;
}): Promise<{ id: string }> {
  assertConsensi(input.consensi_gdpr);
  const supabase = createServiceClient();
  const { data, error } = await supabase
    .from("leads")
    .insert({
      email: input.email.trim().toLowerCase(),
      provincia: input.provincia.trim(),
      tipo_utenza: input.tipo_utenza,
      url_bolletta: input.url_bolletta,
      risparmio_stimato: input.risparmio_stimato,
      pun_estratto: input.pun_estratto,
      psv_estratto: input.psv_estratto,
      status: "nuovo",
      consensi_gdpr: input.consensi_gdpr,
    })
    .select("id")
    .single();

  if (error) throw new Error(error.message);
  return { id: data.id as string };
}

export async function uploadBillFile(formData: FormData): Promise<{ path: string }> {
  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    throw new Error("File non valido.");
  }
  const allowed = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
  if (!allowed.includes(file.type)) {
    throw new Error("Formato non consentito (PDF/JPG/PNG/WebP).");
  }
  if (file.size > 5 * 1024 * 1024) {
    throw new Error("File troppo grande (max 5MB).");
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "bin";
  const path = `incoming/${crypto.randomUUID()}.${ext}`;

  const supabase = createServiceClient();
  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await supabase.storage.from("bollette").upload(path, buffer, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);
  return { path };
}

export async function listLeadsForAdmin(filters: {
  provincia?: string;
  minRisparmio?: number;
  tipoUtenza?: TipoUtenza | "";
}): Promise<LeadRow[]> {
  await assertAdminSession();
  const supabase = createServiceClient();
  let q = supabase.from("leads").select("*").order("created_at", { ascending: false });

  if (filters.provincia?.trim()) {
    q = q.ilike("provincia", `%${filters.provincia.trim()}%`);
  }
  if (typeof filters.minRisparmio === "number" && !Number.isNaN(filters.minRisparmio)) {
    q = q.gte("risparmio_stimato", filters.minRisparmio);
  }
  if (filters.tipoUtenza) {
    q = q.eq("tipo_utenza", filters.tipoUtenza);
  }

  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as LeadRow[];
}

export async function getSignedBillUrl(path: string): Promise<string | null> {
  await assertAdminSession();
  if (!path) return null;
  const supabase = createServiceClient();
  const { data, error } = await supabase.storage.from("bollette").createSignedUrl(path, 120);
  if (error) return null;
  return data.signedUrl;
}
