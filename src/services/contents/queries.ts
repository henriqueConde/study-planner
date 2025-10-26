import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CONTENTS, SUBJECTS } from "../http/query-keys";
import * as api from "./api";

export function useContent(id: string) {
  return useQuery({
    queryKey: CONTENTS.byId(id),
    queryFn: () => api.getContent(id),
    enabled: !!id,
    staleTime: 10_000,
  });
}

export function useCreateContent() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.createContent,
    onSuccess: (_res, vars) => {
      // Refresh subject views where this content appears
      qc.invalidateQueries({ queryKey: SUBJECTS.byId(vars.subjectId) });
      qc.invalidateQueries({ queryKey: SUBJECTS.all });
    },
  });
}
