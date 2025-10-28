/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "../../../../../../utils/db";
import { getUserByClerkId } from "../../../../../../utils/auth";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId)
    return new Response(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });
  await getUserByClerkId({ select: { id: true } });

  const { id } = await params;
  const body = await req.json();
  const artifact = (body as any)?.artifact;
  if (!artifact || typeof artifact?.type !== "string") {
    return new Response(JSON.stringify({ message: "Artifact required" }), {
      status: 400,
    });
  }

  const task = await (prisma as any).task.findUnique({ where: { id } });
  if (!task || task.kind !== "Review")
    return new Response(JSON.stringify({ message: "Not found" }), {
      status: 404,
    });

  // save artifact
  await (prisma as any).artifact.create({
    data: {
      taskId: id,
      type: artifact.type,
      url: artifact.url,
      text: artifact.text,
      score: artifact.score ?? null,
    },
  });

  // mark review as done
  await (prisma as any).task.update({
    where: { id },
    data: { status: "Done", finishedAt: new Date() },
  });

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
