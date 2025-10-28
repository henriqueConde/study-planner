import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CONTENTS, TASKS } from "../http/query-keys";
import * as api from "./api";

export function useStartTask(contentId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.startTask,
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: CONTENTS.byId(contentId) }),
  });
}

export function useCompleteTask(contentId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.completeTask,
    onSuccess: () =>
      qc.invalidateQueries({ queryKey: CONTENTS.byId(contentId) }),
  });
}

export function useTaskById(taskId: string) {
  return useQuery({
    queryKey: TASKS.byId(taskId),
    queryFn: () => api.getTaskById(taskId),
    enabled: !!taskId,
  });
}
