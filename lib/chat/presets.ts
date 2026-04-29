export type ChatPresetId =
  | "troppo_luce"
  | "non_so_spendo"
  | "confronto"
  | "pun_psv"
  | "default";

export const PRESET_CHIPS: { id: ChatPresetId; label: string }[] = [
  { id: "troppo_luce", label: "Pago troppo la luce" },
  { id: "non_so_spendo", label: "Non so quanto spendo" },
  { id: "confronto", label: "Vorrei un confronto tariffe" },
  { id: "pun_psv", label: "Cosa sono PUN e PSV?" },
];

const WA_LEAD =
  "Ciao, vorrei una consulenza energetica gratuita dal Consulente energetico digitale.";

export function getBotReply(id: ChatPresetId): { text: string; waPrefill: string } {
  switch (id) {
    case "troppo_luce":
      return {
        text: "Capito: spesso il costo dipende dalla quota energia (materia prima) e dalla potenza impegnata. Ti conviene confrontare la tua quota €/kWh con il PUN di riferimento e valutare offerte a prezzo bloccato o indicizzato. Ti accompagniamo passo passo in chat WhatsApp con una consulenza gratuita e senza impegno.",
        waPrefill: `${WA_LEAD} Situazione: penso di pagare troppo la luce.`,
      };
    case "non_so_spendo":
      return {
        text: "Per capire quanto spendi davvero ti servono consumo annuo (kWh o Smc) e la quota energia in bolletta. Puoi usare il caricamento bolletta in home o il calcolatore: ti aiutiamo a leggere POD/PDR e le voci principali. Il passo successivo è una consulenza rapida su WhatsApp.",
        waPrefill: `${WA_LEAD} Non ho chiaro quanto sto spendendo, vorrei aiuto a leggere la bolletta.`,
      };
    case "confronto":
      return {
        text: "Il confronto corretto guarda la materia prima (€/kWh o €/Smc), i corrispettivi fissi annuali e le condizioni (durata, tipo di prezzo). Pubblicheremo anche offerte demo nel tempo; per un confronto personalizzato sulla TUA bolletta usa WhatsApp: ti risponde un consulente.",
        waPrefill: `${WA_LEAD} Vorrei un confronto tariffe personalizzato sulla mia bolletta.`,
      };
    case "pun_psv":
      return {
        text: "PUN e PSV sono prezzi di riferimento all’ingrosso per luce e gas in Italia: utili per capire se la quota energia del tuo contratto è sopra o sotto mercato. Nella sezione Market trovi grafici aggiornati (fonte aggregata per la UI). Per tradurre i numeri in risparmio concreto, scrivici su WhatsApp.",
        waPrefill: `${WA_LEAD} Vorrei capire meglio PUN/PSV rispetto alla mia tariffa.`,
      };
    default:
      return {
        text: "Sono il bot del Consulente energetico digitale: ti oriento su bollette, mercato e risparmio. Scegli una domanda rapida qui sotto oppure scrivici su WhatsApp per una consulenza con una persona.",
        waPrefill: WA_LEAD,
      };
  }
}
