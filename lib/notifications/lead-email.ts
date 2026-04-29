type LeadEmailInput = {
  id: string;
  email: string;
  provincia: string;
  tipoUtenza: string;
  risparmioStimato: number | null;
  punEstratto: number | null;
  psvEstratto: number | null;
  urlBolletta: string | null;
};

function isConfigured(value?: string) {
  return Boolean(value && !value.includes("...") && !value.includes("xxxx"));
}

export async function sendLeadNotificationEmail(input: LeadEmailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFICATION_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL ?? "onboarding@resend.dev";

  if (!isConfigured(apiKey) || !isConfigured(to)) return;

  const subject = `Nuovo lead energia - ${input.email}`;
  const html = `
    <h2>Nuovo lead ricevuto</h2>
    <ul>
      <li><strong>ID:</strong> ${input.id}</li>
      <li><strong>Email:</strong> ${input.email}</li>
      <li><strong>Provincia:</strong> ${input.provincia}</li>
      <li><strong>Tipo utenza:</strong> ${input.tipoUtenza}</li>
      <li><strong>Risparmio stimato:</strong> ${input.risparmioStimato ?? "-"}</li>
      <li><strong>PUN estratto:</strong> ${input.punEstratto ?? "-"}</li>
      <li><strong>PSV estratto:</strong> ${input.psvEstratto ?? "-"}</li>
      <li><strong>Path bolletta:</strong> ${input.urlBolletta ?? "-"}</li>
    </ul>
  `;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [to], subject, html }),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Invio email fallito: ${res.status} ${body}`);
  }
}
