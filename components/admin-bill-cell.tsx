"use client";

import { useEffect, useState } from "react";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getSignedBillUrl } from "@/lib/actions/leads";

export function AdminBillCell({ storagePath }: { storagePath: string }) {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState<string | null>(null);

  function onOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setUrl(null);
  }

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    void getSignedBillUrl(storagePath).then((u) => {
      if (!cancelled) setUrl(u);
    });
    return () => {
      cancelled = true;
    };
  }, [open, storagePath]);

  const isImage = /\.(jpg|jpeg|png|webp)$/i.test(storagePath);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Button type="button" variant="outline" size="sm" onClick={() => setOpen(true)}>
        <Eye className="mr-1 h-4 w-4" />
        Apri
      </Button>
      <DialogContent className="max-w-4xl border-white/10 bg-slate-950 text-slate-100">
        <DialogHeader>
          <DialogTitle>Bolletta</DialogTitle>
        </DialogHeader>
        {!url ? (
          <p className="text-sm text-slate-400">Caricamento anteprima…</p>
        ) : isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={url} alt="Bolletta" className="max-h-[70vh] w-full object-contain" />
        ) : (
          <iframe
            title="Bolletta PDF"
            src={url}
            className="h-[70vh] w-full rounded-md border border-white/10"
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
