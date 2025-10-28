export type ReviewTaskDTO = {
  id: string;
  subjectId: string;
  subjectName?: string;
  contentId?: string;
  contentTitle?: string;
  step: number;
  dueAt: string;
  status: "Todo" | "Doing" | "Done";
  durationMin?: number;
};

export type ReviewDaySummary = {
  date: string;
  counts: {
    step1: number;
    step2: number;
    step7: number;
    step14: number;
    step28: number;
  };
  overdue: boolean;
  totalMin: number;
};
