import { cookies } from "next/headers";

export async function assertAdminSession() {
  const secret = process.env.ADMIN_ACCESS_TOKEN;
  if (!secret) {
    throw new Error("CRM non configurato: imposta ADMIN_ACCESS_TOKEN.");
  }
  const jar = await cookies();
  if (jar.get("ez_admin")?.value !== secret) {
    throw new Error("Sessione admin non valida.");
  }
}
