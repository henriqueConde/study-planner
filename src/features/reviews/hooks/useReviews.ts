"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMemo, useState } from "react";
import {
  useReviewsQuery,
  useCompleteReview,
  useRescheduleReviews,
} from "@/services/reviews/queries";
import { DateTime } from "luxon";

export function useReviews() {
  const [date, setDate] = useState(DateTime.now().toISODate()!);
  const [subjectId, setSubjectId] = useState<string | undefined>(undefined);
  const [step, setStep] = useState<number | undefined>(undefined);
  const [overdueOnly, setOverdueOnly] = useState(false);

  const { data, isLoading } = useReviewsQuery({
    date,
    subjectId,
    step,
    overdue: overdueOnly,
  });
  const complete = useCompleteReview();
  const reschedule = useRescheduleReviews();

  const items = useMemo(() => data?.items ?? [], [data]);

  const onComplete = async (taskId: string, artifact: any) => {
    await complete.mutateAsync({ id: taskId, artifact });
  };
  const onRescheduleNextWindow = async (ids: string[]) => {
    await reschedule.mutateAsync({ ids, toNextWindow: true });
  };

  return {
    isLoading,
    filters: {
      date,
      setDate,
      subjectId,
      setSubjectId,
      step,
      setStep,
      overdueOnly,
      setOverdueOnly,
    },
    items,
    actions: { onComplete, onRescheduleNextWindow },
  } as const;
}
