/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "../../../../../utils/db";
import { promises as fs } from "fs";
import path from "path";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;

  const artifact = await (prisma as any).artifact.findUnique({ where: { id } });
  if (!artifact) return new Response("Not found", { status: 404 });

  if (artifact.url) {
    try {
      const p = path.join(
        process.cwd(),
        "public",
        artifact.url.replace(/^\/+/, ""),
      );
      await fs.unlink(p);
    } catch {
      // ignore missing file
    }
  }

  await (prisma as any).artifact.delete({ where: { id } });
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
