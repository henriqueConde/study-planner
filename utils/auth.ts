import { auth, currentUser } from "@clerk/nextjs/server";
import { prisma } from "./db";
import type { Prisma } from "@prisma/client";

/**
 * Get (or create) the app User row for the current Clerk user.
 * Uses an upsert keyed on unique clerkId to avoid races/duplicates.
 *
 * Pass an optional Prisma select:
 *   getUserByClerkId({ select: { id: true, name: true } })
 */
export async function getUserByClerkId<
  T extends Prisma.UserSelect | undefined = undefined,
>(opts?: { select?: T }) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const cu = await currentUser();
  const email =
    cu?.emailAddresses?.[0]?.emailAddress ?? `${userId}@local.invalid`;
  const name =
    `${cu?.firstName ?? ""} ${cu?.lastName ?? ""}`.trim() ||
    cu?.username ||
    "Anonymous User";

  const base = {
    where: { clerkId: userId },
    create: { clerkId: userId, email, name },
    update: { email, name },
  };

  // Narrow the return type if a select is provided
  if (opts?.select) {
    return (await prisma.user.upsert({
      ...base,
      select: opts.select,
    })) as Prisma.UserGetPayload<{ select: T }>;
  }

  return await prisma.user.upsert({
    ...base,
  });
}
