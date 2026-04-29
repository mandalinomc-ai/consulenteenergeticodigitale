import { Suspense } from "react";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata = {
  title: "Login CRM — Consulente energetico digitale",
};

export default function AdminLoginPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[40vh] items-center justify-center text-slate-400">
          Caricamento…
        </div>
      }
    >
      <AdminLoginForm />
    </Suspense>
  );
}
