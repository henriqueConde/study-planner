/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../utils/db";
import { getUserByClerkId } from "../../../../utils/auth";

export async function GET() {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await getUserByClerkId({ select: { id: true } });

  const settings = await (prisma as any).settings.findUnique({
    where: { userId: user.id },
  });
  return NextResponse.json(
    settings ?? {
      userId: user.id,
      timezone: "Europe/Lisbon",
      studyWindows: [],
    },
  );
}

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId)
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  const user = await getUserByClerkId({ select: { id: true } });
  const body = await req.json();
  const timezone = body?.timezone ?? "Europe/Lisbon";
  const studyWindows = Array.isArray(body?.studyWindows)
    ? body.studyWindows
    : [];

  const saved = await (prisma as any).settings.upsert({
    where: { userId: user.id },
    create: { userId: user.id, timezone, studyWindows },
    update: { timezone, studyWindows },
  });
  return NextResponse.json(saved, { status: 200 });
}
