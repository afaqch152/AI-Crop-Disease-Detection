import { useState, useEffect } from "react";
import type { DiseaseResult } from "@/data/diseaseDatabase";

const STORAGE_KEY = "crop-scan-history";

export function useScanHistory() {
  const [history, setHistory] = useState<DiseaseResult[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setHistory(JSON.parse(stored));
    } catch {}
  }, []);

  const addScan = (result: DiseaseResult) => {
    setHistory((prev) => {
      const updated = [result, ...prev].slice(0, 50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHistory([]);
  };

  return { history, addScan, clearHistory };
}
