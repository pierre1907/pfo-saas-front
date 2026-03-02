"use client";

import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboard.service";

export function useDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard().then((res) => {
      setData(res);
      setLoading(false);
    });
  }, []);

  return { data, loading };
}