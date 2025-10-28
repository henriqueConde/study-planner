/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { prisma } from "../../../../../utils/db";
import { getUserByClerkId } from "../../../../../utils/auth";
import { DateTime } from "luxon";

// NOTE: Minimal server implementation to unblock UI — simplistic priority & totals
export async function GET() {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await getUserByClerkId({ select: { id: true } });

  const settings = await (prisma as any).settings.findUnique({
    where: { userId: user.id },
  });
  const tz: string = settings?.timezone ?? "Europe/Lisbon";
  const windows: { start: string; end: string }[] = settings?.studyWindows ?? [
    { start: "19:00", end: "20:00" },
  ];

  // Minimal reprogram overdue for Review tasks only (no step skipping).
  const startOfToday = DateTime.now().setZone(tz).startOf("day");
  const overdueReviews = await (prisma as any).task.findMany({
    where: {
      userId: user.id,
      kind: "Review",
      status: { in: ["Todo", "Doing"] },
      dueAt: { lt: startOfToday.toJSDate() },
    },
    select: { id: true },
  });
  const computeNextWindowStart = () => {
    const now = DateTime.now().setZone(tz);
    for (const w of windows) {
      const s = DateTime.fromFormat(w.start, "HH:mm", { zone: tz });
      const e = DateTime.fromFormat(w.end, "HH:mm", { zone: tz });
      const start = now.set({
        hour: s.hour,
        minute: s.minute,
        second: 0,
        millisecond: 0,
      });
      const end = now.set({
        hour: e.hour,
        minute: e.minute,
        second: 0,
        millisecond: 0,
      });
      if (now <= end) return start;
    }
    // next day first window
    const first = windows[0];
    const fs = DateTime.fromFormat(first.start, "HH:mm", { zone: tz });
    return now
      .plus({ days: 1 })
      .set({ hour: fs.hour, minute: fs.minute, second: 0, millisecond: 0 });
  };

  if (overdueReviews.length > 0) {
    const nextWindowStart = computeNextWindowStart();

    await (prisma as any).task.updateMany({
      where: { id: { in: overdueReviews.map((r: any) => r.id) } },
      data: { dueAt: nextWindowStart.toJSDate() },
    });
  }

  const tasks = await (prisma as any).task.findMany({
    where: {
      userId: user.id,
      status: { in: ["Todo", "Doing"] },
    },
    orderBy: [{ dueAt: "asc" }],
    include: {
      subject: { select: { name: true } },
      content: { select: { title: true } },
    },
  });
  const now = DateTime.now().setZone(tz);
  const respTasks = tasks.map((t: any) => {
    const daysOverdue = t.dueAt
      ? Math.max(
          0,
          Math.floor(
            (now.toJSDate().getTime() - new Date(t.dueAt).getTime()) /
              86_400_000,
          ),
        )
      : 0;
    const reviewStep = t.kind === "Review" ? (t.meta?.step ?? 1) : 0;
    const stepWeight = [0, 10, 20, 40, 60, 80][reviewStep] ?? 0;
    const priorityScore = daysOverdue * 20 + stepWeight;
    return {
      id: t.id,
      kind: t.kind,
      subtype: t.subtype,
      subjectId: t.subjectId,
      subjectName: t.subject?.name ?? null,
      contentId: t.contentId,
      contentTitle: t.content?.title ?? null,
      dueAt: t.dueAt?.toISOString() ?? null,
      durationMin: t.durationMin ?? 0,
      status: t.status,
      priorityScore,
      meta: t.meta ?? null,
    };
  });

  const totalMin = respTasks.reduce(
    (acc: number, t: any) => acc + (t.durationMin ?? 0),
    0,
  );
  const nextStart = (() => {
    const dt = computeNextWindowStart();
    const w0 = windows[0];
    const durMin = w0
      ? Math.max(
          1,
          Math.round(
            DateTime.fromFormat(w0.end, "HH:mm", { zone: tz }).diff(
              DateTime.fromFormat(w0.start, "HH:mm", { zone: tz }),
              "minutes",
            ).minutes,
          ),
        )
      : 60;
    return `${dt.toFormat("HH:mm")}-${dt.plus({ minutes: durMin }).toFormat("HH:mm")}`;
  })();
  return NextResponse.json(
    { tasks: respTasks, totalMin, nextWindowLabel: `Next window ${nextStart}` },
    { status: 200 },
  );
}
