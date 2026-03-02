"use client";

import { usePathname } from "next/navigation";
import LanguageSelector from "@/components/shared/LanguageSelector";
import { Locale } from "@/lib/locales";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const locale = (pathname.split("/")[1] ?? "fr") as Locale;

  return (
    <div className="min-h-screen grid lg:grid-cols-[55%_45%] relative">

      {/* LANGUAGE SELECTOR GLOBAL */}
      <div className="absolute top-6 right-8 z-50">
        <LanguageSelector locale={locale} variant="compact" />
      </div>

      {/* LEFT SIDE */}
      <div className="hidden lg:flex flex-col justify-between p-16 bg-gradient-to-br from-[#1E1F4B] via-[#1C225F] to-[#101A38] text-white relative overflow-hidden">

        <div className="text-3xl font-bold tracking-wide">
          PFO AFRICA
        </div>

        <div className="space-y-8 max-w-lg">
          <h2 className="text-5xl font-semibold leading-tight">
            Plateforme SaaS
          </h2>

          <p className="text-white/70 text-xl leading-relaxed">
            Solution digitale sécurisée pour la gestion des services et opérations stratégiques.
          </p>
        </div>

        <div className="text-sm text-white/40">
          © 2026 PFO Africa Sénégal
        </div>

        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-indigo-600/30 rounded-full blur-[120px]" />
      </div>

      {/* RIGHT SIDE */}
      <div className="flex items-center justify-center bg-[#F4F6FA] p-8">
        <div
          key={locale}
          className="animate-fade-in w-full max-w-lg bg-white rounded-3xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.25)] p-12 space-y-10 transition-all"
        >
          {children}
        </div>
      </div>
    </div>
  );
}