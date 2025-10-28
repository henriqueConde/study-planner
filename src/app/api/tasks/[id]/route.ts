/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "../../../../../utils/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { id } = await params;
  const task = await (prisma as any).task.findUnique({
    where: { id },
    include: {
      subject: { select: { name: true } },
      content: { select: { id: true, title: true } },
    },
  });
  if (!task) return new Response("Not found", { status: 404 });
  if (
    task.userId !==
    (
      await (prisma as any).user.findFirst({
        where: { clerkId: userId },
        select: { id: true },
      })
    )?.id
  ) {
    // Optional: user scoping if needed
  }

  const dto = {
    id: task.id as string,
    kind: task.kind as string,
    subtype: task.subtype as string | null,
    status: task.status as string,
    dueAt: task.dueAt as Date,
    durationMin: task.durationMin as number,
    contentId: task.contentId as string | null,
    subjectName: task.subject?.name as string | undefined,
    contentTitle: task.content?.title as string | undefined,
  };

  return new Response(JSON.stringify(dto), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
