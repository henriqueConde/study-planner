/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../utils/db";
import { getUserByClerkId } from "../../../../utils/auth";
import { DateTime } from "luxon";

export async function GET(req: NextRequest) {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await getUserByClerkId({ select: { id: true } });

  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  const subjectId = searchParams.get("subjectId") || undefined;
  const step = searchParams.get("step")
    ? Number(searchParams.get("step"))
    : undefined;
  const overdue = searchParams.get("overdue") === "1";

  const dayStart = date
    ? DateTime.fromISO(date).startOf("day").toJSDate()
    : undefined;
  const dayEnd = date
    ? DateTime.fromISO(date).endOf("day").toJSDate()
    : undefined;

  const tasks = await (prisma as any).task.findMany({
    where: {
      userId: user.id,
      kind: "Review",
      ...(subjectId ? { subjectId } : {}),
      ...(overdue ? { dueAt: { lt: new Date() } } : {}),
      ...(dayStart && dayEnd ? { dueAt: { gte: dayStart, lte: dayEnd } } : {}),
    },
    include: {
      subject: { select: { name: true } },
      content: { select: { title: true } },
    },
    orderBy: [{ dueAt: "asc" }],
  });

  const items = tasks
    .filter((t: any) => (step ? (t.meta?.step ?? 0) === step : true))
    .map((t: any) => ({
      id: t.id,
      subjectId: t.subjectId,
      subjectName: t.subject?.name ?? null,
      contentId: t.contentId,
      contentTitle: t.content?.title ?? null,
      step: t.meta?.step ?? 0,
      dueAt: t.dueAt?.toISOString() ?? new Date().toISOString(),
      status: t.status,
      durationMin: t.durationMin ?? 0,
    }));

  return NextResponse.json({ items });
}
