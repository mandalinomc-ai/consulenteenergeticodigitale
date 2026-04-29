import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { EnergyChatBot } from "@/components/energy-chat-bot";
import { OrganizationJsonLd } from "@/components/json-ld";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/config/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const keywords = [
  "calcolatore bolletta luce",
  "simulatore bolletta gas",
  "calcolo bolletta luce",
  "confronto tariffe luce",
  "confronto offerte gas",
  "PUN prezzo",
  "PSV gas",
  "mercato energetico Italia",
  "consulenza energetica WhatsApp",
  "risparmio bolletta",
  "pod pdr",
];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Calcolatore bolletta, PUN/PSV e consulenza`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_TAGLINE,
  keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_TAGLINE,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_TAGLINE,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        <OrganizationJsonLd />
        {children}
        <EnergyChatBot />
      </body>
    </html>
  );
}
