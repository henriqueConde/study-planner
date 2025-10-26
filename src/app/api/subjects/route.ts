/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../utils/db";
import { getUserByClerkId } from "../../../../utils/auth";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    const user = await getUserByClerkId({});

    const subjects = await (prisma as any).subject.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(subjects, { status: 200 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json(
      { message: msg || "Internal Server Error" },
      { status: 500 },
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    const user = await getUserByClerkId({});
    const body = await req.json();
    const { name, color } = body ?? {};
    if (!name)
      return NextResponse.json({ message: "Invalid payload" }, { status: 400 });

    const created = await (prisma as any).subject.create({
      data: { userId: user.id, name, ...(color != null ? { color } : {}) },
    });
    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return NextResponse.json(
      { message: msg || "Internal Server Error" },
      { status: 500 },
    );
  }
}
