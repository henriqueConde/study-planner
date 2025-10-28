/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useTodayPlan } from "@/services/plan/queries";
import { useCompleteTask, useStartTask } from "@/services/tasks/queries";
import type { TodayTask } from "../views/today.view";
import { DateTime } from "luxon";

export function useToday() {
  const router = useRouter();
  const { data, isLoading } = useTodayPlan();
  const [filters, setFilters] = useState({
    clarity: true,
    production: true,
    review: true,
    anki: true,
  });

  const startMutation = useStartTask(""); // contentId not needed for invalidation here; server sorts plan
  const completeMutation = useCompleteTask("");

  const dateLabel = useMemo(
    () => DateTime.now().toFormat("ccc, dd LLL yyyy"),
    [],
  );

  const plannedVsDone = useMemo(() => {
    const planned =
      data?.tasks?.reduce((acc, t) => acc + (t.durationMin ?? 0), 0) ?? 0;
    const done =
      data?.tasks
        ?.filter((t) => t.status === "Done")
        .reduce((acc, t) => acc + (t.durationMin ?? 0), 0) ?? 0;
    return { planned, done };
  }, [data]);

  const windowLabel = useMemo(
    () => (data as any)?.nextWindowLabel as string | undefined,
    [data],
  );

  const tasks: TodayTask[] = useMemo(() => {
    const raw = data?.tasks ?? [];
    const filtered = raw.filter((t) => {
      if (t.kind === "Clarity" && !filters.clarity) return false;
      if (t.kind === "Production" && !filters.production) return false;
      if (t.kind === "Review" && !filters.review) return false;
      if (t.kind === "Anki" && !filters.anki) return false;
      return true;
    });
    const mapPriority = (score?: number): "High" | "Medium" | "Low" => {
      if (score == null) return "Low";
      return score >= 80 ? "High" : score >= 40 ? "Medium" : "Low";
    };
    return filtered.map((t) => ({
      id: t.id,
      kind: t.kind as any,
      subtype: t.subtype ?? undefined,
      subjectName: (t as any).subjectName ?? undefined,
      contentTitle: (t as any).contentTitle ?? undefined,
      dueAt: (t.dueAt as string | null | undefined) ?? undefined,
      durationMin: t.durationMin ?? 0,
      status: t.status as any,
      priority: mapPriority((t as any).priorityScore),
    }));
  }, [data, filters]);

  const toggle = (key: keyof typeof filters) =>
    setFilters((f) => ({ ...f, [key]: !f[key] }));

  const onStart = async (id: string) => {
    await startMutation.mutateAsync(id);
    router.push(`/session/${id}?from=/today`);
  };
  const onComplete = async (id: string) => {
    await completeMutation.mutateAsync(id);
  };

  return {
    isLoading,
    dateLabel,
    windowLabel,
    plannedVsDone,
    filters: { kinds: filters, toggle },
    tasks,
    onStart,
    onComplete,
  } as const;
}
