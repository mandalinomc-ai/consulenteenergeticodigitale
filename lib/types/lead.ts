export type LeadStatus = "nuovo" | "venduto";

export type TipoUtenza = "domestica" | "business" | "condominio";

export type ConsensiGdpr = {
  privacy_termini: boolean;
  analisi_dati_sensibili_bolletta: boolean;
  cessione_esplicita_terzi: boolean;
};

export type LeadRow = {
  id: string;
  email: string;
  provincia: string;
  tipo_utenza: TipoUtenza;
  url_bolletta: string | null;
  risparmio_stimato: number | null;
  pun_estratto: number | null;
  psv_estratto: number | null;
  status: LeadStatus;
  consensi_gdpr: ConsensiGdpr;
  created_at: string;
};

export type AnalyzeResult = {
  prezzo_materia_prima_kwh?: number;
  prezzo_materia_prima_smc?: number;
  consumo_annuo_kwh?: number;
  consumo_annuo_smc?: number;
  pod?: string;
  pdr?: string;
  tipo_rileva: "luce" | "gas" | "dual";
  pun_riferimento_eur_kwh: number;
  psv_riferimento_eur_smc: number;
  risparmio_stimato_eur: number;
  note_mock: string;
};
