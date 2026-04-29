"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { getWhatsAppLink } from "@/lib/config/site";
import {
  getBotReply,
  PRESET_CHIPS,
  type ChatPresetId,
} from "@/lib/chat/presets";

type Msg = { role: "bot" | "user"; text: string };

export function EnergyChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [lastWa, setLastWa] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  function replyPreset(id: ChatPresetId) {
    const r = getBotReply(id);
    setLastWa(r.waPrefill);
    setMsgs((m) => [
      ...m,
      { role: "user", text: PRESET_CHIPS.find((c) => c.id === id)?.label ?? "Domanda" },
      { role: "bot", text: r.text },
    ]);
  }

  const waHref = getWhatsAppLink(lastWa ?? undefined);

  return (
    <>
      <Button
        type="button"
        size="icon-lg"
        className={cn(
          "fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full shadow-lg",
          "bg-emerald-600 text-white hover:bg-emerald-500",
        )}
        onClick={() => {
          if (open) {
            setOpen(false);
            return;
          }
          setOpen(true);
          setMsgs((m) => {
            if (m.length > 0) return m;
            const r = getBotReply("default");
            setLastWa(r.waPrefill);
            return [{ role: "bot", text: r.text }];
          });
        }}
        aria-expanded={open}
        aria-label={open ? "Chiudi assistente" : "Apri assistente energetico"}
      >
        {open ? <X className="h-6 w-6" /> : <Bot className="h-6 w-6" />}
      </Button>

      {open ? (
        <div
          className="fixed bottom-24 right-5 z-50 flex w-[min(100vw-2rem,22rem)] flex-col rounded-2xl border border-white/15 bg-slate-900 shadow-2xl"
          role="dialog"
          aria-label="Assistente Consulente energetico digitale"
        >
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-400">
              <Bot className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-white">Assistente bollette</p>
              <p className="truncate text-xs text-slate-400">Risposte guidate — poi WhatsApp</p>
            </div>
          </div>

          <ScrollArea className="h-72 px-3 py-3">
            <div className="space-y-3 pr-2">
              {msgs.map((m, i) => (
                <div
                  key={`${i}-${m.role}`}
                  className={cn(
                    "max-w-[92%] rounded-xl px-3 py-2 text-sm leading-relaxed",
                    m.role === "bot"
                      ? "mr-auto bg-slate-800 text-slate-100"
                      : "ml-auto bg-emerald-600/25 text-emerald-50",
                  )}
                >
                  {m.text}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          </ScrollArea>

          <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
            {PRESET_CHIPS.map((c) => (
              <Button
                key={c.id}
                type="button"
                variant="secondary"
                size="xs"
                className="h-7 text-[0.7rem]"
                onClick={() => replyPreset(c.id)}
              >
                {c.label}
              </Button>
            ))}
          </div>

          <div className="flex flex-col gap-2 border-t border-white/10 p-3">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "flex items-center justify-center gap-2 rounded-lg bg-[#25D366] py-2.5 text-sm font-medium text-white hover:bg-[#20bd5a]",
                waHref.includes("non-configurato") && "pointer-events-none opacity-50",
              )}
            >
              <MessageCircle className="h-4 w-4" />
              Consulenza WhatsApp
            </a>
            {waHref.includes("non-configurato") ? (
              <p className="text-center text-[0.65rem] text-amber-400">
                Configura <code className="text-emerald-300">NEXT_PUBLIC_WHATSAPP_E164</code> su Vercel.
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
