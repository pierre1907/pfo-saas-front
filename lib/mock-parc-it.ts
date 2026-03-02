
export type EquipmentStatus = "actif" | "en_panne" | "reforme";
export type EquipmentType = "PC" | "Serveur" | "Switch" | "Imprimante" | "Téléphone" | "Écran";

export interface Equipment {
  id: string;
  type: EquipmentType;
  marque: string;
  modele: string;
  numeroSerie: string;
  dateAchat: string;
  garantieExpiration: string;
  statut: EquipmentStatus;
  affectation: {
    employeId: string | null;
    employeNom: string | null;
    service: string;
  };
  notes?: string;
}

export const mockEquipments: Equipment[] = [
  {
    id: "EQ-001",
    type: "PC",
    marque: "Dell",
    modele: "Latitude 5540",
    numeroSerie: "DL5540-2024-001",
    dateAchat: "2024-01-15",
    garantieExpiration: "2027-01-15",
    statut: "actif",
    affectation: { employeId: "EMP-001", employeNom: "Saint-Pierre Kassi", service: "Direction IT" },
  },
  {
    id: "EQ-002",
    type: "PC",
    marque: "HP",
    modele: "EliteBook 840 G10",
    numeroSerie: "HP840-2024-002",
    dateAchat: "2024-02-10",
    garantieExpiration: "2027-02-10",
    statut: "actif",
    affectation: { employeId: "EMP-002", employeNom: "Ibra Koundoul", service: "Comptabilité" },
  },
  {
    id: "EQ-003",
    type: "Serveur",
    marque: "Dell",
    modele: "PowerEdge R750",
    numeroSerie: "DLR750-2023-001",
    dateAchat: "2023-06-01",
    garantieExpiration: "2026-06-01",
    statut: "actif",
    affectation: { employeId: null, employeNom: null, service: "Infrastructure" },
    notes: "Serveur principal de production",
  },
  {
    id: "EQ-004",
    type: "PC",
    marque: "Lenovo",
    modele: "ThinkPad X1 Carbon",
    numeroSerie: "LNV-X1-2023-010",
    dateAchat: "2023-03-20",
    garantieExpiration: "2025-03-20",
    statut: "en_panne",
    affectation: { employeId: "EMP-005", employeNom: "Fatou Diallo", service: "RH" },
    notes: "Écran fissuré, en attente de réparation",
  },
  {
    id: "EQ-005",
    type: "Imprimante",
    marque: "HP",
    modele: "LaserJet Pro 4001n",
    numeroSerie: "HPLJ-2022-003",
    dateAchat: "2022-09-15",
    garantieExpiration: "2024-09-15",
    statut: "actif",
    affectation: { employeId: null, employeNom: null, service: "Secrétariat" },
  },
  {
    id: "EQ-006",
    type: "Switch",
    marque: "Cisco",
    modele: "Catalyst 2960-X",
    numeroSerie: "CSC-2960-2022-001",
    dateAchat: "2022-01-10",
    garantieExpiration: "2025-01-10",
    statut: "actif",
    affectation: { employeId: null, employeNom: null, service: "Infrastructure" },
  },
  {
    id: "EQ-007",
    type: "PC",
    marque: "Apple",
    modele: "MacBook Pro 14\" M3",
    numeroSerie: "APL-MBP-2024-007",
    dateAchat: "2024-05-01",
    garantieExpiration: "2027-05-01",
    statut: "actif",
    affectation: { employeId: "EMP-010", employeNom: "Moussa Traoré", service: "Design" },
  },
  {
    id: "EQ-008",
    type: "Écran",
    marque: "LG",
    modele: "27UK850-W 4K",
    numeroSerie: "LG27-2023-015",
    dateAchat: "2023-11-20",
    garantieExpiration: "2026-11-20",
    statut: "reforme",
    affectation: { employeId: null, employeNom: null, service: "Stock" },
    notes: "Réformé suite à mise à niveau",
  },
  {
    id: "EQ-009",
    type: "Téléphone",
    marque: "Cisco",
    modele: "IP Phone 8861",
    numeroSerie: "CSC-IP8861-001",
    dateAchat: "2023-01-05",
    garantieExpiration: "2025-01-05",
    statut: "actif",
    affectation: { employeId: "EMP-001", employeNom: "Saint-Pierre Kassi", service: "Direction IT" },
  },
  {
    id: "EQ-010",
    type: "Serveur",
    marque: "HPE",
    modele: "ProLiant DL380 Gen10",
    numeroSerie: "HPE-DL380-2021-001",
    dateAchat: "2021-08-15",
    garantieExpiration: "2024-08-15",
    statut: "en_panne",
    affectation: { employeId: null, employeNom: null, service: "Infrastructure" },
    notes: "Hors garantie - disque dur défaillant",
  },
];

export const getEquipmentStats = () => {
  const total = mockEquipments.length;
  const actifs = mockEquipments.filter(e => e.statut === "actif").length;
  const en_panne = mockEquipments.filter(e => e.statut === "en_panne").length;
  const reformes = mockEquipments.filter(e => e.statut === "reforme").length;

  const today = new Date();
  const garantieExpirees = mockEquipments.filter(e => new Date(e.garantieExpiration) < today).length;
  const garantieBientot = mockEquipments.filter(e => {
    const exp = new Date(e.garantieExpiration);
    const diff = (exp.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    return diff > 0 && diff <= 90;
  }).length;

  return { total, actifs, en_panne, reformes, garantieExpirees, garantieBientot };
};