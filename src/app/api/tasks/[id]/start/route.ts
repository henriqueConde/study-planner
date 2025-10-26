/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "../../../../../../utils/db";
import { isClarityDone } from "@/lib/gates";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { id } = await params;
  const task = await (prisma as any).task.findUnique({
    where: { id },
  });
  if (!task) return new Response("Not found", { status: 404 });

  // clarity gate for production/review
  if (task.kind !== "Clarity" && task.contentId) {
    const clarityOk = await isClarityDone(task.contentId, async (contentId) => {
      const clarity = await (prisma as any).task.findFirst({
        where: { contentId, kind: "Clarity" },
        select: { status: true },
      });
      return clarity?.status as any;
    });
    if (!clarityOk)
      return new Response("Clarity not completed", { status: 400 });
  }

  await (prisma as any).task.update({
    where: { id: task.id },
    data: { status: "Doing" },
  });
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
