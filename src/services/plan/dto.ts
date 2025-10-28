export type TaskDTO = {
  id: string;
  kind: "Clarity" | "Production" | "Review" | "Anki";
  subtype?: string | null;
  subjectId: string;
  subjectName?: string | null;
  contentId?: string | null;
  contentTitle?: string | null;
  dueAt?: string | null;
  durationMin?: number | null;
  status: "Todo" | "Doing" | "Done";
  priorityScore?: number | null;
  meta?: Record<string, unknown> | null;
};

export type TodayResponse = {
  tasks: TaskDTO[];
  totalMin: number;
};
