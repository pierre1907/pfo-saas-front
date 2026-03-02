"use client";

import { useProfile } from "../hooks/useProfile";
import { Shield, Mail, Phone, Calendar } from "lucide-react";

export default function ProfilePage() {
  const { user, loading } = useProfile();

  if (loading) {
    return (
      <div className="text-muted-foreground">
        Chargement...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="text-destructive">
        Utilisateur introuvable
      </div>
    );
  }

  const initials =
    user.firstName.charAt(0) + user.lastName.charAt(0);

  return (
    <div className="space-y-8 max-w-5xl">
      
      {/* HEADER */}
      <div className="bg-card text-card-foreground border border-border rounded-2xl p-6 shadow-sm flex items-center gap-6 transition-colors">
        
        <div className="w-20 h-20 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold">
          {initials}
        </div>

        <div className="flex-1">
          <h1 className="text-2xl font-semibold">
            {user.firstName} {user.lastName}
          </h1>
          <p className="text-muted-foreground">
            {user.role} • {user.department || "Non défini"}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${
            user.role === "ADMIN"
              ? "bg-primary/10 text-primary"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {user.role}
        </span>
      </div>

      {/* INFOS */}
      <div className="bg-card text-card-foreground border border-border rounded-2xl p-6 shadow-sm space-y-6 transition-colors">
        
        <h2 className="text-lg font-semibold">
          Informations personnelles
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <Info icon={<Mail size={18} />} label="Email" value={user.email} />
          <Info icon={<Shield size={18} />} label="Matricule" value={user.identifier} />
          <Info icon={<Phone size={18} />} label="Téléphone" value={user.phone || "—"} />
          <Info
            icon={<Calendar size={18} />}
            label="Date d'embauche"
            value={user.hiredDate || "—"}
          />
        </div>
      </div>

      {/* SECURITY */}
      <div className="bg-card text-card-foreground border border-border rounded-2xl p-6 shadow-sm space-y-4 transition-colors">
        
        <h2 className="text-lg font-semibold">
          Sécurité
        </h2>

        <div className="flex items-center justify-between">
          <span>Dernière connexion</span>
          <span className="text-muted-foreground text-sm">
            {user.lastLogin || "—"}
          </span>
        </div>

        <button className="mt-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:opacity-90 transition">
          Changer mot de passe
        </button>
      </div>

    </div>
  );
}

function Info({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="text-muted-foreground">
        {icon}
      </div>
      <div>
        <p className="text-sm text-muted-foreground">
          {label}
        </p>
        <p className="font-medium text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}