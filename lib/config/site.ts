/** Brand e URL pubblici (no segreti). */
export const SITE_NAME = "Consulente energetico digitale";
export const SITE_TAGLINE =
  "Calcolatore bolletta, confronto tariffe luce e gas, PUN e PSV in tempo reale e consulenza su WhatsApp.";

/** Dominio canonico — imposta `NEXT_PUBLIC_SITE_URL` su Vercel (es. https://tuodominio.it). */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://consulenteenergeticodigitale.vercel.app";

/** Numero WhatsApp in formato E.164 senza + (es. 393xxxxxxxx). */
export function getWhatsAppDigits(): string {
  return process.env.NEXT_PUBLIC_WHATSAPP_E164?.replace(/\D/g, "") ?? "";
}

export function getWhatsAppLink(prefilledMessage?: string): string {
  const digits = getWhatsAppDigits();
  if (!digits) return "#whatsapp-non-configurato";
  const base = `https://wa.me/${digits}`;
  if (!prefilledMessage?.trim()) return base;
  return `${base}?text=${encodeURIComponent(prefilledMessage.trim())}`;
}
