import { httpFetch } from "../http/client";

export function startTask(id: string) {
  return httpFetch<{ ok: true }>(`/api/tasks/${id}/start`, { method: "POST" });
}

export function completeTask(id: string) {
  return httpFetch<{ ok: true }>(`/api/tasks/${id}/complete`, {
    method: "POST",
  });
}
