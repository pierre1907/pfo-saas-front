"use client";

import { useEffect, useState } from "react";
import { getProfile } from "../services/profile.service";
import { User } from "@/lib/types/user";

export function useProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then(setUser)
      .finally(() => setLoading(false));
  }, []);

  return { user, loading };
}