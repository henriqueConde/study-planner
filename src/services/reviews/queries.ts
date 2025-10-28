import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as api from "./api";

const KEY = (params: {
  date: string;
  subjectId?: string;
  step?: number;
  overdue?: boolean;
}) => ["reviews", params] as const;

export function useReviewsQuery(params: {
  date: string;
  subjectId?: string;
  step?: number;
  overdue?: boolean;
}) {
  return useQuery({
    queryKey: KEY(params),
    queryFn: () => api.listReviews(params),
    staleTime: 10_000,
  });
}

export function useCompleteReview() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.completeReview,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reviews"] }),
  });
}

export function useRescheduleReviews() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.rescheduleReviews,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["reviews"] });
      qc.invalidateQueries({ queryKey: ["plan", "today"] });
    },
  });
}

export function useReviewsSummary(params: {
  month: string;
  subjectId?: string;
}) {
  return useQuery({
    queryKey: ["reviews", "summary", params],
    queryFn: () => api.getReviewsSummary(params),
    staleTime: 60_000,
  });
}
