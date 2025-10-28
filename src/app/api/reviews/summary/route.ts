/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../utils/db";
import { getUserByClerkId } from "../../../../../utils/auth";
import { DateTime } from "luxon";

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await getUserByClerkId({ select: { id: true } });

  const { searchParams } = new URL(req.url);
  const monthStr = searchParams.get("month"); // YYYY-MM
  const subjectId = searchParams.get("subjectId") || undefined;
  if (!monthStr)
    return NextResponse.json({ message: "month required" }, { status: 400 });

  const settings = await (prisma as any).settings.findUnique({
    where: { userId: user.id },
  });
  const tz: string = settings?.timezone ?? "Europe/Lisbon";
  const start = DateTime.fromFormat(`${monthStr}-01`, "yyyy-MM-dd", {
    zone: tz,
  }).startOf("month");
  const end = start.endOf("month");

  const tasks = await (prisma as any).task.findMany({
    where: {
      userId: user.id,
      kind: "Review",
      ...(subjectId ? { subjectId } : {}),
      dueAt: { gte: start.toJSDate(), lte: end.toJSDate() },
    },
    select: { id: true, dueAt: true, durationMin: true, meta: true },
    orderBy: { dueAt: "asc" },
  });

  const today = DateTime.now().setZone(tz).startOf("day");
  const dayMap = new Map<
    string,
    {
      step1: number;
      step2: number;
      step7: number;
      step14: number;
      step28: number;
      overdue: boolean;
      totalMin: number;
    }
  >();

  const ensure = (key: string) => {
    if (!dayMap.has(key))
      dayMap.set(key, {
        step1: 0,
        step2: 0,
        step7: 0,
        step14: 0,
        step28: 0,
        overdue: false,
        totalMin: 0,
      });
    return dayMap.get(key)!;
  };

  for (const t of tasks) {
    const dt = DateTime.fromJSDate(t.dueAt).setZone(tz).startOf("day");
    const key = dt.toISODate()!;
    const bucket = ensure(key);
    const step = Number(t.meta?.step ?? 0);
    if (step === 1) bucket.step1++;
    else if (step === 2) bucket.step2++;
    else if (step === 7) bucket.step7++;
    else if (step === 14) bucket.step14++;
    else if (step === 28) bucket.step28++;
    bucket.totalMin += Number(t.durationMin ?? 0);
    if (dt < today) bucket.overdue = true;
  }

  // fill all days of month with zeros for a complete calendar grid
  const days: Array<{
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
  }> = [];
  let cur = start.startOf("month");
  while (cur <= end) {
    const key = cur.toISODate()!;
    const b = dayMap.get(key) ?? {
      step1: 0,
      step2: 0,
      step7: 0,
      step14: 0,
      step28: 0,
      overdue: false,
      totalMin: 0,
    };
    days.push({
      date: key,
      counts: {
        step1: b.step1,
        step2: b.step2,
        step7: b.step7,
        step14: b.step14,
        step28: b.step28,
      },
      overdue: b.overdue,
      totalMin: b.totalMin,
    });
    cur = cur.plus({ days: 1 });
  }

  return NextResponse.json({ days });
}
