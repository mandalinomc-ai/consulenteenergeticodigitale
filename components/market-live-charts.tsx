"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PUN_RIFERIMENTO_EUR_KWH, PSV_RIFERIMENTO_EUR_SMC } from "@/lib/constants/market";

function buildSeries(days: number, base: number, volatility: number) {
  const out: { day: string; pun?: number; psv?: number }[] = [];
  let v = base;
  for (let i = 0; i < days; i += 1) {
    const d = new Date();
    d.setDate(d.getDate() - (days - 1 - i));
    v += (Math.sin(i / 3) * volatility) / 100 + (Math.random() - 0.5) * 0.002;
    out.push({
      day: d.toLocaleDateString("it-IT", { day: "2-digit", month: "short" }),
      pun: Number((v * (base / PUN_RIFERIMENTO_EUR_KWH) * 0.02 + base * 0.98).toFixed(4)),
      psv: Number(
        (
          PSV_RIFERIMENTO_EUR_SMC +
          Math.sin(i / 2) * 0.02 +
          (Math.random() - 0.5) * 0.015
        ).toFixed(4),
      ),
    });
  }
  return out;
}

const data = buildSeries(14, PUN_RIFERIMENTO_EUR_KWH, 1.2);

type Props = { sessionStamp?: string };

export function MarketLiveCharts({ sessionStamp }: Props) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold tracking-tight text-slate-100">
              PUN e PSV — dashboard live (demo)
            </h2>
            <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-[0.65rem] font-medium uppercase tracking-wide text-emerald-300">
              Live
            </span>
          </div>
          <p className="text-sm text-slate-400">
            Andamento simulato per la UI (collega API GME / provider reali in produzione).
            Riferimento educativo: PUN{" "}
            <span className="font-mono text-emerald-400">{PUN_RIFERIMENTO_EUR_KWH}</span> €/kWh, PSV{" "}
            <span className="font-mono text-emerald-400">{PSV_RIFERIMENTO_EUR_SMC}</span> €/Smc.
          </p>
        </div>
        {sessionStamp ? (
          <p className="text-xs text-slate-500">
            Snapshot grafici: <span className="text-slate-400">{sessionStamp}</span>
          </p>
        ) : null}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-white/10 bg-slate-900/60">
          <CardHeader>
            <CardTitle className="text-emerald-400">PUN — Luce</CardTitle>
            <CardDescription>Prezzo all&apos;ingrosso energia elettrica (demo)</CardDescription>
          </CardHeader>
          <CardContent className="h-72 min-h-[220px] min-w-0 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="punFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={["auto", "auto"]} />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "1px solid #1e293b" }}
                  labelStyle={{ color: "#e2e8f0" }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="pun"
                  name="PUN €/kWh"
                  stroke="#10b981"
                  fillOpacity={1}
                  fill="url(#punFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="border-white/10 bg-slate-900/60">
          <CardHeader>
            <CardTitle className="text-amber-400">PSV — Gas</CardTitle>
            <CardDescription>Prezzo gas naturale (demo)</CardDescription>
          </CardHeader>
          <CardContent className="h-72 min-h-[220px] min-w-0 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="psvFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                <YAxis stroke="#94a3b8" fontSize={11} domain={["auto", "auto"]} />
                <Tooltip
                  contentStyle={{ background: "#0f172a", border: "1px solid #1e293b" }}
                  labelStyle={{ color: "#e2e8f0" }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="psv"
                  name="PSV €/Smc"
                  stroke="#f59e0b"
                  fillOpacity={1}
                  fill="url(#psvFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
