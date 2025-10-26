/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "../../../../../../utils/db";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const { id } = await params;
  const task = await (prisma as any).task.findUnique({
    where: { id },
  });
  if (!task) return new Response("Not found", { status: 404 });

  // For reviews, artifact enforcement will be added in Epic E
  // Here we just mark completed
  await (prisma as any).task.update({
    where: { id: task.id },
    data: { status: "Done", finishedAt: new Date() },
  });

  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
