"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { LOCALES, Locale } from "@/lib/locales";
import { cn } from "@/lib/utils";

interface Props {
  locale: Locale;
  variant?: "default" | "compact";
}

export default function LanguageSelector({
  locale,
  variant = "default",
}: Props) {
  const [mounted, setMounted] = useState(false);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const currentLocale =
    LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  const switchLocale = (newLocale: string) => {
    if (newLocale === locale) return;

    const newPath = pathname.replace(
      `/${locale}`,
      `/${newLocale}`
    );

    router.push(newPath);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          className={cn(
            "flex items-center gap-2 bg-white border border-gray-200 px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all duration-200",
            variant === "compact" && "px-3 py-1.5 text-sm"
          )}
        >
          <Image
            src={currentLocale.flag}
            alt={currentLocale.label}
            width={18}
            height={18}
            className="rounded-sm"
          />

          <span className="font-medium text-gray-700">
            {currentLocale.code.toUpperCase()}
          </span>

          <ChevronDown size={14} className="text-gray-500" />
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-48 bg-white rounded-xl shadow-xl border border-gray-100 p-1 animate-in fade-in zoom-in-95 duration-100"
      >
        {LOCALES.map((loc) => (
          <DropdownMenuItem
            key={loc.code}
            onClick={() => switchLocale(loc.code)}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition",
              loc.code === locale
                ? "bg-gray-50 font-semibold"
                : "hover:bg-gray-100"
            )}
          >
            <Image
              src={loc.flag}
              alt={loc.label}
              width={16}
              height={16}
              className="rounded-sm"
            />

            <span className="text-sm">{loc.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}