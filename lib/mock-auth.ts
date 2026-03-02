// lib/mock-auth.ts

import { User } from "./types/user";

export interface MockAuthUser extends User {
  password: string;
}

const users: MockAuthUser[] = [
  // =========================
  // ADMINS
  // =========================
  {
    id: 1,
    identifier: "0001",
    email: "admin.pfo@pfoafrica-senegal.com",
    firstName: "Admin",
    lastName: "Principal",
    phone: "+221770000001",
    department: "IT",
    position: "Responsable Système",
    role: "ADMIN",
    password: "Pfo@2026",
    mustChangePassword: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 2,
    identifier: "0049",
    email: "saint-pierre.kassi@pfoafrica-senegal.com",
    firstName: "Saint-Pierre",
    lastName: "Kassi",
    phone: "+221770000002",
    department: "IT",
    position: "Ingénieur IT",
    role: "ADMIN",
    password: "Pfo@2026",
    mustChangePassword: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // =========================
  // USERS
  // =========================
  {
    id: 3,
    identifier: "10245",
    email: "fatou.diallo@pfoafrica-senegal.com",
    firstName: "Fatou",
    lastName: "Diallo",
    phone: "+221770000003",
    department: "Finance",
    position: "Comptable",
    role: "USER",
    password: "User123!",
    mustChangePassword: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 4,
    identifier: "10246",
    email: "mamadou.ba@pfoafrica-senegal.com",
    firstName: "Mamadou",
    lastName: "Ba",
    phone: "+221770000004",
    department: "RH",
    position: "Chargé RH",
    role: "USER",
    password: "User123!",
    mustChangePassword: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 5,
    identifier: "10247",
    email: "awa.ndiaye@pfoafrica-senegal.com",
    firstName: "Awa",
    lastName: "Ndiaye",
    phone: "+221770000005",
    department: "Exploitation",
    position: "Assistante Opérations",
    role: "USER",
    password: "Temp123!",
    mustChangePassword: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export interface AuthResponse {
  token: string;
  user: User;
}

export async function mockLogin(identifier: string, password: string) {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const user = users.find((u) => {
    const matchIdentifier =
      u.identifier === identifier || u.email === identifier;

    return matchIdentifier && u.password === password;
  });

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  return {
    token: "fake-jwt-token-123456",
    user,
  };
}