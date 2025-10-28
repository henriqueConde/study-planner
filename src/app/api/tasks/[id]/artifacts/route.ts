/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "../../../../../../utils/db";
import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;

  const contentType = req.headers.get("content-type") || "";
  let created: any = null;

  if (contentType.includes("multipart/form-data")) {
    const form = await req.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return new Response("File missing", { status: 400 });
    }
    const buf = Buffer.from(await file.arrayBuffer());
    const uploadsDir = path.join(process.cwd(), "public", "uploads", "audio");
    await fs.mkdir(uploadsDir, { recursive: true });
    const filename = `${randomUUID()}.webm`;
    const filepath = path.join(uploadsDir, filename);
    await fs.writeFile(filepath, buf);
    const url = `/uploads/audio/${filename}`;
    created = await (prisma as any).artifact.create({
      data: { taskId: id, type: "Audio", url },
    });
  } else {
    const body = await req.json().catch(() => null);
    if (!body || !body.type) {
      return new Response("Invalid body", { status: 400 });
    }
    if (body.type === "Text") {
      created = await (prisma as any).artifact.create({
        data: { taskId: id, type: "Text", text: String(body.text ?? "") },
      });
    } else if (body.type === "Drill") {
      created = await (prisma as any).artifact.create({
        data: { taskId: id, type: "Drill", text: "done" },
      });
    } else {
      return new Response("Unsupported type", { status: 400 });
    }
  }

  return new Response(
    JSON.stringify({ id: created.id, url: created.url ?? null }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    },
  );
}
