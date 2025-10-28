import { useMutation } from "@tanstack/react-query";
import * as api from "./api";

export function useUploadAudio(taskId: string) {
  return useMutation({
    mutationFn: (file: Blob) => api.uploadAudio(taskId, file),
  });
}

export function useCreateText(taskId: string) {
  return useMutation({
    mutationFn: (text: string) => api.createText(taskId, text),
  });
}

export function useCreateDrill(taskId: string) {
  return useMutation({ mutationFn: () => api.createDrill(taskId) });
}

export function useDeleteArtifact() {
  return useMutation({ mutationFn: api.deleteArtifact });
}
