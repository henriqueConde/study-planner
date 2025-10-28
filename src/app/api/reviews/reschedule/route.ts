/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../utils/db";
import { getUserByClerkId } from "../../../../../utils/auth";
import { DateTime } from "luxon";

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await getUserByClerkId({ select: { id: true } });
  const body = await req.json();
  const ids: string[] = body?.ids ?? [];
  const toNextWindow: boolean = !!body?.toNextWindow;
  const dueAtIso: string | undefined = body?.dueAt;
  if (!Array.isArray(ids) || ids.length === 0)
    return NextResponse.json({ message: "No ids" }, { status: 400 });

  let newDueAt: Date;
  if (toNextWindow) {
    const settings = await (prisma as any).settings.findUnique({
      where: { userId: user.id },
    });
    const tz: string = settings?.timezone ?? "Europe/Lisbon";
    const windows: { start: string; end: string }[] =
      settings?.studyWindows ?? [{ start: "19:00", end: "20:00" }];
    const now = DateTime.now().setZone(tz);
    let start = now.plus({ days: 1 });
    for (const w of windows) {
      const s = DateTime.fromFormat(w.start, "HH:mm", { zone: tz });
      const e = DateTime.fromFormat(w.end, "HH:mm", { zone: tz });
      const candStart = now.set({
        hour: s.hour,
        minute: s.minute,
        second: 0,
        millisecond: 0,
      });
      const candEnd = now.set({
        hour: e.hour,
        minute: e.minute,
        second: 0,
        millisecond: 0,
      });
      if (now <= candEnd) {
        start = candStart;
        break;
      }
    }
    newDueAt = start.toJSDate();
  } else if (dueAtIso) {
    newDueAt = new Date(dueAtIso);
  } else {
    return NextResponse.json({ message: "No target date" }, { status: 400 });
  }

  await (prisma as any).task.updateMany({
    where: { id: { in: ids } },
    data: { dueAt: newDueAt },
  });
  return NextResponse.json({ ok: true });
}
