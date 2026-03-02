"use client";

import { Monitor, Key, FolderOpen, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { useDashboard } from "../hooks/useDashboard";
import AlertBanner from "./AlertBanner";
import KpiCard from "./KpiCard";
import RecentActivity from "./RecentActivity";

export default function DashboardPage() {
  const t = useTranslations("Dashboard");
  const { data, loading } = useDashboard();

  if (loading) {
    return <div>{t("loading")}</div>;
  }

  const { equipmentStats, dashboardStats, activities } = data;

  return (
    <div className="space-y-8 max-w-7xl">

      <h1 className="text-2xl font-bold">
        {t("title")}
      </h1>

      {/* Alerts */}
      <div className="flex gap-3 flex-wrap">
        <AlertBanner
          count={equipmentStats.garantieExpirees}
          label={t("alerts.equipment_expired")}
          danger
        />
        <AlertBanner
          count={dashboardStats.licences.expirantBientot}
          label={t("alerts.licences_expiring")}
        />
      </div>

      {/* KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label={t("kpi.active_equipment")}
          value={equipmentStats.actifs}
          icon={<Monitor size={20} />}
          href="/dashboard/parc-it"
        />

        <KpiCard
          label={t("kpi.licences")}
          value={dashboardStats.licences.total}
          icon={<Key size={20} />}
          href="/dashboard/licences"
        />

        <KpiCard
          label={t("kpi.documents")}
          value={dashboardStats.ged.total}
          icon={<FolderOpen size={20} />}
          href="/dashboard/ged"
        />

        <KpiCard
          label={t("kpi.active_employees")}
          value={dashboardStats.employes.actifs}
          icon={<Users size={20} />}
          href="/dashboard/rh"
        />
      </div>

      {/* Activity */}
      <RecentActivity activities={activities} />
    </div>
  );
}