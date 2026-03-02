"use client";

import { useEffect, useState } from "react";
import { User } from "@/lib/types/user";

export function useSettings() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  return {
    user,
    isAdmin: user?.role === "ADMIN",
  };
}