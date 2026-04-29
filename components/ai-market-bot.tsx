"use client";

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { getBotReply } from "@/lib/chat/presets";

function buildForecast(scenario: "bull" | "base" | "bear") {
  const bias = scenario === "bull" ? 1.04 : scenario === "bear" ? 0.96 : 1;
  return Array.from({ length: 10 }).map((_, i) => ({
    mese: `M+${i + 1}`,
    indice: Number((100 * bias + Math.sin(i / 2) * 2 + Math.cos(i * 1.3) * 0.4).toFixed(2)),
  }));
}

function ForecastChart({ data, gradId }: { data: { mese: string; indice: number }[]; gradId: string }) {
  return (
    <div className="h-64 min-h-[200px] min-w-0 w-full">
      <ResponsiveContainer width="100%" height="100%" minWidth={0}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="mese" stroke="#94a3b8" fontSize={11} />
          <YAxis stroke="#94a3b8" fontSize={11} domain={["auto", "auto"]} />
          <Tooltip
            contentStyle={{ background: "#0f172a", border: "1px solid #1e293b" }}
            formatter={(v) => [`${v ?? ""}`, "Indice stress prezzi (mock)"]}
          />
          <Area
            type="monotone"
            dataKey="indice"
            stroke="#10b981"
            fillOpacity={1}
            fill={`url(#${gradId})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AiMarketBot() {
  const scenarios = useMemo(
    () => ({
      bull: buildForecast("bull"),
      base: buildForecast("base"),
      bear: buildForecast("bear"),
    }),
    [],
  );

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-100">AI Market Bot</h2>
        <p className="text-sm text-slate-400">
          Sintesi predittiva dimostrativa basata su trend macro (non è consulenza finanziaria).
        </p>
      </div>
      <Card className="border-white/10 bg-slate-900/60">
        <CardHeader>
          <CardTitle className="text-lg text-emerald-300">Prospetto predittivo</CardTitle>
          <CardDescription>
            Scenario Bull (esempio): rialzo prezzi per tensioni lungo corridoi marittimi sensibili
            (es. Hormuz) con premio di rischio su gas e power. Usa queste slide in formazione call
            center per spiegare volatilità e copertura.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="bull">
            <TabsList className="grid w-full grid-cols-3 bg-slate-950/80">
              <TabsTrigger value="bull">Bull</TabsTrigger>
              <TabsTrigger value="base">Base</TabsTrigger>
              <TabsTrigger value="bear">Bear</TabsTrigger>
            </TabsList>
            <TabsContent value="bull" className="mt-4">
              <ForecastChart data={scenarios.bull} gradId="ai-bull" />
            </TabsContent>
            <TabsContent value="base" className="mt-4">
              <ForecastChart data={scenarios.base} gradId="ai-base" />
            </TabsContent>
            <TabsContent value="bear" className="mt-4">
              <ForecastChart data={scenarios.bear} gradId="ai-bear" />
            </TabsContent>
          </Tabs>
          <p className="mt-3 text-xs text-amber-400">
            Avviso: curva futura generata per demo UI — non utilizzare per decisioni di trading.
          </p>
          <div className="mt-4 flex justify-center border-t border-white/10 pt-4">
            <WhatsAppCta message={getBotReply("pun_psv").waPrefill}>
              Chiedi la lettura al consulente WhatsApp
            </WhatsAppCta>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
