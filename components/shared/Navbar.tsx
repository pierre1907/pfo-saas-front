"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Menu,
  ChevronRight,
  Bell,
  ChevronDown,
  LogOut,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import LanguageSelector from "@/components/shared/LanguageSelector";
import { Locale } from "@/lib/locales";
import Cookies from "js-cookie";
import { useState, useEffect } from "react";
import ThemeSwitcher from "./ThemeSwitcher";

const mockUser = {
  nom: "Saint-Pierre Kassi",
  role: "Admin IT",
  initiales: "SK",
};

interface Props {
  collapsed: boolean;
  onMobileMenuToggle: () => void;
  locale: Locale;
  pathname: string;
}

export default function Navbar({
  collapsed,
  onMobileMenuToggle,
  locale,
  pathname,
}: Props) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const segments = pathname
    .replace(`/${locale}/dashboard`, "")
    .split("/")
    .filter(Boolean);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    Cookies.remove("token");
    router.push(`/${locale}/login`);
  };

  // 🔥 IMPORTANT
  // Empêche Radix de SSR
  if (!mounted) {
    return null;
  }

  return (
    <header
      className={cn(
        "fixed top-0 right-0 h-16 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-30 transition-all duration-300",
        collapsed ? "left-[72px]" : "left-[260px]"
      )}
    >
      {/* LEFT */}
      <div className="flex items-center gap-6">
        <button
          onClick={onMobileMenuToggle}
          className="lg:hidden text-gray-500"
        >
          <Menu size={20} />
        </button>

        <Link
          href={`/${locale}/dashboard`}
          className="flex items-center"
        >
          <Image
            src="/logo/logo_bleu.svg"
            alt="PFO Africa"
            width={110}
            height={40}
            priority
            className="object-contain"
          />
        </Link>

        <div className="flex items-center gap-2 text-sm">
          <Link
            href={`/${locale}/dashboard`}
            className="text-gray-500 hover:text-[#1E40AF] font-medium"
          >
            Dashboard
          </Link>

          {segments.map((seg, i) => (
            <span key={seg} className="flex items-center gap-1">
              <ChevronRight size={14} className="text-gray-300" />
              <span
                className={
                  i === segments.length - 1
                    ? "text-gray-800 font-semibold"
                    : "text-gray-400"
                }
              >
                {seg}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-4">
        <Bell size={18} className="text-gray-500" />

        <ThemeSwitcher />

        <LanguageSelector locale={locale} />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white text-sm font-bold">
                {mockUser.initiales}
              </div>
              <ChevronDown size={12} />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuItem 
              onClick={() => router.push(`/${locale}/dashboard/profile`)}
            >
              Mon profil
            </DropdownMenuItem>

            <DropdownMenuSeparator />

            <DropdownMenuItem
              onClick={handleLogout}
              className="text-red-600"
            >
              <LogOut size={14} className="mr-2" />
              Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}