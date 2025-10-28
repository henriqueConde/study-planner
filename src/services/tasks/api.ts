import { httpFetch } from "../http/client";

export function startTask(id: string) {
  return httpFetch<{ ok: true }>(`/api/tasks/${id}/start`, { method: "POST" });
}

export function completeTask(id: string) {
  return httpFetch<{ ok: true }>(`/api/tasks/${id}/complete`, {
    method: "POST",
  });
}

export type TaskDTO = {
  id: string;
  kind: string;
  subtype?: string | null;
  status: string;
  dueAt: string;
  durationMin: number;
  contentId?: string | null;
  subjectName?: string;
  contentTitle?: string;
};

export function getTaskById(id: string) {
  return httpFetch<TaskDTO>(`/api/tasks/${id}`);
}
