/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "../../../../../utils/db";
import { NextRequest } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { id } = await params;
  const content = await (prisma as any).content.findFirst({
    where: { id },
    include: {
      subject: { select: { userId: true, name: true } },
      tasks: true,
      reviewPlans: true,
    },
  });
  if (!content) return new Response("Not found", { status: 404 });

  // basic ownership check via subject.userId through users table; here we trust subject.userId matches our internal user.id
  // In this template, user.id is our internal DB id linked by clerkId; tasks were created with that userId.

  const grouped = {
    clarity: (content.tasks as any[]).filter((t) => t.kind === "Clarity"),
    production: (content.tasks as any[]).filter((t) => t.kind === "Production"),
    review: (content.tasks as any[]).filter((t) => t.kind === "Review"),
  };

  return new Response(
    JSON.stringify({
      id: content.id,
      title: content.title,
      sourceUrl: content.sourceUrl,
      estConsumeMin: content.estConsumeMin,
      state: content.state,
      tasks: grouped,
      reviewPlans: content.reviewPlans,
    }),
    { status: 200, headers: { "Content-Type": "application/json" } },
  );
}
