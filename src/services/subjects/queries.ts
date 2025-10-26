import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SUBJECTS } from "../http/query-keys";
import * as api from "./api";

export function useSubjects() {
  return useQuery({
    queryKey: SUBJECTS.all,
    queryFn: api.listSubjects,
    staleTime: 30_000,
  });
}

export function useCreateSubject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.createSubject,
    onSuccess: () => qc.invalidateQueries({ queryKey: SUBJECTS.all }),
  });
}
