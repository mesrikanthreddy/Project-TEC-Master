"use client";

import { useEffect } from "react";
import { useProgressStore } from "@/lib/store/progress-store";

/**
 * Rehydrates the anonymous progress slice from this browser only.
 */
export function ProgressSync() {
  useEffect(() => {
    void useProgressStore.persist.rehydrate();
  }, []);

  return null;
}
