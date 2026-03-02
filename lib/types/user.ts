export type UserRole = "ADMIN" | "USER";

export interface User {
  id: number;
  identifier: string; // matricule
  email: string;

  firstName: string;
  lastName: string;

  phone?: string;
  department?: string;
  position?: string;

  role: UserRole;

  lastLogin?: string;
  mustChangePassword?: boolean;

  hiredDate?: string;
  createdAt: string;
  updatedAt: string;
}