import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getWhatsAppLink } from "@/lib/config/site";

type Props = {
  message?: string;
  className?: string;
  children?: React.ReactNode;
};

export function WhatsAppCta({ message, className, children }: Props) {
  const href = getWhatsAppLink(message);
  const invalid = href.includes("non-configurato");

  return (
    <Link
      href={href}
      target={invalid ? undefined : "_blank"}
      rel={invalid ? undefined : "noopener noreferrer"}
      aria-disabled={invalid}
      className={cn(
        buttonVariants({ variant: "default", size: "default" }),
        "bg-[#25D366] text-white hover:bg-[#20bd5a] hover:text-white border-[#25D366]",
        invalid && "pointer-events-none opacity-50",
        className,
      )}
      title={invalid ? "Configura NEXT_PUBLIC_WHATSAPP_E164 in .env.local" : undefined}
    >
      <MessageCircle className="size-4 shrink-0" aria-hidden />
      {children ?? "Consulenza su WhatsApp"}
    </Link>
  );
}
