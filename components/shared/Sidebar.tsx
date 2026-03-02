"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { getNavItems } from "../../features/dashboard/config/nav-items";

interface Props {
  collapsed: boolean;
  onToggle: () => void;
  locale: string;
}

export default function Sidebar({
  collapsed,
  onToggle,
  locale,
}: Props) {
  const pathname = usePathname();
  const items = getNavItems(locale);

  return (
    <aside
      className={cn(
        "fixed top-0 left-0 h-screen bg-[#0F1B3D] flex flex-col z-40 transition-all duration-300 ease-in-out",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-white/10">
        <Link
          href={`/${locale}/dashboard`}
          className="flex items-center gap-2"
        >
          <div className="w-9 h-9 rounded-xl bg-[#1E40AF] flex items-center justify-center shadow-md">
            <span className="text-white font-bold text-sm">P</span>
          </div>

          {!collapsed && (
            <div className="leading-tight">
              <p className="text-white font-semibold text-base tracking-wide">
                PFO SaaS
              </p>
              <p className="text-blue-300/60 text-xs">
                IT & RH Platform
              </p>
            </div>
          )}
        </Link>

        <button
          onClick={onToggle}
          className="text-white/50 hover:text-white"
        >
          <ChevronRight
            size={18}
            className={cn(
              "transition-transform duration-300",
              collapsed ? "rotate-0" : "rotate-180"
            )}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
        {items.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === `/${locale}/dashboard`
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.key}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-4 py-3 rounded-xl text-[15px] font-medium tracking-wide transition-all",
                isActive
                  ? "bg-[#1E40AF] text-white"
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon
                size={20}
                className="group-hover:scale-110 transition-transform duration-200"
              />

              {!collapsed && <span>{item.label}</span>}

              {!collapsed && item.badge && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-white/10">
        <Link
          href={`/${locale}/dashboard/settings`}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] text-white/60 hover:text-white hover:bg-white/10 transition-all"
        >
          <Settings size={18} />
          {!collapsed && <span>Paramètres</span>}
        </Link>
      </div>
    </aside>
  );
}