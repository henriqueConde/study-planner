import { DateTime } from "luxon";

const REVIEW_OFFSETS = [1, 2, 7, 14, 28];

export function startOfUserDay(date: Date, tz: string) {
  const dt = DateTime.fromJSDate(date).setZone(tz);
  return dt.startOf("day").toJSDate();
}

export function buildReviewPlan(createdAt: Date, timezone: string) {
  return REVIEW_OFFSETS.map((d, i) => ({
    step: i + 1,
    dueAt: startOfUserDay(
      DateTime.fromJSDate(createdAt).plus({ days: d }).toJSDate(),
      timezone,
    ),
  }));
}

export function planProductionTasks(estConsumeMin: number) {
  const target = estConsumeMin * 3;
  const round5 = (n: number) => Math.round(n / 5) * 5;
  return [
    {
      kind: "Production" as const,
      subtype: "Shadowing" as const,
      durationMin: Math.max(10, round5(target * 0.5)),
    },
    {
      kind: "Production" as const,
      subtype: "Writing" as const,
      durationMin: Math.max(10, round5(target * 0.3)),
    },
    {
      kind: "Production" as const,
      subtype: "Drills" as const,
      durationMin: Math.max(10, round5(target * 0.2)),
    },
  ];
}
