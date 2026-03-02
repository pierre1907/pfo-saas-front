// lib/mock-dashboard.ts

export type EquipmentStats = {
  total: number;
  actifs: number;
  en_panne: number;
  reformes: number;
  garantieExpirees: number;
};

export type DashboardStats = {
  licences: {
    total: number;
    expirantBientot: number;
    expirees: number;
  };
  ged: {
    total: number;
    recents: number;
  };
  demandes: {
    enAttente: number;
    traiteesAujourdhui: number;
  };
  employes: {
    total: number;
    actifs: number;
  };
};

export type Activity = {
  id: number;
  action: string;
  detail: string;
  type: "success" | "danger" | "warning" | "info";
  time: string;
};

const equipmentStats: EquipmentStats = {
  total: 32,
  actifs: 25,
  en_panne: 4,
  reformes: 3,
  garantieExpirees: 2,
};

const dashboardStats: DashboardStats = {
  licences: {
    total: 12,
    expirantBientot: 3,
    expirees: 1,
  },
  ged: {
    total: 87,
    recents: 5,
  },
  demandes: {
    enAttente: 5,
    traiteesAujourdhui: 8,
  },
  employes: {
    total: 47,
    actifs: 45,
  },
};

const activities: Activity[] = [
  {
    id: 1,
    action: "equipment_added",
    detail: "Dell Latitude 5540 — EQ-001",
    type: "success",
    time: "2h",
  },
  {
    id: 2,
    action: "licence_expired",
    detail: "Adobe Creative Cloud — 2 postes",
    type: "danger",
    time: "1d",
  },
  {
    id: 3,
    action: "request_validated",
    detail: "Fatou Diallo",
    type: "success",
    time: "3h",
  },
];

export async function mockGetDashboard() {
  await new Promise((resolve) => setTimeout(resolve, 600));

  return {
    equipmentStats,
    dashboardStats,
    activities,
  };
}