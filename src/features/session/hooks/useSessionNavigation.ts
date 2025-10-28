"use client";
import { useSearchParams } from "next/navigation";

export function useSessionNavigation() {
  const search = useSearchParams();
  const backTo = search.get("from") || "/today";
  return { backTo } as const;
}
