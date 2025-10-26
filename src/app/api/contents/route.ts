/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";
import { prisma } from "../../../../utils/db";
import { getUserByClerkId } from "../../../../utils/auth";
import {
  buildReviewPlan,
  planProductionTasks,
  startOfUserDay,
} from "@/lib/schedule";

export async function POST(req: NextRequest) {
  try {
    const { userId: clerkUserId } = await auth();
    if (!clerkUserId) return new Response("Unauthorized", { status: 401 });
    const user = await getUserByClerkId({});

    const body = await req.json();
    const { subjectId, title, estConsumeMin, sourceUrl, override } = body ?? {};
    if (!subjectId || !title || !estConsumeMin) {
      return new Response("Invalid payload", { status: 400 });
    }

    // ensure subject belongs to user
    const subject = await (prisma as any).subject.findFirst({
      where: { id: subjectId, userId: user.id },
      select: { id: true },
    });
    if (!subject) return new Response("Subject not found", { status: 404 });

    // scope control (limit 3)
    const limit = 3;
    const pendingCount = await (prisma as any).task.count({
      where: { subjectId, status: { in: ["Todo", "Doing"] } },
    });
    if (pendingCount >= limit && !override) {
      return new Response(JSON.stringify({ pendingCount, limit }), {
        status: 409,
        headers: { "Content-Type": "application/json" },
      });
    }

    const createdAt = new Date();
    const tz = "Europe/Lisbon";

    // create content
    const content = await (prisma as any).content.create({
      data: {
        subjectId,
        title,
        sourceUrl,
        estConsumeMin: Number(estConsumeMin),
        state: "Draft",
      },
      select: { id: true },
    });

    // clarity task
    const clarityDue = startOfUserDay(createdAt, tz);
    await (prisma as any).task.create({
      data: {
        userId: user.id,
        subjectId,
        contentId: content.id,
        kind: "Clarity",
        status: "Todo",
        dueAt: clarityDue,
        durationMin: Math.max(10, Math.round(Number(estConsumeMin) * 0.5)),
      },
    });

    // production 3×
    const productions = planProductionTasks(Number(estConsumeMin));
    for (const p of productions) {
      await (prisma as any).task.create({
        data: {
          userId: user.id,
          subjectId,
          contentId: content.id,
          kind: p.kind,
          subtype: p.subtype,
          status: "Todo",
          dueAt: clarityDue,
          durationMin: p.durationMin,
        },
      });
    }

    // reviews
    const reviewPlan = buildReviewPlan(createdAt, tz);
    for (const rp of reviewPlan) {
      await (prisma as any).reviewPlan.create({
        data: {
          contentId: content.id,
          step: rp.step,
          dueAt: rp.dueAt,
          status: "Todo",
        },
      });
      await (prisma as any).task.create({
        data: {
          userId: user.id,
          subjectId,
          contentId: content.id,
          kind: "Review",
          status: "Todo",
          dueAt: rp.dueAt,
          durationMin: 15,
          meta: { step: rp.step },
        },
      });
    }

    return new Response(JSON.stringify({ id: content.id }), {
      status: 201,
      headers: { "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error(e);
    return new Response("Server error", { status: 500 });
  }
}
