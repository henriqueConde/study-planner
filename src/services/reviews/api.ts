import { httpFetch } from "../http/client";
import type { ReviewTaskDTO, ReviewDaySummary } from "./dto";

export function listReviews(params: {
  date: string;
  subjectId?: string;
  step?: number;
  overdue?: boolean;
}) {
  const qs = new URLSearchParams();
  qs.set("date", params.date);
  if (params.subjectId) qs.set("subjectId", params.subjectId);
  if (params.step != null) qs.set("step", String(params.step));
  if (params.overdue) qs.set("overdue", "1");
  return httpFetch<{ items: ReviewTaskDTO[] }>(`/api/reviews?${qs.toString()}`);
}

export function completeReview(input: {
  id: string;
  artifact: { type: string; url?: string; text?: string; score?: number };
}) {
  return httpFetch<{ ok: true }>(`/api/reviews/${input.id}/complete`, {
    method: "POST",
    body: JSON.stringify({ artifact: input.artifact }),
  });
}

export function rescheduleReviews(input: {
  ids: string[];
  dueAt?: string;
  toNextWindow?: boolean;
}) {
  return httpFetch<{ ok: true }>(`/api/reviews/reschedule`, {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function getReviewsSummary(params: {
  month: string;
  subjectId?: string;
}) {
  const qs = new URLSearchParams();
  qs.set("month", params.month);
  if (params.subjectId) qs.set("subjectId", params.subjectId);
  return httpFetch<{ days: ReviewDaySummary[] }>(
    `/api/reviews/summary?${qs.toString()}`,
  );
}
