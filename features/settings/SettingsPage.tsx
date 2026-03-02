"use client";

import { useState } from "react";
import { useSettings } from "./hooks/useSettings";
import AdminUsersTab from "./tabs/AdminUsersTab";
import GeneralTab from "./tabs/GeneralTab";
import NotificationsTab from "./tabs/NotificationsTab";
import PreferencesTab from "./tabs/PreferencesTab";
import SecurityTab from "./tabs/SecurityTab";


type Tab =
  | "general"
  | "security"
  | "notifications"
  | "preferences"
  | "admin-users";

export default function SettingsPage() {
  const { user, isAdmin } = useSettings();
  const [activeTab, setActiveTab] = useState<Tab>("general");

  if (!user) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="space-y-8 max-w-6xl">
      <h1 className="text-2xl font-semibold">Paramètres</h1>

      {/* TABS */}
      <div className="flex flex-wrap gap-2 border-b pb-4">
        <TabButton label="Général" tab="general" active={activeTab} setActive={setActiveTab} />
        <TabButton label="Sécurité" tab="security" active={activeTab} setActive={setActiveTab} />
        <TabButton label="Notifications" tab="notifications" active={activeTab} setActive={setActiveTab} />
        <TabButton label="Préférences" tab="preferences" active={activeTab} setActive={setActiveTab} />

        {isAdmin && (
          <TabButton
            label="Utilisateurs"
            tab="admin-users"
            active={activeTab}
            setActive={setActiveTab}
          />
        )}
      </div>

      {/* CONTENT */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        {activeTab === "general" && <GeneralTab user={user} />}
        {activeTab === "security" && <SecurityTab />}
        {activeTab === "notifications" && <NotificationsTab />}
        {activeTab === "preferences" && <PreferencesTab />}
        {activeTab === "admin-users" && isAdmin && <AdminUsersTab />}
      </div>
    </div>
  );
}

function TabButton({
  label,
  tab,
  active,
  setActive,
}: any) {
  return (
    <button
      onClick={() => setActive(tab)}
      className={`px-4 py-2 rounded-lg text-sm transition ${
        active === tab
          ? "bg-primary text-white"
          : "bg-gray-100 hover:bg-gray-200"
      }`}
    >
      {label}
    </button>
  );
}