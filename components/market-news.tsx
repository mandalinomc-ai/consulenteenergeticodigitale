import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const news = [
  {
    title: "Brent in assestamento: attesa dati scorte USA",
    tag: "Petrolio",
    time: "18 min",
    excerpt:
      "Il mercato liquida il carry delle quotazioni Brent/WTI; focus sul weekly inventory e sulla domanda raffinata estiva.",
  },
  {
    title: "TTF e PSV: spread hub in contrazione",
    tag: "Gas",
    time: "42 min",
    excerpt:
      "Le forniture LNG e i livelli di stoccaggio UE pesano sul forward curve; monitoraggio disservizi rete.",
  },
  {
    title: "Power: domanda industriale e fotovoltaico distribuito",
    tag: "Energia elettrica",
    time: "1h",
    excerpt:
      "La curva di carico è influenzata da temperatura e produzione rinnovabile; attenzione alle ore di punta.",
  },
  {
    title: "Politica energetica UE: revisione target efficienza",
    tag: "Policy",
    time: "3h",
    excerpt:
      "Le consultazioni su direttive efficienza possono incidere su incentivi e contratti corporate PPA.",
  },
];

type Props = { feedUpdated?: string };

export function MarketNews({ feedUpdated }: Props) {
  return (
    <section className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-slate-100">News mercato in tempo reale (demo)</h2>
            <Badge className="bg-amber-500/20 text-amber-200 hover:bg-amber-500/25">Ticker simulato</Badge>
          </div>
          <p className="text-sm text-slate-400">
            Feed dimostrativo su petrolio, gas ed elettricità — integra feed Reuters/Il Sole 24 Ore / GME
            in produzione per aggiornamenti continui.
          </p>
        </div>
        {feedUpdated ? (
          <p className="text-xs text-slate-500">
            Aggiornamento pagina: <span className="text-slate-400">{feedUpdated}</span>
          </p>
        ) : null}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {news.map((n) => (
          <Card key={n.title} className="border-white/10 bg-slate-900/50">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="secondary" className="bg-emerald-500/15 text-emerald-200">
                  {n.tag}
                </Badge>
                <CardDescription>{n.time} fa</CardDescription>
              </div>
              <CardTitle className="text-base leading-snug text-slate-100">{n.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-slate-400">{n.excerpt}</CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
