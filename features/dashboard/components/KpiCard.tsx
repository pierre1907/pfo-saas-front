"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface Props {
  label: string;
  value: number;
  sub?: string;
  icon: React.ReactNode;
  href: string;
}

export default function KpiCard({
  label,
  value,
  sub,
  icon,
  href,
}: Props) {
  const pathname = usePathname();
  const locale = pathname.split("/")[1] ?? "fr";

  return (
    <Link
      href={`/${locale}${href}`}
      className="bg-white rounded-2xl p-5 border hover:shadow-md transition-all"
    >
      <div className="mb-3">{icon}</div>
      <p className="text-3xl font-bold">{value}</p>
      <p className="text-sm text-gray-500">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </Link>
  );
}