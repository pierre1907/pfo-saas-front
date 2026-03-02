"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

import Sidebar from "../../../components/shared/Sidebar";
import Navbar from "../../../components/shared/Navbar";

interface Props {
  children: React.ReactNode;
  locale: "fr" | "en" | "wo";
}

export default function DashboardLayout({
  children,
  locale,
}: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => setCollapsed(!collapsed)}
          locale={locale}
        />
      </div>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10">
            <Sidebar
              collapsed={false}
              onToggle={() => setMobileOpen(false)}
              locale={locale}
            />
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-4 text-white"
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Navbar */}
      <Navbar
        collapsed={collapsed}
        onMobileMenuToggle={() => setMobileOpen(!mobileOpen)}
        locale={locale}
        pathname={pathname}
      />

      {/* Main */}
      <main
        className={cn(
          "transition-all duration-300 pt-16",
          collapsed ? "lg:pl-[72px]" : "lg:pl-[260px]"
        )}
      >
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
}