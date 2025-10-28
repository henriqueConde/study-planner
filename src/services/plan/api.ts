import { httpFetch } from "../http/client";
import type { TodayResponse } from "./dto";

export function getTodayPlan() {
  return httpFetch<TodayResponse>("/api/plan/today");
}

export function reprogramOverdue() {
  return httpFetch<{ ok: true }>("/api/plan/reprogram-overdue", {
    method: "POST",
  });
}
