"use client";

import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/lib/api";

/**
 * Reads a public endpoint, showing `fallback` until (or unless) it answers.
 * Lists replace the fallback when non-empty; objects are merged over it.
 */
export function useApiData<T extends object>(path: string, fallback: T): T {
  const [data, setData] = useState<T>(fallback);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE_URL}${path}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((json: { success?: boolean; data?: T }) => {
        if (!json.success || !json.data) return;
        const received = json.data;
        if (Array.isArray(received)) {
          if (received.length > 0) setData(received);
          return;
        }
        setData((current) => ({ ...current, ...received }));
      })
      // Unreachable API: the visitor keeps the default content
      .catch(() => {});
    return () => controller.abort();
  }, [path]);

  return data;
}
