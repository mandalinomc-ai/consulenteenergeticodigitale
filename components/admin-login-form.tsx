"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = searchParams.get("next") ?? "/admin";
  const [token, setToken] = useState("");
  const [err, setErr] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token }),
      });
      if (!res.ok) {
        setErr("Token non valido o server non configurato.");
        return;
      }
      router.replace(next);
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex max-w-md flex-1 flex-col justify-center px-4 py-16">
        <h1 className="mb-2 text-2xl font-semibold text-white">Accesso CRM</h1>
        <p className="mb-6 text-sm text-slate-400">
          Area riservata team Consulente energetico digitale. Token in{" "}
          <code className="text-emerald-400">ADMIN_ACCESS_TOKEN</code>.
        </p>
        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-xl border border-white/10 bg-slate-900/50 p-6"
        >
          <div className="space-y-2">
            <Label htmlFor="token">Token</Label>
            <Input
              id="token"
              type="password"
              autoComplete="off"
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="bg-slate-950/80"
              required
            />
          </div>
          {err ? <p className="text-sm text-amber-400">{err}</p> : null}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Verifica…" : "Entra"}
          </Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          <Link href="/" className="text-emerald-400 hover:underline">
            Torna alla home
          </Link>
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
