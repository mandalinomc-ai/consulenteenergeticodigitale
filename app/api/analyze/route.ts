import { NextResponse } from "next/server";
import { mockExtractFromBill } from "@/lib/analyze/mock-extract";
import type { AnalyzeResult } from "@/lib/types/lead";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ error: "Body non valido" }, { status: 400 });
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json({ error: "Carica un PDF o un'immagine della bolletta." }, { status: 400 });
  }

  const allowed = ["application/pdf", "image/jpeg", "image/png", "image/webp"];
  if (!allowed.includes(file.type)) {
    return NextResponse.json({ error: "Formato non supportato." }, { status: 415 });
  }

  const seed = `${file.name}:${file.size}:${file.type}`;
  const analysis: AnalyzeResult = mockExtractFromBill(seed, file.size);

  return NextResponse.json({ analysis });
}
