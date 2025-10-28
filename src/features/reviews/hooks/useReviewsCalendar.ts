"use client";
import { useMemo, useState } from "react";
import { DateTime } from "luxon";
import { useReviewsSummary } from "@/services/reviews/queries";

export function useReviewsCalendar() {
  const [month, setMonth] = useState(DateTime.now().toFormat("yyyy-MM"));
  const { data, isLoading } = useReviewsSummary({ month });

  const { grid, hasWorkOn } = useMemo(() => {
    const dt = DateTime.fromFormat(`${month}-01`, "yyyy-MM-dd");
    const start = dt.startOf("month").startOf("week");
    const end = dt.endOf("month").endOf("week");
    const days: Array<{
      date: string;
      summary?: {
        step1: number;
        step2: number;
        step7: number;
        step14: number;
        step28: number;
        overdue: boolean;
        totalMin: number;
      };
    }> = [];
    const raw = data?.days ?? [];
    const map = new Map(raw.map((d) => [d.date, d] as const));
    let cur = start;
    while (cur <= end) {
      const iso = cur.toISODate()!;
      const s = map.get(iso);
      days.push({
        date: iso,
        summary: s
          ? { ...s.counts, overdue: s.overdue, totalMin: s.totalMin }
          : undefined,
      });
      cur = cur.plus({ days: 1 });
    }
    // chunk into weeks of 7
    const weeks: (typeof days)[] = [];
    for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
    const hasWorkOn = (date: string) => {
      const d = map.get(date);
      if (!d) return false;
      const c = d.counts;
      return c.step1 + c.step2 + c.step7 + c.step14 + c.step28 > 0;
    };
    return { grid: weeks, hasWorkOn };
  }, [data, month]);

  const nextMonth = () =>
    setMonth(
      DateTime.fromFormat(`${month}-01`, "yyyy-MM-dd")
        .plus({ months: 1 })
        .toFormat("yyyy-MM"),
    );
  const prevMonth = () =>
    setMonth(
      DateTime.fromFormat(`${month}-01`, "yyyy-MM-dd")
        .minus({ months: 1 })
        .toFormat("yyyy-MM"),
    );
  const todayMonth = () => setMonth(DateTime.now().toFormat("yyyy-MM"));

  return {
    isLoading,
    month,
    setMonth,
    nextMonth,
    prevMonth,
    todayMonth,
    grid,
    hasWorkOn,
  } as const;
}
