import {
  LayoutDashboard,
  Monitor,
  Key,
  FolderOpen,
  ClipboardList,
  Users,
} from "lucide-react";

export interface NavItem {
  key: string;
  label: string;
  icon: any; // ← important
  href: string;
  badge?: number;
}

export const getNavItems = (locale: string): NavItem[] => [
  {
    key: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    href: `/${locale}/dashboard`,
  },
  {
    key: "parc-it",
    label: "Parc IT",
    icon: Monitor,
    href: `/${locale}/dashboard/parc-it`,
  },
  {
    key: "licences",
    label: "Licences",
    icon: Key,
    href: `/${locale}/dashboard/licences`,
  },
  {
    key: "ged",
    label: "GED",
    icon: FolderOpen,
    href: `/${locale}/dashboard/ged`,
  },
  {
    key: "formulaires",
    label: "Demandes",
    icon: ClipboardList,
    href: `/${locale}/dashboard/formulaires`,
  },
  {
    key: "rh",
    label: "SI-RH",
    icon: Users,
    href: `/${locale}/dashboard/rh`,
  },
];