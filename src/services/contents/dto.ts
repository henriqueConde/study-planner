export type Task = {
  id: string;
  kind: "Clarity" | "Production" | "Review";
  subtype?: "Shadowing" | "Writing" | "Drills" | null;
  status: "Todo" | "Doing" | "Done";
  durationMin: number;
  meta?: { step?: number } | null;
};

export type ContentDetail = {
  id: string;
  title: string;
  sourceUrl?: string | null;
  estConsumeMin: number;
  state: string;
  tasks: {
    clarity: Task[];
    production: Task[];
    review: Task[];
  };
  reviewPlans: { id: string; step: number; dueAt: string; status: string }[];
};
