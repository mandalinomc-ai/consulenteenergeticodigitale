"use client";

import { useState, useTransition } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { WhatsAppCta } from "@/components/whatsapp-cta";
import { insertLead, uploadBillFile } from "@/lib/actions/leads";
import type { AnalyzeResult, ConsensiGdpr, TipoUtenza } from "@/lib/types/lead";
import { getBotReply } from "@/lib/chat/presets";

type Props = {
  analysis: AnalyzeResult | null;
  file: File | null;
  onReset: () => void;
};

export function LeadForm({ analysis, file, onReset }: Props) {
  const [email, setEmail] = useState("");
  const [provincia, setProvincia] = useState("");
  const [tipo, setTipo] = useState<TipoUtenza>("domestica");
  const [c1, setC1] = useState(false);
  const [c2, setC2] = useState(false);
  const [c3, setC3] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const consensi: ConsensiGdpr = {
    privacy_termini: c1,
    analisi_dati_sensibili_bolletta: c2,
    cessione_esplicita_terzi: c3,
  };

  const submit = () => {
    setMsg(null);
    if (!analysis) {
      setMsg("Analizza prima la bolletta.");
      return;
    }
    if (!email.trim() || !provincia.trim()) {
      setMsg("Email e provincia sono obbligatori.");
      return;
    }
    if (!c1 || !c2 || !c3) {
      setMsg("Accetta tutti i consensi per procedere.");
      return;
    }
    startTransition(async () => {
      try {
        let urlBolletta: string | null = null;
        if (file) {
          const fd = new FormData();
          fd.set("file", file);
          const up = await uploadBillFile(fd);
          urlBolletta = up.path;
        }
        const pun = analysis.prezzo_materia_prima_kwh ?? null;
        const psv = analysis.prezzo_materia_prima_smc ?? null;
        await insertLead({
          email,
          provincia,
          tipo_utenza: tipo,
          url_bolletta: urlBolletta,
          risparmio_stimato: analysis.risparmio_stimato_eur,
          pun_estratto: pun,
          psv_estratto: psv,
          consensi_gdpr: consensi,
        });
        setMsg("Grazie! Ti contatteremo a breve con un preventivo personalizzato.");
        onReset();
        setEmail("");
        setProvincia("");
        setC1(false);
        setC2(false);
        setC3(false);
      } catch (e) {
        setMsg(e instanceof Error ? e.message : "Invio non riuscito");
      }
    });
  };

  return (
    <div className="space-y-6 rounded-2xl border border-white/10 bg-slate-900/40 p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="nome@dominio.it"
            className="bg-slate-950/80"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="prov">Provincia</Label>
          <Input
            id="prov"
            value={provincia}
            onChange={(e) => setProvincia(e.target.value)}
            placeholder="es. MI"
            className="bg-slate-950/80"
          />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label>Tipo utenza</Label>
          <Select value={tipo} onValueChange={(v) => setTipo(v as TipoUtenza)}>
            <SelectTrigger className="bg-slate-950/80">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="domestica">Domestica</SelectItem>
              <SelectItem value="business">Business</SelectItem>
              <SelectItem value="condominio">Condominio</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
        <p className="text-sm font-medium text-amber-200">Consensi obbligatori (GDPR)</p>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
          <Checkbox checked={c1} onCheckedChange={(v) => setC1(Boolean(v))} />
          <span>
            Dichiaro di aver letto e accettato{" "}
            <a href="/termini" className="text-emerald-400 underline">
              Privacy Policy e Termini di servizio
            </a>
            .
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
          <Checkbox checked={c2} onCheckedChange={(v) => setC2(Boolean(v))} />
          <span>
            Consento al trattamento dei dati sensibili contenuti nella bolletta ai fini
            dell&apos;analisi del contratto.
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
          <Checkbox checked={c3} onCheckedChange={(v) => setC3(Boolean(v))} />
          <span>
            Consenso <strong className="text-slate-100">esplicito</strong> alla cessione dei miei
            dati a partner terzi (broker / call center) per contatto commerciale.
          </span>
        </label>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="flex flex-wrap gap-3">
          <Button onClick={submit} disabled={pending || !analysis}>
            {pending ? "Invio…" : "Invia richiesta"}
          </Button>
          <Button type="button" variant="outline" onClick={onReset}>
            Ricomincia
          </Button>
        </div>
        <WhatsAppCta message={getBotReply("confronto").waPrefill} className="h-8 w-full sm:w-auto">
          Preferisci WhatsApp?
        </WhatsAppCta>
      </div>
      {msg ? (
        <p
          className={`text-sm ${msg.startsWith("Grazie") ? "text-emerald-400" : "text-amber-400"}`}
          role="status"
        >
          {msg}
        </p>
      ) : null}
    </div>
  );
}
