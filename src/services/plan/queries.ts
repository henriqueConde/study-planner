import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getTodayPlan, reprogramOverdue } from "./api";

const TODAY_KEY = ["plan", "today"] as const;

export function useTodayPlan() {
  return useQuery({
    queryKey: TODAY_KEY,
    queryFn: getTodayPlan,
    staleTime: 15_000,
  });
}

export function useReprogramOverdue() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: reprogramOverdue,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: TODAY_KEY });
      // invalidate content details caches if needed
      // qc.invalidateQueries({ queryKey: CONTENTS.byId("*") }); // left as a note
    },
  });
}
