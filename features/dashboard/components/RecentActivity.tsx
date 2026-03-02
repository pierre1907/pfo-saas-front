"use client";

import { useTranslations } from "next-intl";
import { Activity } from "@/lib/mock-dashboard";

export default function RecentActivity({ activities }: { activities: Activity[] }) {
  const t = useTranslations("Dashboard");

  return (
    <div className="bg-white rounded-2xl p-5 border">
      <h2 className="font-semibold mb-4">
        {t("activity.title")}
      </h2>

      <div className="space-y-3">
        {activities.map((a) => (
          <div key={a.id} className="flex gap-2 text-sm">
            <span className="font-medium">
              {t(`activity.${a.action}`)}
            </span>
            <span className="text-gray-400">
              — {a.detail}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}