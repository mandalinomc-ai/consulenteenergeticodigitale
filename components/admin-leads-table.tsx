"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { LeadRow } from "@/lib/types/lead";
import { AdminBillCell } from "@/components/admin-bill-cell";

export function AdminLeadsTable({ leads }: { leads: LeadRow[] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-900/40">
      <Table>
        <TableHeader>
          <TableRow className="border-white/10 hover:bg-transparent">
            <TableHead>Email</TableHead>
            <TableHead>Provincia</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead className="text-right">Risparmio €</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="w-28">Bolletta</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-slate-500">
                Nessun lead con i filtri attuali.
              </TableCell>
            </TableRow>
          ) : (
            leads.map((l) => (
              <TableRow key={l.id} className="border-white/10">
                <TableCell className="font-medium">{l.email}</TableCell>
                <TableCell>{l.provincia}</TableCell>
                <TableCell>{l.tipo_utenza}</TableCell>
                <TableCell className="text-right text-emerald-400">
                  {l.risparmio_stimato != null ? l.risparmio_stimato.toLocaleString("it-IT") : "—"}
                </TableCell>
                <TableCell>{l.status}</TableCell>
                <TableCell>
                  {l.url_bolletta ? <AdminBillCell storagePath={l.url_bolletta} /> : "—"}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
