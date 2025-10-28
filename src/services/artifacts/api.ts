import { httpFetch } from "../http/client";

export function uploadAudio(taskId: string, file: Blob) {
  const fd = new FormData();
  fd.append("file", file);
  return fetch(`/api/tasks/${taskId}/artifacts`, {
    method: "POST",
    body: fd,
  }).then((r) => r.json() as Promise<{ id: string; url: string | null }>);
}

export function createText(taskId: string, text: string) {
  return httpFetch<{ id: string }>(`/api/tasks/${taskId}/artifacts`, {
    method: "POST",
    body: JSON.stringify({ type: "Text", text }),
  });
}

export function createDrill(taskId: string) {
  return httpFetch<{ id: string }>(`/api/tasks/${taskId}/artifacts`, {
    method: "POST",
    body: JSON.stringify({ type: "Drill" }),
  });
}

export function deleteArtifact(id: string) {
  return httpFetch<{ ok: true }>(`/api/artifacts/${id}`, { method: "DELETE" });
}
